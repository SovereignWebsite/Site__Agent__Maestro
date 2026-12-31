#!/usr/bin/env node
// Agent Observatory: the delta collector and the page data builder. Node 22, no dependencies; needs git.
// Kept by cl-1.observatory@dinis. Basis: Dinis Cruz, 13 Dec 2026, in cl-1.maestro's session: "go by a delta and then
// capture the delta ... I really would like to get almost like a daily view of this", and "Yes to 3 observability
// questions" (home at maestro.agents.sovereignweb.site/observatory/, daily delta run, public export without session hashes).
//
//   node observatory.mjs run [--full] [--repos-file f] [--backfill-days n] [--only owner/name,...]
//   node observatory.mjs build
//
// run: list each organisation's public repositories; a repository whose pushed_at moved (or every one, with --full)
//   has its default branch head read with git ls-remote; only those whose head changed are fetched (blobless, shallow
//   since the last head), their new commits are appended to the event log, and only the identity documents
//   (agent.json, site/keys/*.json, cell.json, decision records) that changed are re-read. --full re-reads every
//   repository's tree and documents and reports drift against the stored sources (the weekly check). Then it builds.
// build: data/snapshot.json for the page, from the stored state, sources and the recent event log.
//
// Everything written here is public: it lives in site/observatory/data/ and is served. So nothing is stored that is
// not on the allowlist below: labels, roles, cells, repositories, public links and commit headlines. Never a session
// id or hash, a key or fingerprint, an email address, a trigger or environment id, or a free-text message body.
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../../../..');
const CONFIG = JSON.parse(readFileSync(join(HERE, 'config.json'), 'utf8'));
const DATA = resolve(ROOT, process.env.OBSERVATORY_DATA || CONFIG.data_dir);
const P = { state: join(DATA, 'state.json'), sources: join(DATA, 'sources.json'), runs: join(DATA, 'runs.jsonl'), events: join(DATA, 'events'), snapshot: join(DATA, 'snapshot.json'), activity: join(DATA, 'activity.json') };
const GH = 'https://github.com/';

// ---------- allowlist ----------
// Names of people are not hidden: everything read here is already public on GitHub (Dinis Cruz, 14 Dec 2026, in
// cl-1.observatory's session: "Literally, all of that is public names ... Everything already is on GitHub, so that's
// not a problem at all"). Private data belongs in the CRMs and in vaults, never in these repositories.
export const LABEL = /^[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9_-]+)+(?:@[a-z0-9][a-z0-9.-]*)?$|^[a-z0-9][a-z0-9_.-]*@[a-z0-9][a-z0-9.-]*$/i;
export const label = (v) => {
  if (typeof v === 'object' && v) v = v.agent || v.name || v.who || v.id;
  if (typeof v !== 'string') return null;
  const s = v.trim().split(/[\s(,;]/)[0];
  // An email address is a person's, never an agent label: a domain part ending in a real top-level domain is refused.
  if (!(s && s.length <= 80 && LABEL.test(s) && !/session_|^https?:/i.test(s) && !/@.*\.(?:com|org|net|ai|io|pt|uk|dev|co|site|app|me|eu|info|biz)$/i.test(s))) return null;
  return s;
};
export function clean(text, max = 140) {
  let s = String(text ?? '').split('\n')[0];
  s = s.replace(/https?:\/\/\S+/g, '[link]')
    .replace(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/gi, '[address]')
    .replace(/\b(?:session|trig|env|cse|msg|toolu)_[A-Za-z0-9]+/g, '[id]')
    .replace(/\bsha256:[0-9a-f]{6,}/gi, '[fingerprint]')
    .replace(/\b(?:gh[pousr]_|github_pat_|sk-|xox[abp]-|AKIA)[A-Za-z0-9_-]{8,}/g, '[secret]')
    .replace(/\b[A-Za-z0-9_+/=-]{32,}\b/g, '[…]')
    .replace(/—/g, ',');
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}
const ROLE_BAD = /password|token|secret|credential|vault.?key|private|mailbox|session|https?:|@|\d{5}/i;
const role = (v) => {
  if (typeof v !== 'string') return null;
  const r = v.split(/[;:.]\s|\s\(|\n|https?:/)[0].trim();
  return r && r.length <= 100 && !ROLE_BAD.test(r) ? clean(r, 100) : null;
};
const STATUS = new Set(['active', 'running', 'idle', 'archived', 'archiving', 'paused', 'retired', 'superseded', 'onboarding', 'blocked', 'in-force', 'expired', 'revoked', 'proposed', 'recorded', 'done', 'open', 'closed']);
const status = (v) => { const s = String(v ?? '').toLowerCase().split(/[\s(,;]/)[0]; return STATUS.has(s) ? s : null; };
const day = (v) => { const m = String(v ?? '').match(/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?Z)?/); return m ? m[0] : null; };

// The kind of identity document a path is, or null. Only these are ever read.
export function kindOf(repo, path) {
  if (/(^|\/)retired\//.test(path) || /\/(?:import|archive)[^/]*\//i.test(path)) return null;
  if (/(^|\/)agent\.json$/.test(path)) return 'agent';
  if (/^site\/keys\/[^/]+\.json$/.test(path)) return 'key';
  if (path === 'cell.json') return 'cell';
  if (CONFIG.decisions.repos.includes(repo) && /(^|\/)records\/\d{4}-\d{2}-\d{2}__[^/]+\.json$/.test(path)) return 'decision';
  return null;
}
// Allowlisted fields of one document. Returns null when the document names nobody usable.
export function extract(kind, doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (kind === 'agent') {
    if (doc.moved_to) return null;
    const id = label(doc.agent) || label(doc.name) || label(doc.who) || label(doc.id);
    if (!id) return null;
    const cell = typeof doc.cell === 'string' ? (doc.cell.match(/AgileCell__[A-Za-z0-9_-]+/) || [])[0] || null : null;
    const parent = label(doc.parent) || label(doc.reports_to) || label(doc.started_by);
    const gen = Number.parseInt(doc.generation ?? doc.gen, 10);
    return { kind, id, role: role(doc.role), cell, parent: parent && parent !== id ? parent : null, generation: Number.isFinite(gen) && gen > 0 && gen < 1000 ? gen : null, updated: day(doc.updated), status: status(doc.status) };
  }
  if (kind === 'key') { const id = label(doc.agent); return id ? { kind, id, status: status(doc.status) || 'active' } : null; }
  if (kind === 'cell') {
    const members = [doc.lead, ...(Array.isArray(doc.members) ? doc.members : [])].map(label).filter(Boolean);
    const title = typeof (doc.title || doc.name) === 'string' ? clean(doc.title || doc.name, 80) : null;
    return { kind, title, lead: label(doc.lead), members: [...new Set(members)] };
  }
  if (kind === 'decision') {
    const id = typeof doc.id === 'string' && /^\d{4}-\d{2}-\d{2}__[a-z0-9-]+$/i.test(doc.id) ? doc.id : null;
    return id ? { kind, id, at: day(doc.at), status: status(doc.status), type: /^[a-z-]{2,20}$/.test(doc.kind || '') ? doc.kind : null, by: label(doc.recorded_by) } : null;
  }
  return null;
}

// ---------- io ----------
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return d; } };
const writeJson = (f, v, pretty = true) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, JSON.stringify(v, null, pretty ? 1 : 0) + '\n'); };
// The collector never runs anything from a repository it reads (account C, OB4): bare blobless clones (no checkout,
// no hooks, no submodules, no remote config), no external diff or textconv, https only (file only in tests), and a
// size cap on every document read. tests/hostile-repo.mjs checks it.
const GITBASE = process.env.OBSERVATORY_GIT_BASE || GH;
const GITENV = { GIT_TERMINAL_PROMPT: '0', GIT_ALLOW_PROTOCOL: process.env.OBSERVATORY_GIT_BASE ? 'file' : 'https', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' };
const MAX_DOC = 256 * 1024;
const git = (args, cwd, opts = {}) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...GITENV }, ...opts });
const tryGit = (args, cwd) => { try { return git(args, cwd); } catch { return null; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const gitAsync = (args, cwd) => new Promise((ok) => { const p = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 256 << 20, env: { ...process.env, ...GITENV } }); ok(p); });

