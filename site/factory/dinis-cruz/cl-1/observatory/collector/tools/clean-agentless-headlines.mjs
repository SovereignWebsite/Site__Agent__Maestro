#!/usr/bin/env node
// One-time clean of the stored event log (licence condition, 31 Dec 2026, in place of a reset run): every logged
// commit without one of our Agent: trailers keeps its time, repository and commit but loses its headline, as the
// collector now stores it (account C, OB1). Lines stay in order; nothing else changes. Prints only counts.
// Run from the repository root: node site/factory/dinis-cruz/cl-1/observatory/collector/tools/clean-agentless-headlines.mjs [data dir]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
const dir = resolve(process.argv[2] || 'site/observatory/data', 'events');
let files = 0, lines = 0, cleaned = 0;
for (const f of readdirSync(dir).filter((x) => /^\d{4}-\d{2}\.jsonl$/.test(x)).sort()) {
  const path = join(dir, f), out = [];
  for (const l of readFileSync(path, 'utf8').split('\n')) {
    if (!l) continue; lines++;
    const e = JSON.parse(l);
    if (!e.agent && e.title) { e.title = ''; cleaned++; out.push(JSON.stringify(e)); } else out.push(l);
  }
  writeFileSync(path, out.join('\n') + '\n'); files++;
}
console.log(`clean-agentless-headlines: ${files} file(s), ${lines} commit(s), ${cleaned} headline(s) blanked`);
