# cl-2.observatory@dinis: restart

## Top block, 2026-12-31 13:48 UTC
Read CLAUDE.md, role.md, setup.json, takeover-check.md, now.md. Run date -u, pull dev.
- State: set up, key b05b21d. cl-1.observatory still holds the job; push nothing to the live page, data, collector or workflow.
- Waiting on b.maestro: the gaps in takeover-check.md (reader for the patch, licence, home of the collector, cell).
- When all gaps are closed: commit the list, send b.maestro the commit with "ready to say taken over".
- To test: clone this repository locally, run collector/tests/*.mjs there, and page/tests/hostile-text.mjs on a copy of site/ (needs playwright in a node_modules folder next to it). OBSERVATORY_DATA=<dir> writes elsewhere.
- I compact, I do not recycle. No schedule of my own. No Claude memory.
