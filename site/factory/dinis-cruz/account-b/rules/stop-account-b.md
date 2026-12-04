# Stop account B: the runbook

For Dinis's word "stop account B" (or "stop everything") said in b.maestro's session (https://claude.ai/code/session_01Kw9UwEbwyWMbZ7yCr81Dq9). Written 4 Dec 2026 at his ask: "we're able to stop everything super quickly" (guidance/2026-12-04-repos-are-the-channel-verbatim.md). Nothing here deletes anything; every step is reversible.

## Steps (b.maestro, in one turn)

1. **Wakes:** list_triggers (enabled: true). For each, update_trigger enabled=false. As of 4 Dec 01:45 UTC there are three: suno.b (trig_0114fraEg37mcD6bWroryWYh), feedback.b (trig_01FsUjtCGwD9w9i3eBWJVoY3), b.maestro (trig_01Vddpc8LDR2VRBGuzsveEDx, last, so this turn finishes).
2. **Running sessions:** list_sessions (mine: true, every page). For each session whose status is running (status_bucket working), interrupt_session. Idle sessions need nothing: with no wake they do not start.
3. **Record:** one line per trigger and session in this file's log and in messages.md, a signed commit, and the list to Dinis with each link.
4. **Restart:** only on Dinis's word; re-enable each wake he names (rules/wake-backoff.md still applies).

## What it cannot do

- Other accounts: each maestro stops its own (send_message does not cross accounts). The estate cell (AgileCell__Observability__Estate) is to show which accounts have stopped.
- GitHub Actions already running finish on their own; the collector and Pages workflows can be disabled in each repository's settings by Dinis.

## Log
