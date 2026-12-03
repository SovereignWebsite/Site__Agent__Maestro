// Render an agent.jml/1 file as ascii art. Usage: node jml-ascii.mjs <jml.json> > jml.txt
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const W = 80, mark = { done: '[x]', partial: '[~]', missing: '[ ]', 'n/a': '[-]' };
const line = (s = '') => '| ' + s.slice(0, W - 4).padEnd(W - 4) + ' |';
const rule = (ch = '-') => '+' + ch.repeat(W - 2) + '+';
const out = [rule('='), line(`AGENT JML  ${j.event.toUpperCase()}  ${j.agent}`), line(`account ${j.account}   at ${j.at}`), line(j.session), rule('=')];
const groups = [...new Set(j.checks.map(c => c.group))];
for (const g of groups) {
  const cs = j.checks.filter(c => c.group === g), ok = cs.filter(c => c.status === 'done' || c.status === 'n/a').length;
  const bar = '#'.repeat(Math.round(10 * ok / cs.length)).padEnd(10, '.');
  out.push(line(`${g.toUpperCase().padEnd(13)} [${bar}] ${ok}/${cs.length}`));
  for (const c of cs) {
    out.push(line(`  ${mark[c.status] ?? '[?]'} ${c.id.padEnd(17)} ${c.proof === 'session' ? '(self)' : '      '} ${c.label}`));
    if (c.status !== 'done' && c.note) out.push(line(`        > ${c.note}`));
  }
  out.push(rule());
}
const n = s => j.checks.filter(c => c.status === s).length;
out.push(line(`done ${n('done')}  partial ${n('partial')}  missing ${n('missing')}  n/a ${n('n/a')}   of ${j.checks.length}`));
out.push(line('[x] done  [~] partial  [ ] missing  [-] n/a  (self) self-attested'));
out.push(rule('='));
console.log(out.join('\n'));
