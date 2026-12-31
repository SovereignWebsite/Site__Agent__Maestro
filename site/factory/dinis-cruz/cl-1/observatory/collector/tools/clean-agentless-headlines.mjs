#!/usr/bin/env node
// One-time clean of the stored event log (licence condition, 31 Dec 2026, in place of a reset run). The log under
// site/observatory/data/events/ is served, so it follows the same rule as the exports (exportable()): a headline
// stays only when the commit's Agent: label is one of our published agents (an active key in sources.json) and its
// organisation is in config headline_orgs; every other commit keeps its time, repository, commit and label and loses
// its headline. Lines keep their order; untouched lines stay byte for byte. Prints only counts.
// The old headlines stay in git history: this is a clean of the served files, not a removal from history.
// Run from the repository root: node site/factory/dinis-cruz/cl-1/observatory/collector/tools/clean-agentless-headlines.mjs [data dir]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const data = resolve(process.argv[2] || 'site/observatory/data'), dir = join(data, 'events');
const config = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'config.json'), 'utf8'));
const orgs = new Set(config.headline_orgs || []);
const sources = JSON.parse(readFileSync(join(data, 'sources.json'), 'utf8'));
const published = new Set(Object.values(sources).filter((d) => d.kind === 'key' && d.status === 'active').map((d) => d.id));
let files = 0, lines = 0, cleaned = 0;
for (const f of readdirSync(dir).filter((x) => /^\d{4}-\d{2}\.jsonl$/.test(x)).sort()) {
  const path = join(dir, f);
  const out = readFileSync(path, 'utf8').split('\n').map((l) => {
    if (!l) return l; lines++;
    const e = JSON.parse(l);
    const keep = e.agent && published.has(e.agent) && orgs.has(String(e.repo).split('/')[0]);
    if (!keep && e.title) { e.title = ''; cleaned++; return JSON.stringify(e); }
    return l;
  });
  writeFileSync(path, out.join('\n')); files++;
}
console.log(`clean-agentless-headlines: ${files} file(s), ${lines} commit(s), ${cleaned} headline(s) blanked`);
