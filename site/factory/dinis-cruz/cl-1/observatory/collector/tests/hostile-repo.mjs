#!/usr/bin/env node
// The collector never runs anything from a repository it reads, and exports only what the allowlist allows
// (account C, OB1, OB4, OB6). Builds a hostile repository locally and collects it through file://.
// Run: node site/factory/dinis-cruz/cl-1/observatory/collector/tests/hostile-repo.mjs   (needs git; no network)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, symlinkSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), T = mkdtempSync(join(tmpdir(), 'obs-hostile-'));
const marker = join(T, 'PWNED'), work = join(T, 'work'), base = join(T, 'base'), data = join(T, 'data');
const g = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.invalid', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.invalid' } });
mkdirSync(work, { recursive: true }); g(['init', '-q', '-b', 'dev'], work);
const w = (p, c) => { mkdirSync(dirname(join(work, p)), { recursive: true }); writeFileSync(join(work, p), c); };
// Bait that would run something if the collector checked out, ran hooks or honoured repository config.
w('.gitattributes', '* filter=evil diff=evil\n');
w('.gitmodules', `[submodule "x"]\n\tpath = x\n\turl = file://${T}/nowhere\n`);
w('.githooks/post-checkout', `#!/bin/sh\ntouch ${marker}\n`);
w('package.json', JSON.stringify({ scripts: { postinstall: `touch ${marker}` } }));
// (Repository config such as core.hooksPath or a filter driver never travels with a clone, so it is not bait here;
// the collector also runs git with no global or system config.)
// Documents: markup in a role, a symlink posing as cell.json, a key file too big to be one.
w('site/factory/x/agent.json', JSON.stringify({ agent: 'cl-9.evil@dinis', role: '<img src=x onerror=alert(1)> keeper', session: 'https://claude.ai/code/session_01ABCDEFGHIJKLMNOPQRS' }));
symlinkSync('/etc/passwd', join(work, 'cell.json'));
w('site/keys/cl-9.big.json', JSON.stringify({ agent: 'cl-9.big@dinis', pad: 'x'.repeat(300 * 1024) }));
g(['add', '-A'], work);
g(['commit', '-q', '-m', 'person <b>Private Name</b> ghp_abcdefghijklmnopqrstu1234 no trailer'], work);
g(['commit', '-q', '--allow-empty', '-m', 'cl-9.evil: <script>alert(1)</script> see https://x.example/a\n\nAgent: cl-9.evil@dinis'], work);
mkdirSync(join(base, 'Evil'), { recursive: true }); g(['clone', '-q', '--bare', work, join(base, 'Evil', 'Repo.git')], T);
writeFileSync(join(T, 'repos.json'), JSON.stringify([{ repo: 'Evil/Repo', branch: 'dev', pushed_at: '2026-12-31T00:00:00Z' }]));
// Collect it.
const out = execFileSync('node', [join(HERE, '..', 'observatory.mjs'), 'run', '--repos-file', join(T, 'repos.json'), '--backfill-days', '3650'],
  { encoding: 'utf8', env: { ...process.env, OBSERVATORY_DATA: data, OBSERVATORY_GIT_BASE: `file://${base}/`, OBSERVATORY_ACTIVITY: '1', GITHUB_STEP_SUMMARY: '' } });
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
const log = readdirSync(join(data, 'events')).flatMap((f) => readFileSync(join(data, 'events', f), 'utf8').trim().split('\n')).map((l) => JSON.parse(l));
const sources = JSON.parse(readFileSync(join(data, 'sources.json'), 'utf8'));
const all = [readFileSync(join(data, 'snapshot.json'), 'utf8'), readFileSync(join(data, 'activity.json'), 'utf8'), JSON.stringify(log), JSON.stringify(sources)].join('\n');
ok(!existsSync(marker), 'something from the repository ran (marker file exists)');
ok(!/node_modules/.test(readdirSync(T).join(' ')), 'something was installed');
ok(log.length === 2, `expected 2 commits, got ${log.length}`);
ok(log.some((e) => !e.agent && e.title === ''), 'a commit without our Agent: trailer kept its headline');
ok(!all.includes('Private Name'), 'a headline of a commit without trailer reached an export');
ok(!all.includes('ghp_'), 'a token reached an export');
ok(!/session_01ABC|claude\.ai\/code/.test(all), 'a session id reached an export');
ok(!all.includes('root:'), 'the symlinked /etc/passwd was read');
ok(!Object.keys(sources).some((k) => k.endsWith('cell.json')), 'the symlink posing as cell.json became a source');
ok(!Object.keys(sources).some((k) => k.includes('cl-9.big')), 'an oversized document was read');
ok(Object.keys(sources).some((k) => k.endsWith('agent.json')), 'the plain agent.json was not read');
ok(log.some((e) => e.agent === 'cl-9.evil@dinis' && e.title.includes('<script>') && !e.title.includes('https://')), 'the agent commit headline was not kept (cleaned) as text');
const exp = readFileSync(join(data, 'snapshot.json'), 'utf8') + readFileSync(join(data, 'activity.json'), 'utf8');
ok(!exp.includes('<script>alert(1)</script>'), 'an unpublished agent outside our headline organisations got a headline in an export');
ok(JSON.parse(readFileSync(join(data, 'snapshot.json'), 'utf8')).events.length === 2, 'the commits are not kept as counts');
if (!process.env.KEEP) rmSync(T, { recursive: true, force: true }); else console.log('kept', T);
if (fail.length) { console.error('hostile-repo: FAIL\n- ' + fail.join('\n- ') + '\n' + out); process.exit(1); }
console.log('hostile-repo: pass (14 checks). Markup stays as text in the data; the page escapes it (tests/hostile-text.mjs).');
