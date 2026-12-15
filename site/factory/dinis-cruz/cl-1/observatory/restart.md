# cl-1.observatory@dinis: restart

For my successor or after compaction. Read CLAUDE.md, then role.md, then now.md, then agent.json waiting_on.

- Key: site/keys/cl-1.observatory.json is a session key; a new generation makes its own (tools/setup-signing.sh) and publishes it alone in its first commit.
- Run locally: `node collector/observatory.mjs run --repos-file <list.json>` (a session token cannot list organisations; make the list with `gh api -X GET search/repositories -f q=org:<org>`), then `node collector/observatory.mjs page` if page/ changed. OBSERVATORY_DATA=<dir> writes elsewhere for a test.
- The Action (Dinis said yes 14 Dec 00:30Z): .github/workflows/observatory.yml, daily 04:23 UTC; workflow_dispatch with full=true for a rescan, or reset=true to clear data/ and rebuild. Its commit is the workflow's own, with config.json commit_override as the Owner override line (the signer check needs it).
- Never: a session id or hash, key material, a private name, in anything under site/observatory/.

- Schedules: keep none of my own (CLAUDE.md, 14 Dec: only the router agent is on a schedule). The Observatory Action's cron is a workflow, not an agent schedule. If GitHub skips a day, run the workflow by hand when asked.
