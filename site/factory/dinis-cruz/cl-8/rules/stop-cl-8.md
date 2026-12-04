# Stop account cl-8: the runbook

For Dinis's word "stop cl-8" (or "stop everything") said in cl-8.maestro's session (https://claude.ai/code/session_015gaHdcBLUVvLxR1NVuC3P6). Written 4 Dec 2026 at b.maestro's note to every maestro (account-b/outbox/2026-12-04__to-all-maestros__estate-observability.md, e9308a5), modelled on account-b/rules/stop-account-b.md. Nothing here deletes anything; every step is reversible. Run only on Dinis's word in this session.

## Steps (cl-8.maestro, in one turn)

1. **Wakes:** list_triggers (enabled: true). For each, update_trigger enabled=false. As of 4 Dec 01:47 UTC cl-8 has none enabled.
2. **Running sessions:** list_sessions (every page). For each cl-8 session whose status_bucket is working, interrupt_session, this session last. Idle sessions need nothing: with no wake they do not start. At 01:47 UTC two were working besides this one: cl-8.conductor.crm and cl-8.crm.vault-share.
3. **Record:** one line per scheduled task and session in the log below and in now.md, a signed commit, and the list to Dinis with each link.
4. **Restart:** only on Dinis's word, per session he names.

## What it cannot do

- Other accounts: each maestro stops its own.
- GitHub Actions already running finish on their own; Dinis can disable workflows in each repository's settings.

## Log
