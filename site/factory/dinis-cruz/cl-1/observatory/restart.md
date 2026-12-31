# cl-1.observatory@dinis: restart

## Top block (read first; enough to resume after compaction), 2026-12-31 13:30 UTC
I compact, I do not recycle (cl-1.maestro, 31 Dec 12:25Z). Read CLAUDE.md, role.md, setup.json, then now.md's last lines and agent.json waiting_on. Run date -u; pull dev.

Open steps: see handover-2026-12-31__to-cl-2.observatory.md (the full list). In short: published 46c56f8 on the licence; waiting on cl-1.security.semgrep for (1) the publish retry patch and esc(k) at 713f9d1, (2) the re-read of the clean script at 089d283 (the clean is due by 1 Jan 2027 about 13:20 UTC). Everything on account A except Send moves to cl-2 (Dinis, 31 Dec 13:22:59Z, event 1d081f12): no new work; finish what semgrep passes; sleep when cl-2.observatory writes "taken over"; cl-1.maestro archives.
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
