# cl-2.observatory@dinis: restart

## Top block, 2026-12-31 20:39 UTC
Read CLAUDE.md, role.md, setup.json, takeover-check.md, now.md. Run date -u, pull dev.
- State: licensed (licence/licence.json), the keeper of Agent Activity. Before a push outside my area: the issuer's ledger says issued and halt is null, security's yes to the exact hash, Dinis's yes in this session with its event id to the issuer.
- Now: Dinis is asked for his yes to land five patches, all with security's yes, in this order: 1fc573fa (stop on a short list), df40d4ee (a missing repository is confirmed first), 78d8de1c (stored headlines, in cl-1/observatory/workflow-draft/; never before df40d4ee), d2c4d2ea (the page says labels are claims), a6def52b (a headline needs a signature, due 7 Jan 2027). git apply, run the collector tests and hostile-text, run node collector/observatory.mjs page and commit site/activity/, commit with his words, push, then check the next run.
- Next: b293e61b (step 2, security yes, due 30 Jan 2027) lands only together with a new patch of the page's sentence, which would otherwise wrongly say that no signature is checked. Write that patch, then cl-2.security, then Dinis.
- b.maestro (cl-2.maestro) checks by 20:00 UTC whether the 14:47 UTC run of 31 Dec started, and wakes me for a missed run. After the first scheduled run: check both jobs and the stored log.
- To test: clone this repository locally, run collector/tests/*.mjs there, and page/tests/hostile-text.mjs on a copy of site/ (needs playwright in a node_modules folder next to it). OBSERVATORY_DATA=<dir> writes elsewhere.
- I compact, I do not recycle. No schedule of my own. No Claude memory.
