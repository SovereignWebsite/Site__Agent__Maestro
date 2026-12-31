#!/usr/bin/env node
// An entry in removed.json leaves every served file (log, sources, state, snapshot, activity), and the log keeps a
// headline only where the exports would show it. Works on a copy of the collector in a temporary folder.
// Run: node site/factory/dinis-cruz/cl-1/observatory/collector/tests/removals.mjs   (needs git; no network)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, cpSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), T = mkdtempSync(join(tmpdir(), 'obs-removals-'));
const col = join(T, 'a/b/c/d/e/f/g/collector'), base = join(T, 'base'), data = join(T, 'data');
mkdirSync(dirname(col), { recursive: true }); cpSync(join(HERE, '..'), col, { recursive: true });
const g = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.invalid', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.invalid' } });
const repos = [];
const make = (name, agents) => {
  const w = join(T, 'work', name); mkdirSync(join(w, 'site/keys'), { recursive: true }); g(['init', '-q', '-b', 'dev'], w);
  for (const a of agents) writeFileSync(join(w, 'site/keys', `${a.split('@')[0]}.json`), JSON.stringify({ agent: a, status: 'active' }));
  writeFileSync(join(w, 'agent.json'), JSON.stringify({ agent: agents[0], parent: 'cl-9.gone@dinis' }));
  g(['add', '-A'], w);
  for (const a of agents) g(['commit', '-q', '--allow-empty', '-m', `headline of ${a.split('@')[0]}\n\nAgent: ${a}`], w);
  mkdirSync(dirname(join(base, name)), { recursive: true }); g(['clone', '-q', '--bare', w, join(base, `${name}.git`)], T);
  repos.push({ repo: name, branch: 'dev', pushed_at: '2026-12-31T00:00:00Z' });
};
make('SovereignWebsite/Kept', ['cl-9.kept@dinis', 'cl-9.gone@dinis']); make('SovereignWebsite/Out', ['cl-9.other@dinis']); make('SGit-AI/Counted', ['cl-9.kept@dinis']);
writeFileSync(join(T, 'repos.json'), JSON.stringify(repos));
const run = (...x) => execFileSync('node', [join(col, 'observatory.mjs'), 'run', '--repos-file', join(T, 'repos.json'), '--backfill-days', '3650', ...x], { encoding: 'utf8', env: { ...process.env, OBSERVATORY_DATA: data, OBSERVATORY_GIT_BASE: `file://${base}/`, OBSERVATORY_ACTIVITY: '1', GITHUB_STEP_SUMMARY: '' } });
const read = () => Object.fromEntries([...['snapshot.json', 'activity.json', 'sources.json', 'state.json'].map((f) => [f, readFileSync(join(data, f), 'utf8')]), ['log', readdirSync(join(data, 'events')).map((f) => readFileSync(join(data, 'events', f), 'utf8')).join('')]]);
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
run(); let f = read(); const rows = () => f.log.trim().split('\n').map((l) => JSON.parse(l));
ok(rows().length === 4, `expected 4 commits, got ${rows().length}`);
ok(rows().find((e) => e.repo === 'SovereignWebsite/Kept' && e.agent === 'cl-9.kept@dinis')?.title === 'headline of cl-9.kept', 'a published agent lost its headline');
ok(rows().find((e) => e.repo === 'SGit-AI/Counted')?.title === '', 'a headline outside headline_orgs reached the log');
ok(f['snapshot.json'].includes('cl-9.gone@dinis') && f['sources.json'].includes('Out'), 'the entries to remove were never there');
writeFileSync(join(col, 'removed.json'), JSON.stringify({ commits: [], labels: ['cl-9.gone@dinis'], repositories: ['SovereignWebsite/Out'] }));
for (const mode of [[], ['--full']]) {
  run(...mode); f = read(); const m = mode[0] || 'delta';
  for (const [k, v] of Object.entries(f)) { ok(!/cl-9\.gone@dinis|headline of cl-9\.gone/.test(v), `${m}: ${k} still has the removed label`); ok(!v.includes('SovereignWebsite/Out'), `${m}: ${k} still has the removed repository`); }
  ok(rows().length === 3, `${m}: expected 3 commits left (the label's commit stays as a count), got ${rows().length}`);
}
rmSync(T, { recursive: true, force: true });
if (fail.length) { console.error('removals: FAIL\n- ' + fail.join('\n- ')); process.exit(1); }
console.log('removals: pass');