async function api(path) {
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'agent-observatory' };
  if (process.env.GH_TOKEN) headers.authorization = `Bearer ${process.env.GH_TOKEN}`;
  for (let a = 0; a < 4; a++) {
    const r = await fetch(`https://api.github.com/${path}`, { headers });
    if (r.ok) return r.json();
    if (r.status === 403 || r.status === 429 || r.status >= 500) { await sleep(2000 * 2 ** a); continue; }
    throw new Error(`GitHub ${path}: HTTP ${r.status}`);
  }
  throw new Error(`GitHub ${path}: gave up`);
}
// Each organisation's public, unarchived repositories: name, default branch, pushed_at.
async function listRepos(org) {
  const out = [];
  const keep = (x) => !x.private && !x.archived && x.size !== 0 && out.push({ repo: x.full_name, branch: x.default_branch, pushed_at: x.pushed_at });
  try {
    for (let page = 1; page < 50; page++) { const rows = await api(`orgs/${org}/repos?type=public&per_page=100&page=${page}`); rows.forEach(keep); if (rows.length < 100) break; }
  } catch (e) {
    // Fallback where the organisation listing is not served (a session token bound to one repository): search.
    out.length = 0;
    for (let page = 1; page <= 10; page++) { const r = await api(`search/repositories?q=${encodeURIComponent(`org:${org}`)}&per_page=100&page=${page}`); r.items.forEach(keep); if (r.items.length < 100) break; }
  }
  return out;
}

// ---------- event log ----------
const monthFile = (t) => join(P.events, `${t.slice(0, 7)}.jsonl`);
function loadEvents(sinceIso) {
  if (!existsSync(P.events)) return [];
  const from = sinceIso ? sinceIso.slice(0, 7) : '';
  return readdirSync(P.events).filter((f) => /^\d{4}-\d{2}\.jsonl$/.test(f) && f.slice(0, 7) >= from).sort()
    .flatMap((f) => readFileSync(join(P.events, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)))
    .filter((e) => !sinceIso || e.t >= sinceIso);
}

