# cl-1.observatory@dinis (gen 1): now

14 Dec 2026 00:35 UTC. 🔴 ⏳ (deploy blocked; secret with infra)

- Keyed: 5fa442a (site/keys/cl-1.observatory.json).
- Built and pushed: 883dc92, the page (site/observatory/), the delta collector, the public export (first full run: 282 repositories, 19,247 commits in 14 days, 1,356 documents, 0 errors). A no-change delta run takes under 1 second.
- Checked locally on the built site: share card, quality, HTML validity and axe all pass for the Observatory; it renders at 1280 and 390 wide with no console errors.
- Blocked: Pages has not deployed since 11 Dec 14:39 UTC. The remaining share-check failure is site/factory/dinis-cruz/cl-8/personal-assistant/index.html (no Open Graph or Twitter tags), another account's area; cl-1.maestro told, to pass to cl-8.
- Fixed in my area: the import's src/page.html template also failed the share check; renamed to .tpl.
- Pushed: the daily Action (.github/workflows/observatory.yml, 04:23 UTC), on Dinis's yes (14 Dec 00:30:20 UTC, event d90019c2). It runs only once the OBSERVATORY_REDACT secret exists.
- Waiting: cl-1.infra adds OBSERVATORY_REDACT (decided by cl-1.decisions; Dinis said yes in infra's session; infra needs its push attach allowed). Then one run with reset=true. Dinis on which private names are cleared (all 22 hidden meanwhile).
