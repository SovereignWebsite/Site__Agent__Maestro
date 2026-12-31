# cl-2.observatory@dinis: restart

## Top block, 2026-12-31 18:05 UTC
Read CLAUDE.md, role.md, setup.json, takeover-check.md, now.md. Run date -u, pull dev.
- State: licensed (licence/licence.json), the keeper of Agent Activity. Before a push outside my area: the issuer's ledger says issued and halt is null, security's yes to the exact hash, Dinis's yes in this session with its event id to the issuer.
- Now: Dinis is asked for his yes to land one patch: workflow-draft/2026-12-31__stop-on-a-short-repository-list.patch (1fc573fa, security yes). git apply, run the collector tests, commit with his words, push, then check the next run.
- ../../cl-1/observatory/workflow-draft/2026-12-31__scrublog-applies-the-export-rule.patch (78d8de1c, security yes) must NOT land before 2026-12-31__a-missing-repository-is-confirmed.patch (df40d4ee): with a gap in GitHub's list it blanks stored headlines for good.
- With cl-2.security to read, then Dinis's yes: the page's sentence (d2c4d2ea), df40d4ee, step 1 of the signature check (a6def52b, due 7 Jan 2027), step 2 (b293e61b, due 30 Jan 2027). Landing order and reasons: the end of takeover-check.md.
- b.maestro (cl-2.maestro) checks by 20:00 UTC whether the 14:47 UTC run of 31 Dec started, and wakes me for a missed run. After the first scheduled run: check both jobs and the stored log.
- To test: clone this repository locally, run collector/tests/*.mjs there, and page/tests/hostile-text.mjs on a copy of site/ (needs playwright in a node_modules folder next to it). OBSERVATORY_DATA=<dir> writes elsewhere.
- I compact, I do not recycle. No schedule of my own. No Claude memory.