// ---------- one repository ----------
const SEP = '\x1f', REC = '\x1e';
async function scanRepo(r, prev, opts, work) {
  const dir = join(work, r.repo.replace('/', '__'));
  const url = `${GITBASE}${r.repo}.git`;
  const since = prev?.head_time ? new Date(Date.parse(prev.head_time) - 2 * 864e5) : new Date(Date.now() - opts.backfillDays * 864e5);
  const base = ['clone', '--quiet', '--bare', '--filter=blob:none', '--single-branch', '--branch', r.branch, '--no-tags'];
  let c = await gitAsync([...base, `--shallow-since=${since.toISOString()}`, url, dir]);
  if (c.status !== 0) { rmSync(dir, { recursive: true, force: true }); c = await gitAsync([...base, '--depth', '1', url, dir]); }
  if (c.status !== 0) return { repo: r.key, error: (c.stderr || '').split('\n')[0].slice(0, 160) };
  const head = tryGit(['rev-parse', 'HEAD'], dir)?.trim();
  const headTime = tryGit(['log', '-1', '--format=%cI', 'HEAD'], dir)?.trim();
  const known = prev?.head && tryGit(['cat-file', '-e', `${prev.head}^{commit}`], dir) !== null;
  const range = known ? [`${prev.head}..HEAD`] : ['HEAD', `--since=${(prev?.head_time ? since : new Date(Date.now() - opts.backfillDays * 864e5)).toISOString()}`];
  const log = tryGit(['log', '--no-merges', `--format=%H${SEP}%cI${SEP}%s${SEP}%(trailers:key=Agent,valueonly,separator=%x2C)${REC}`, ...range], dir) || '';
  const commits = log.split(REC).map((x) => x.trim()).filter(Boolean).map((x) => {
    const [sha, t, s, agents] = x.split(SEP);
    return { title0: s, t: new Date(t).toISOString().replace('.000Z', 'Z'), repo: r.key, sha: sha.slice(0, 10), agent: label((agents || '').split(',')[0]) || null, title: '' };
  }).map(({ title0, ...c }) => (c.agent ? { ...c, title: clean(title0) } : c));
  // Which identity documents to read: a full rescan or a repository we hold no head for reads its whole tree;
  // otherwise only the paths that changed since the last head (deleted ones drop their source).
  let paths, deleted = [];
  if (opts.full || !known) {
    paths = (tryGit(['ls-tree', '-r', '--name-only', 'HEAD'], dir) || '').split('\n').filter((p) => p && kindOf(r.repo, p));
  } else {
    const diff = (tryGit(['diff', '--no-ext-diff', '--no-textconv', '--no-renames', '--name-status', prev.head, 'HEAD'], dir) || '').split('\n').filter(Boolean).map((l) => l.split('\t'));
    paths = diff.filter(([s, p]) => s !== 'D' && kindOf(r.repo, p)).map(([, p]) => p);
    deleted = diff.filter(([s, p]) => s === 'D' && kindOf(r.repo, p)).map(([, p]) => p);
  }
  const docs = {};
  if (paths.length) {
    // One batched blob fetch (diff against the empty tree prefetches every blob it needs), then read them all.
    tryGit(['diff', '--no-ext-diff', '--no-textconv', '--numstat', '4b825dc642cb6eb9a060e54bf8d69288fbee4904', 'HEAD', '--', ...paths], dir);
    const input = paths.map((p) => `HEAD:${p}`).join('\n') + '\n';
    const out = spawnSync('git', ['cat-file', '--batch'], { cwd: dir, input, maxBuffer: 256 << 20 }).stdout;
    let at = 0;
    for (const p of paths) {
      const nl = out.indexOf(10, at); const header = out.subarray(at, nl).toString(); at = nl + 1;
      const m = header.match(/^\S+ blob (\d+)$/); if (!m) continue;
      const body = out.subarray(at, at + Number(m[1])).toString('utf8'); at += Number(m[1]) + 1;
      if (Number(m[1]) > MAX_DOC) continue; // too big to be an identity document: not read
      let doc; try { doc = JSON.parse(body); } catch { continue; }
      const k = kindOf(r.repo, p), x = extract(k, doc);
      docs[p] = x; // null: read, but names nobody usable (kept so a full rescan can tell drift from absence)
    }
  }
  return { repo: r.key, head, headTime, commits, docs, deleted, treeRead: opts.full || !known };
}

// ---------- what may be exported ----------
// Headlines only from commits with one of our Agent: trailers; other commits stay as counts (account C, OB1 and OB6).
// collector/removed.json takes an entry out of every export on request (a name, a weakness, a headline that
// cl-1.security.semgrep flags; ABP OT2): a commit ("owner/name@sha"), an agent label, or a whole repository.
const REMOVED = (() => { try { const j = JSON.parse(readFileSync(join(HERE, 'removed.json'), 'utf8')); return { commits: new Set(j.commits || []), labels: new Set(j.labels || []), repositories: new Set(j.repositories || []) }; } catch { return { commits: new Set(), labels: new Set(), repositories: new Set() }; } })();
export function exportable(log, published) {
  // A headline is shown only when its Agent: label is one of our published agents (an active key in site/keys), and
  // only in organisations where only our agents commit (config headline_orgs). Elsewhere, such as SGit-AI where
  // outsiders commit too, every commit is a count until the export can check its signature (account C, OB1).
  const orgs = new Set(CONFIG.headline_orgs || []);
  return log.filter((e) => !REMOVED.repositories.has(e.repo) && !REMOVED.commits.has(`${e.repo}@${e.sha}`))
    .map((e) => { const agent = e.agent && !REMOVED.labels.has(e.agent) ? e.agent : null;
      const quote = agent && published && published.has(agent) && orgs.has(e.repo.split('/')[0]);
      return { ...e, agent, title: quote ? e.title : '' }; });
}
// The stored log, sources and state are served too, so they follow the same rules as the exports: a new commit keeps
// its headline in the log only where exportable() would show it, and what removed.json lists leaves the stored files.
const publishedIn = (sources) => new Set(Object.values(sources).filter((d) => d.kind === 'key' && d.status === 'active').map((d) => d.id));
export function scrubLog(drop = new Set()) {
  let lines = 0;
  for (const f of existsSync(P.events) ? readdirSync(P.events).filter((x) => /^\d{4}-\d{2}\.jsonl$/.test(x)) : []) {
    const path = join(P.events, f), was = readFileSync(path, 'utf8');
    const now = was.split('\n').flatMap((l) => {
      if (!l) return [l];
      const e = JSON.parse(l);
      if (drop.has(e.repo) || REMOVED.repositories.has(e.repo) || REMOVED.commits.has(`${e.repo}@${e.sha}`)) { lines++; return []; }
      if (e.agent && REMOVED.labels.has(e.agent)) { lines++; return [JSON.stringify({ ...e, agent: null, title: '' })]; }
      return [l];
    }).join('\n');
    if (now !== was) writeFileSync(path, now);
  }
  return lines;
}
function scrubSources(sources) {
  for (const [k, d] of Object.entries(sources)) {
    if (REMOVED.repositories.has(k.slice(0, k.indexOf(':'))) || REMOVED.labels.has(d.id)) { delete sources[k]; continue; }
    for (const f of ['parent', 'lead', 'by']) if (d[f] && REMOVED.labels.has(d[f])) d[f] = null;
    if (d.members) d.members = d.members.filter((m) => !REMOVED.labels.has(m));
  }
}

