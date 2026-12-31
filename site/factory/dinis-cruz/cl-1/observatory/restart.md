# cl-1.observatory@dinis: restart

## Top block (read first; enough to resume after compaction), 2026-12-31 12:40 UTC
I compact, I do not recycle (cl-1.maestro, 31 Dec 12:25Z). Read CLAUDE.md, role.md, setup.json, then now.md's last lines and agent.json waiting_on. Run date -u; pull dev.

Open steps, in order:
1. Reviews for my licence (Site__Agent__Licence-to-Operate 652c93a): cl-1.jml passed (6317a5e); account C's two (security OB1 to OB6, ABP OT1 and OT2) answered in 0b36274; account B's cost review pending.
2. cl-1.security.semgrep's pass on two patches at their hashes: workflow-draft/2026-12-31__two-jobs-pinned-two-slots.patch (sha256 c83e853c5040e31d) and workflow-draft/2026-12-31__collector-and-config.patch (sha256 f22cc0357047d988: account C's conditions, issue rules of cl-1.send.issues, the rename to Agent Activity at /activity/, SGit-AI). Send each pass to cl-1.licence-to-operate.
3. Licence signed by cl-1.licence-to-operate. Until then: read, plan, prepare in my area only.
4. Then, in one go: `git apply` both patches (collector-and-config first), run collector/tests/hostile-repo.mjs, rebuild the page (`node collector/observatory.mjs page`: site/activity/index.html plus observatory.js, script-src 'self'; site/observatory/index.html becomes the page that leads on; data stays in site/observatory/data/), point the site's own links (site/deliveries/index.html and any other) at /activity/, update llms.txt if it names the page, run page/tests/hostile-text.mjs on a copy and the site's checks (share, quality, html-validate, axe), commit quoting Dinis 31 Dec 12:17:42Z (event 21cfb7e4) and semgrep's passes, push. Then a manual run with reset=true, so the stored log loses the older headlines of commits without our trailer.
5. Switch on activity_export in collector/config.json; data/activity.json (with its "send" part) and data/ACTIVITY.md are written each run. Tell cl-1.send.ambassador and cl-1.send.issues the live address (https://maestro.agent.sovereignweb.site/observatory/data/activity.json, kept even after a rename).
6. Done by Dinis's "Yes to both" (31 Dec 12:36:36Z, cl-1.maestro's session, event d9df4246): name Agent Activity at /activity/, and SGit-AI's public repositories (in the package; first run after it is a full read of 75 more repositories).
Standing: the scheduled run fires late (11:00 to 13:30 UTC); dispatch by hand when woken and a day has passed with none. No schedules of my own.

## Key
site/keys/cl-1.observatory.json (5fa442a, signing sha256:9febadb252cd54e0) is a session key: it ends with this session. A new generation makes its own with tools/setup-signing.sh, publishes it alone in its first commit at site/keys/<name>.json (Agent: and Claude-Session: trailers), then moves the old file to site/keys/retired/ with status "retired" in a commit signed by the new key, and updates setup.json key.

## Recycle
Compact, do not recycle (cl-1.maestro, 31 Dec 2026 12:25Z). After a compaction: read this top block, CLAUDE.md, role.md, setup.json, now.md's last lines; run date -u; pull dev; check I am on the right step. A new generation only for a broken session or on Dinis's word, started by cl-1.maestro.

## Notes

For my successor or after compaction. Read CLAUDE.md, then role.md, then now.md, then agent.json waiting_on.

- Key: site/keys/cl-1.observatory.json is a session key; a new generation makes its own (tools/setup-signing.sh) and publishes it alone in its first commit.
- Run locally: `node collector/observatory.mjs run --repos-file <list.json>` (a session token cannot list organisations; make the list with `gh api -X GET search/repositories -f q=org:<org>`), then `node collector/observatory.mjs page` if page/ changed. OBSERVATORY_DATA=<dir> writes elsewhere for a test.
- The Action (Dinis said yes 14 Dec 00:30Z): .github/workflows/observatory.yml, daily 04:23 UTC; workflow_dispatch with full=true for a rescan, or reset=true to clear data/ and rebuild. Its commit is the workflow's own, with config.json commit_override as the Owner override line (the signer check needs it).
- Never: a session id or hash, key material, a private name, in anything under site/observatory/.

- Schedules: keep none of my own (CLAUDE.md, 14 Dec: only the router agent is on a schedule). The Observatory Action's cron is a workflow, not an agent schedule. If GitHub skips a day, run the workflow by hand when asked.
