# cl-1.observatory@dinis: restart

## Top block (read first; enough to resume after compaction), 2026-12-31 12:25 UTC
I compact, I do not recycle (cl-1.maestro, 31 Dec 12:25Z). Read CLAUDE.md, role.md, setup.json, then now.md's last lines and agent.json waiting_on. Run date -u; pull dev.

Open steps, in order:
1. Reviews for my licence (Site__Agent__Licence-to-Operate 652c93a, licences/cl-1.observatory/gen1/round.json): cl-1.jml gen 9 passed at 4673f53 (df676db); still the accountant, account C's two (asked by cl-1.maestro, "19f90e0, or newer"). Answer findings in my area.
2. Licence signed by cl-1.licence-to-operate. Until then: read, plan, prepare in my area only.
3. Push the patch exactly as workflow-draft/2026-12-31__two-slots-pinned.patch (cron 17 3 and 47 14, actions pinned by commit; sha256 f439ef497506d962), which cl-1.security.semgrep passed (31 Dec 12:29:04Z); commit quotes Dinis, 31 Dec 12:17:42Z, event 21cfb7e4. If anything differs, send semgrep the hash first.
4. Switch on activity_export in collector/config.json; then data/activity.json (with its "send" part) and data/ACTIVITY.md are written each run. Tell cl-1.send.ambassador and cl-1.send.issues the live address (https://maestro.agent.sovereignweb.site/observatory/data/activity.json). Fields agreed with cl-1.send.issues first.
   The data address stays /observatory/data/activity.json even after a rename (cl-1.send.issues reads it there).
5. On Dinis's answer only (asked by cl-1.maestro): the page's name (display_name and page_url in config.json, plus a redirect page at /observatory/), and adding SGit-AI's public repositories (one line in config orgs; trial: 75 repositories, 63 s, about 40 KB).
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