// ---------- run ----------
export async function run(opts) {
  const startedAt = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const state = readJson(P.state, { schema: 1, repos: {} });
  const sources = readJson(P.sources, {});
  let listed = [];
  if (opts.reposFile) listed = JSON.parse(readFileSync(opts.reposFile, 'utf8'));
  else for (const org of CONFIG.orgs) listed.push(...await listRepos(org));
  listed = listed.filter((r) => !CONFIG.exclude_repos.includes(r.repo) && !REMOVED.repositories.has(r.repo));
  if (opts.only?.length) listed = listed.filter((r) => opts.only.includes(r.repo));
  listed = listed.map((r) => ({ ...r, key: r.repo }));
  const names = new Set(listed.map((r) => r.key));
  const full = opts.full || !state.last_full || Date.now() - Date.parse(state.last_full) > CONFIG.full_every_days * 864e5;
  // Heads: ls-remote only where pushed_at moved (or for every repository on a full run).
  const candidates = listed.filter((r) => full || !state.repos[r.key] || state.repos[r.key].pushed_at !== r.pushed_at || state.repos[r.key].branch !== r.branch);
  const heads = await pool(candidates, 12, async (r) => {
    const p = await gitAsync(['ls-remote', `${GITBASE}${r.repo}.git`, `refs/heads/${r.branch}`]);
    return { ...r, head: p.status === 0 ? (p.stdout.split('\t')[0] || null) : null };
  });
  const changed = heads.filter((r) => r.head && (full || r.head !== state.repos[r.key]?.head));
  for (const r of heads) if (r.head && !changed.includes(r)) state.repos[r.key] = { ...state.repos[r.key], pushed_at: r.pushed_at };
  const work = mkdtempSync(join(tmpdir(), 'observatory-'));
  const results = await pool(changed, 6, (r) => scanRepo(r, state.repos[r.key], { full, backfillDays: opts.backfillDays }, work).catch((e) => ({ repo: r.key, error: e.message.slice(0, 160) })));
  rmSync(work, { recursive: true, force: true });

  // Append new commits (dedupe against what the log already holds for those months).
  const added = [], errors = [], drift = [];
  const recent = new Set(loadEvents(new Date(Date.now() - (opts.backfillDays + 40) * 864e5).toISOString()).map((e) => `${e.repo}@${e.sha}`));
  const byRepo = new Map(changed.map((r) => [r.key, r]));
  for (const x of results) {
    if (x.error) { errors.push({ repo: x.repo, error: clean(x.error, 160) }); continue; }
    for (const c of x.commits.sort((a, b) => a.t.localeCompare(b.t))) { const k = `${c.repo}@${c.sha}`; if (recent.has(k)) continue; recent.add(k); added.push(c); }
    const prefix = `${x.repo}:`, same = state.repos[x.repo]?.head === x.head;
    if (x.treeRead) {
      // The repository's whole tree was read: any stored source not seen now is gone; any that differs is drift.
      for (const k of Object.keys(sources)) if (k.startsWith(prefix) && !(k.slice(prefix.length) in x.docs)) { if (same) drift.push({ path: k, now: 'absent' }); delete sources[k]; }
    }
    for (const [p, d] of Object.entries(x.docs)) {
      const k = prefix + p, was = sources[k];
      if (x.treeRead && was && JSON.stringify({ ...was, seen: undefined }) !== JSON.stringify({ ...(d || { kind: null }), seen: undefined }) && same) drift.push({ path: k, now: 'different' });
      // seen: the head time when the document was read (never written over the document's own fields, such as a decision's at)
      if (d) sources[k] = { ...d, seen: x.headTime }; else delete sources[k];
    }
    for (const p of x.deleted) delete sources[prefix + p];
    const r = byRepo.get(x.repo);
    state.repos[x.repo] = { branch: r.branch, head: x.head, head_time: x.headTime, pushed_at: r.pushed_at };
  }
  // Repositories no longer listed (deleted, made private or archived): forget their head and sources.
  const gone = Object.keys(state.repos).filter((k) => REMOVED.repositories.has(k) || (!names.has(k) && !opts.only?.length && !opts.reposFile));
  for (const k of gone) { delete state.repos[k]; for (const s of Object.keys(sources)) if (s.startsWith(`${k}:`)) delete sources[s]; }
  scrubSources(sources);
  // A repository in the log that is no longer listed: archived ones stay public and keep their lines; one that GitHub
  // no longer shows as public (made private or deleted) leaves the log. Any other error keeps it until the next run.
  const hidden = new Set();
  if (!opts.only?.length && !opts.reposFile) for (const k of new Set(loadEvents().map((e) => e.repo))) if (!names.has(k)) {
    try { if ((await api(`repos/${k}`)).private) hidden.add(k); } catch (e) { if (/HTTP 404/.test(e.message)) hidden.add(k); }
  }
  scrubLog(hidden);
  for (const c of exportable(added, publishedIn(sources))) appendFileSync((mkdirSync(P.events, { recursive: true }), monthFile(c.t)), JSON.stringify(c) + '\n');
  state.schema = 1; state.last_run = startedAt; if (full) state.last_full = startedAt;
  state.orgs = CONFIG.orgs;
  writeJson(P.state, sortKeys(state));
  writeJson(P.sources, sortKeys(sources));
  const summary = { at: startedAt, mode: full ? 'full' : 'delta', listed: listed.length, heads_checked: candidates.length, changed: changed.length, commits_added: added.length, documents_read: results.reduce((n, x) => n + Object.keys(x.docs || {}).length, 0), drift: drift.length, gone: gone.length, errors: errors.length };
  appendFileSync(P.runs, JSON.stringify(summary) + '\n');
  await loadIssues();
  build();
  return { summary, drift, errors };
}
const sortKeys = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, v && typeof v === 'object' && !Array.isArray(v) && k === 'repos' ? sortKeys(v) : v]));

// ---------- build ----------
export function build() {
  const state = readJson(P.state, { repos: {} });
  const sources = readJson(P.sources, {});
  const accounts = readJson(join(ROOT, 'site/accounts/accounts.json'), { accounts: [] }).accounts;
  const platform = Object.fromEntries(accounts.map((a) => [a.id, a.platform]));
  for (const [k, v] of Object.entries(CONFIG.extra_accounts || {})) platform[k] = v;
  const legacy = Object.fromEntries(accounts.filter((a) => a.was).map((a) => [a.was.toLowerCase(), a.id]));
  const now = state.last_run || new Date().toISOString();
  const from = new Date(Date.parse(now) - CONFIG.page_days * 864e5).toISOString();
  const A = new Map();
  const L = (x) => (x ? label(x) || x : x);
  const agent = (id) => {
    id = L(id);
    if (!A.has(id)) {
      const t = id.toLowerCase().split('@')[0].split('.');
      const pre = (id.match(/^([a-z]+-\d+)\./i) || [])[1]?.toLowerCase();
      const acct = pre && platform[pre] ? pre : legacy[t[0]] || legacy[t[t.length - 1]] || pre || '';
      A.set(id, { id, account: acct, provider: platform[acct] || '', basis: pre && platform[pre] ? 'prefix' : acct ? 'legacy name' : 'unknown', role: '', cells: [], repo: '', sources: [], key: false, generation: null, status: '' });
    }
    return A.get(id);
  };
  const cells = {}, links = new Map();
  const decisions = [];
  for (const [k, d] of Object.entries(sources).sort(([a], [b]) => a.localeCompare(b))) {
    const i = k.indexOf(':'), repo = k.slice(0, i), path = k.slice(i + 1);
    const url = `${GH}${repo}/blob/${state.repos[repo]?.branch || 'dev'}/${path}`;
    if (d.kind === 'agent') {
      const a = agent(d.id);
      if (!a.role && d.role) a.role = clean(d.role, 100);
      if (!a.repo || /agent\.json$/.test(path)) a.repo = a.repo || repo;
      if (d.cell && !a.cells.includes(d.cell)) a.cells.push(d.cell);
      if ((d.generation || 0) > (a.generation || 0)) a.generation = d.generation;
      if (d.status) a.status = d.status;
      if (url && a.sources.length < 5) a.sources.push(url);
      if (d.parent) { agent(d.parent); links.set(`${L(d.parent)}>${L(d.id)}`, [L(d.parent), L(d.id), 'parent']); }
    } else if (d.kind === 'key') {
      const a = agent(d.id); if (d.status === 'active') a.key = true; if (url && a.sources.length < 5) a.sources.push(url); if (!a.repo) a.repo = repo;
    } else if (d.kind === 'cell') {
      const name = repo.split('/')[1];
      cells[name] = d.title || name.replace(/^AgileCell__/, '').replace(/__/g, ' · ');
      for (const m of d.members) { const a = agent(m); if (!a.cells.includes(name)) a.cells.push(name); }
      if (d.lead) for (const m of d.members) if (m !== d.lead) links.set(`${L(d.lead)}>${L(m)}`, [L(d.lead), L(m), 'cell lead']);
    } else if (d.kind === 'decision' && d.at && d.at >= from.slice(0, 10)) {
      decisions.push({ time: d.at.length === 10 ? `${d.at}T12:00:00Z` : d.at.length === 16 ? `${d.at}:00Z` : d.at, kind: 'decision', agent: L(d.by) || '', title: clean(`${d.id.split('__')[1].replace(/-/g, ' ')} · ${d.status || 'recorded'}`), source: url, repo, origin: 'Decisions' });
      if (d.by) agent(d.by);
    }
  }
  const published = new Set([...A.values()].filter((a) => a.key).map((a) => a.id));
  const log = exportable(loadEvents(from), published);
  const events = [...log.map((e) => ({ time: e.t, kind: 'commit', agent: L(e.agent) || '', title: clean(e.title), source: `${GH}${e.repo}/commit/${e.sha}`, repo: e.repo, origin: 'GitHub' })), ...decisions]
    .filter((e) => e.time <= now).sort((a, b) => b.time.localeCompare(a.time)).map((e, i) => ({ id: String(i), session: '', to: '', ...e }));
  for (const e of events) if (e.agent) agent(e.agent);
  const per = new Map(); for (const e of events) if (e.agent) { if (!per.has(e.agent)) per.set(e.agent, []); per.get(e.agent).push(e); }
  for (const a of A.values()) { const l = per.get(a.id) || []; Object.assign(a, { last: l[0]?.time || '', records: l.length, work: l.find((e) => e.kind === 'commit')?.title || '', cell: a.cells[0] || '' }); }
  const commitsBy = new Map(); for (const e of log) commitsBy.set(e.repo, (commitsBy.get(e.repo) || 0) + 1);
  const coverage = Object.entries(state.repos).filter(([r]) => !REMOVED.repositories.has(r)).map(([r, x]) => [r, (x.head || '').slice(0, 7), commitsBy.get(r) || 0]).sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0]));
  // Compact for the page: events as [time, kind (0 commit, 1 decision), agent index or -1, repository index, ref, title];
  // ref is the commit or the decision's path, empty where there is no public link. The page expands it (page/loader.js).
  const agents = [...A.values()].filter((a) => !REMOVED.labels.has(a.id)).sort((a, b) => b.records - a.records || a.id.localeCompare(b.id)).map(({ sessions, ...a }) => a);
  const ai = new Map(agents.map((a, i) => [a.id, i])), repos = coverage.map((c) => c[0]), ri = new Map(repos.map((r, i) => [r, i]));
  const ev = events.map((e) => { const k = e.kind === 'decision' ? 1 : 0, ref = !e.source ? '' : k ? e.source.split('/blob/')[1].split('/').slice(1).join('/') : e.source.split('/commit/')[1]; return [e.time, k, e.agent ? ai.get(e.agent) ?? -1 : -1, ri.get(e.repo) ?? -1, ref, e.title]; });
  const snapshot = { schema: 1, now, from, last_full: state.last_full || '', agents, repos, events: ev, links: [...links.values()], coverage, cells };
  const text = JSON.stringify(snapshot);
  // The leak guard: the page data must carry none of these, whatever a source held.
  const bad = text.match(/session_[A-Za-z0-9]{6,}|claude\.ai\/code|trig_[A-Za-z0-9]{6,}|env_[A-Za-z0-9]{10,}|sha256:[0-9a-f]{8,}|BEGIN [A-Z ]*KEY|[\w.+-]+@[\w-]+\.(?:com|org|net|ai|io|pt|uk)(?![\w.-])/);
  if (bad) throw new Error(`leak guard: the snapshot would carry "${bad[0].slice(0, 12)}…"; nothing written`);
  writeJson(P.snapshot, snapshot, false);
  const out = { agents: A.size, events: events.length, links: links.size, cells: Object.keys(cells).length, repos: coverage.length };
  if (CONFIG.activity_export || process.env.OBSERVATORY_ACTIVITY === '1') out.activity = activity({ state, agents, cells, now });
  return out;
}

// ---------- activity: the small file for admin pages ----------
// data/activity.json, some tens of KB, for pages that show the factory's GitHub activity (a phone cannot load the
// 1.5 MB snapshot). Fields are described in collector/ACTIVITY.md; bump SCHEMA when one changes meaning.
export const ACTIVITY_SCHEMA = 'agent-activity/1';
export function activity({ state, agents, cells, now }) {
  const t = Date.parse(now), iso = (ms) => new Date(ms).toISOString().replace(/\.\d+Z$/, 'Z');
  const d1 = iso(t - 864e5), d7 = iso(t - 7 * 864e5), d14 = iso(t - 14 * 864e5);
  const log = exportable(loadEvents(d14), new Set(agents.filter((a) => a.key).map((a) => a.id))).filter((e) => e.t <= now);
  const runs = existsSync(P.runs) ? readFileSync(P.runs, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
  const last = runs[runs.length - 1] || {};
  const window = (from) => { const w = log.filter((e) => e.t >= from); return { commits: w.length, agents: new Set(w.filter((e) => e.agent).map((e) => e.agent)).size, repositories: new Set(w.map((e) => e.repo)).size, commits_without_agent: w.filter((e) => !e.agent).length }; };
  const link = (e) => `${GH}${e.repo}/commit/${e.sha}`;
  const roll = (key) => {
    const m = new Map();
    for (const e of log) { const k = e[key]; if (!k) continue; if (!m.has(k)) m.set(k, { c1: 0, c7: 0, c14: 0, last: null }); const x = m.get(k); x.c14++; if (e.t >= d7) x.c7++; if (e.t >= d1) x.c1++; if (!x.last || e.t > x.last.t) x.last = e; }
    return m;
  };
  const acct = new Map(agents.map((a) => [a.id, a.account || '']));
  const byAgent = [...roll('agent')].filter(([, x]) => x.c7).sort((a, b) => b[1].c1 - a[1].c1 || b[1].c7 - a[1].c7).slice(0, CONFIG.activity_top || 40)
    .map(([id, x]) => ({ agent: id, account: acct.get(id) || '', commits_24h: x.c1, commits_7d: x.c7, last: { time: x.last.t, repository: x.last.repo, title: x.last.title, url: link(x.last) } }));
  const repoRoll = roll('repo');
  const byRepo = [...repoRoll].filter(([, x]) => x.c7).sort((a, b) => b[1].c1 - a[1].c1 || b[1].c7 - a[1].c7).slice(0, CONFIG.activity_top || 40)
    .map(([r, x]) => ({ repository: r, url: `${GH}${r}`, commits_24h: x.c1, commits_7d: x.c7, last: { time: x.last.t, agent: x.last.agent || '', title: x.last.title, url: link(x.last) } }));
  // Stood still: active in the 7 days before the last 7, silent since (silence is not proof of inactivity).
  const gone = new Set(agents.filter((a) => /^(archived|archiving|retired|superseded)$/.test(a.status || '')).map((a) => a.id));
  const still = (m, n) => [...m].filter(([k, x]) => !x.c7 && x.c14 && !gone.has(k)).sort((a, b) => b[1].last.t.localeCompare(a[1].last.t)).slice(0, n).map(([k, x]) => ({ name: k, last_time: x.last.t, last_url: link(x.last) }));
  const doc = { schema: ACTIVITY_SCHEMA, generated_at: now, collected: { last_run: last.at || now, mode: last.mode || '', last_full: state.last_full || '' },
    page: CONFIG.page_url, full_data: `${CONFIG.page_url}data/snapshot.json`, fields: `${CONFIG.page_url}data/ACTIVITY.md`,
    totals: { agent_labels: agents.length, cells: Object.keys(cells).length, repositories: Object.keys(state.repos).length, organisations: CONFIG.orgs },
    last_24h: window(d1), last_7d: window(d7), by_agent: byAgent, by_repository: byRepo,
    stood_still: { agents: still(roll('agent'), 20), repositories: still(repoRoll, 20) },
    note: 'A commit is a step, not a piece of finished work: counts show activity, not output. Commits without an Agent: trailer (seeds, tools, people) are counted apart.',
    send: sendPart({ log, agents, gone, now, d1, d7, link }) };
  const text = JSON.stringify(doc);
  if (/session_[A-Za-z0-9]{6,}|claude\.ai\/code|env_[A-Za-z0-9]{10,}|sha256:[0-9a-f]{8,}/.test(text)) throw new Error('leak guard: activity.json would carry an id; nothing written');
  writeJson(P.activity, doc, false);
  writeFileSync(join(DATA, 'ACTIVITY.md'), readFileSync(join(HERE, 'ACTIVITY.md'), 'utf8'));
  return text.length;
}

// The Send part: its agents (labels with ".send.", or in a Send cell) and repositories (names matching Send), for
// send.sgit.ai/admin/agents/ (Issues__Send #1052). Fields agreed with cl-1.send.issues, 31 Dec 2026: issue numbers
// read from headlines (only "send-N" and "#N"), one shape for the last commit, no quiet or release lists.
const ISSUE = /\bsend-(\d{1,6})(?!\d|-[a-z])|(?:^|[\s(\[])#(\d{1,6})\b/gi;
// Only numbers that are issues (not pull requests): Send's public issues.json, read once per run (cl-1.send.issues).
let ISSUES = null;
export async function loadIssues() {
  const u = (CONFIG.send || {}).issues_json; if (!u) return null;
  try { const r = await fetch(u, { headers: { 'user-agent': 'agent-activity' } }); if (!r.ok) return null; const j = await r.json(); ISSUES = new Set((j.issues || []).map((i) => Number(i.number)).filter(Number.isFinite)); return ISSUES.size; } catch { return null; }
}
function sendPart({ log, agents, gone, now, d1, d7, link }) {
  const cfg = CONFIG.send || {}, lab = new RegExp(cfg.labels || '\\.send[.-]', 'i'), rep = new RegExp(cfg.repositories || 'Send', 'i'), cell = new RegExp(cfg.cells || 'Send', 'i');
  const ids = new Set(agents.filter((a) => lab.test(a.id) || (a.cells || []).some((c) => cell.test(c))).map((a) => a.id));
  const mine = log.filter((e) => rep.test(e.repo.split('/')[1]) || (e.agent && ids.has(e.agent)));
  const newest = (w) => w.reduce((m, e) => (!m || e.t > m.t ? e : m), null);
  const meta = new Map(agents.map((a) => [a.id, a]));
  const issuesOf = (w) => { const m = new Map(); for (const e of w) for (const x of e.title.matchAll(ISSUE)) { const n = Number(x[1] || x[2]); if (ISSUES && !ISSUES.has(n)) continue; if (!m.has(n) || e.t > m.get(n)) m.set(n, e.t); }
    return [...m].sort((a, b) => b[1].localeCompare(a[1])).slice(0, 20).map(([number, last_time]) => ({ number, last_time })); };
  const people = [...ids].filter((id) => !gone.has(id)).map((id) => { const w = mine.filter((x) => x.agent === id), e = newest(w), a = meta.get(id) || {};
    return { agent: id, account: a.account || '', role: a.role || '', commits_24h: w.filter((x) => x.t >= d1).length, commits_7d: w.filter((x) => x.t >= d7).length,
      last: e ? { time: e.t, title: e.title, url: link(e), repository: e.repo } : null, issues: issuesOf(w.filter((x) => x.t >= d7)) }; })
    .sort((a, b) => (b.last?.time || '').localeCompare(a.last?.time || ''));
  const t = Date.parse(now), hours = [];
  for (let h = 47; h >= 0; h--) { const from = new Date(t - (h + 1) * 36e5).toISOString(), to = new Date(t - h * 36e5).toISOString();
    hours.push({ hour: to.slice(0, 13) + ':00Z', commits: mine.filter((e) => e.t > from && e.t <= to).length }); }
  const repos = [...new Set(mine.map((e) => e.repo))].filter((r) => rep.test(r.split('/')[1])).map((r) => { const w = mine.filter((e) => e.repo === r), l = newest(w);
    return { repository: r, url: `${GH}${r}`, commits_24h: w.filter((e) => e.t >= d1).length, commits_7d: w.filter((e) => e.t >= d7).length, last: { time: l.t, title: l.title, url: link(l), agent: l.agent || '' } }; })
    .sort((a, b) => b.last.time.localeCompare(a.last.time));
  return { match: { labels: lab.source, repositories: rep.source, cells: cell.source }, issues_checked: !!ISSUES, last_24h: mine.filter((e) => e.t >= d1).length, last_7d: mine.filter((e) => e.t >= d7).length,
    agents: people, repositories: repos, by_hour: hours };
}

// ---------- page ----------
// site/observatory/index.html from page/: the shell, every stylesheet inline, the views' code run once the data is in.
export function page() {
  // The page and its script as two files, so the policy can be script-src 'self' with no inline script (account C, OB2).
  const src = join(HERE, '..', 'page'), dir = resolve(ROOT, process.env.OBSERVATORY_PAGE || CONFIG.page_dir), out = join(dir, 'index.html'), js = join(dir, 'observatory.js');
  const css = readdirSync(src).filter((f) => f.endsWith('.css')).sort().map((f) => readFileSync(join(src, f), 'utf8')).join('\n');
  const code = ['app', 'galaxy', 'network', 'timeline', 'control', 'routes'].map((f) => readFileSync(join(src, `${f}.js`), 'utf8')).join('\n;\n') + ';init()';
  const script = readFileSync(join(src, 'loader.js'), 'utf8').replace('DATA_URL_HERE', () => CONFIG.data_url || 'data/').replace('/*CODE_HERE*/', () => code);
  const version = createHash('sha256').update(script).digest('hex').slice(0, 10);
  const html = readFileSync(join(src, 'page.html.tpl'), 'utf8').replace(/NAME_HERE/g, () => CONFIG.display_name || 'Agent Observatory').replace(/PAGE_URL_HERE/g, () => CONFIG.page_url).replace('STYLE_HERE', () => css).replace('VERSION_HERE', version);
  if (/<script>|claude\.ai\/code|session_[A-Za-z0-9]{6,}/.test(html) || /claude\.ai\/code|session_[A-Za-z0-9]{6,}/.test(script)) throw new Error('leak guard: the page would carry an inline script or a session reference');
  mkdirSync(dir, { recursive: true }); writeFileSync(out, html); writeFileSync(js, script);
  // A former address of the page leads on to the new one (its data folder stays where it is: admin pages read it).
  for (const old of CONFIG.former_page_dirs || []) {
    const od = resolve(ROOT, process.env.OBSERVATORY_PAGE ? join(process.env.OBSERVATORY_PAGE, '..', old.split('/').pop()) : old);
    mkdirSync(od, { recursive: true });
    writeFileSync(join(od, 'index.html'), `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${CONFIG.display_name}</title><meta name="robots" content="noindex"><link rel="canonical" href="${CONFIG.page_url}"><meta http-equiv="refresh" content="0; url=${CONFIG.page_url}"></head><body><main><p>This page is now <a href="${CONFIG.page_url}">${CONFIG.display_name}</a>.</p></main></body></html>\n`);
    try { rmSync(join(od, 'observatory.js'), { force: true }); } catch { /* none */ }
  }
  return `${out.slice(ROOT.length + 1)}: ${html.length} bytes; observatory.js: ${script.length} bytes`;
}

// ---------- publish ----------
// In the daily Action: the changed files under the data and page folders go to dev as one commit through the GitHub
// API (GitHub verifies it as the workflow's own, as .github/ci/collector.mjs does), after the site's own build and
// quality checks pass with them; then the Pages workflow is started. The commit carries "Owner override:" with
// Dinis's words that allowed the workflow (config.json commit_override); without them nothing is committed.
export async function publish() {
  const { GH_TOKEN, REPO } = process.env;
  const files = git(['status', '--porcelain', '--untracked-files=all', '--', CONFIG.data_dir, CONFIG.page_dir], ROOT).split('\n').filter(Boolean).map((l) => l.slice(3));
  if (!files.length) return 'nothing changed';
  if (!CONFIG.commit_override) return `not committed: config.json has no commit_override (Dinis's words allowing the daily run); ${files.length} file(s) left in the working tree`;
  if (!GH_TOKEN || !REPO) return `not committed: no GH_TOKEN or REPO; ${files.length} file(s) left in the working tree`;
  for (const [what, args] of [['build', ['.github/ci/build.mjs']], ['quality', ['.github/ci/quality.mjs', '_site']]]) {
    // The site's own checks run without the write token (it is only for the commit and the Pages dispatch below).
    const r = spawnSync('node', args, { cwd: ROOT, encoding: 'utf8', env: { ...process.env, GH_TOKEN: '', GITHUB_TOKEN: '', SITE_VERSION: 'observatory-check' } });
    if (r.status !== 0) throw new Error(`not committed: the site's ${what} check fails:\n${(r.stdout + r.stderr).trim().split('\n').slice(-12).join('\n')}`);
  }
  rmSync(join(ROOT, '_site'), { recursive: true, force: true });
  const call = async (method, path, body) => {
    const r = await fetch(`https://api.github.com/repos/${REPO}${path}`, { method, headers: { authorization: `Bearer ${GH_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'agent-observatory', 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error(`${method} ${path}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
    return r.status === 204 ? null : r.json();
  };
  const entries = [];
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) { entries.push({ path: f, mode: '100644', type: 'blob', sha: null }); continue; }
    const b = await call('POST', '/git/blobs', { content: readFileSync(join(ROOT, f)).toString('base64'), encoding: 'base64' });
    entries.push({ path: f, mode: '100644', type: 'blob', sha: b.sha });
  }
  const last = readFileSync(P.runs, 'utf8').trim().split('\n').pop();
  const message = `observatory: daily ${JSON.parse(last).mode} run, ${files.length} file(s)\n\n${last}\n\nOwner override: ${CONFIG.commit_override}`;
  // dev is busy: if it moved since the checkout, build the same files on its new head and try again (the commit only
  // ever carries this job's own data files, so a newer head is safe to build on). At most 5 tries, never a force.
  let c = null, head = git(['rev-parse', 'HEAD'], ROOT).trim();
  for (let attempt = 1; attempt <= 5 && !c; attempt++) {
    const base = await call('GET', `/git/commits/${head}`);
    const tree = await call('POST', '/git/trees', { base_tree: base.tree.sha, tree: entries });
    const made = await call('POST', '/git/commits', { message, tree: tree.sha, parents: [head] });
    try { await call('PATCH', '/git/refs/heads/dev', { sha: made.sha, force: false }); c = made; }
    catch (e) {
      if (!/HTTP 422/.test(e.message) || attempt === 5) throw e;
      head = (await call('GET', '/git/ref/heads/dev')).object.sha; await sleep(2000 * attempt);
    }
  }
  let pages = 'Pages started';
  try { await call('POST', '/actions/workflows/pages.yml/dispatches', { ref: 'dev' }); } catch (e) { pages = `Pages not started: ${e.message}`; }
  return `committed ${c.sha.slice(0, 7)} on dev (${files.length} file(s)); ${pages}`;
}

// ---------- cli ----------
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const a = process.argv.slice(2), cmd = a[0], opt = (f) => { const i = a.indexOf(f); return i >= 0 ? a[i + 1] : undefined; };
  const say = (s) => { console.log(s); if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + '\n'); };
  try {
    if (cmd === 'build') { await loadIssues(); say(`### Observatory build\n${JSON.stringify(build())}`); }
    else if (cmd === 'page') { say(`### Observatory page\n${page()}`); }
    else if (cmd === 'publish') { say(`### Observatory publish\n${await publish()}`); }
    else if (cmd === 'run') {
      const r = await run({ full: a.includes('--full'), reposFile: opt('--repos-file'), backfillDays: Number(opt('--backfill-days') || CONFIG.backfill_days), only: opt('--only')?.split(',') });
      say(`### Observatory ${r.summary.mode} run, ${r.summary.at}\n\n| listed | heads checked | changed | commits added | documents read | drift | gone | errors |\n|---|---|---|---|---|---|---|---|\n| ${[r.summary.listed, r.summary.heads_checked, r.summary.changed, r.summary.commits_added, r.summary.documents_read, r.summary.drift, r.summary.gone, r.summary.errors].join(' | ')} |`);
      for (const d of r.drift.slice(0, 40)) say(`- drift: ${d.path} (${d.now})`);
      for (const e of r.errors.slice(0, 40)) say(`- could not read ${e.repo}: ${e.error}`);
      say(`build: ${JSON.stringify(build())}`);
    } else { console.error('usage: observatory.mjs run [--full] [--repos-file f] [--backfill-days n] [--only a/b,...] | build | page | publish'); process.exit(2); }
  } catch (e) { say(`### Observatory\n- **failed:** ${clean(e.message, 300)}`); process.exit(1); }
}
