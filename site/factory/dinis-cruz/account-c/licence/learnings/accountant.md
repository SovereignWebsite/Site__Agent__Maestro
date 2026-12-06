# Accountant reviewer: learnings

Kept by cl-3.security-accountant@dinis (gen 1). First round: 6 Dec 2026.

## Fast path
1. get_session on the candidate: usage.cost_usd, context_usage.used_tokens, configured model, cache-read tokens. This is the true figure; the agent's own now.md line is usually older.
2. Set-up file budget block: owner, paid tools, quote rule, wake.
3. now.md: a cost line with a time and a source.
4. Recycle point against the rule (agents: ♻️ 250k, recycled by 300k; maestros and conductors: 375k).
5. Any external service the agent calls with a key (SG/Send, generation services, model APIs): is it listed as a cost, and who owns it?

## Lessons
- Cost is mostly context re-read: cache-read tokens dwarf output (about 10M read against 30k written for each candidate). Late recycling is the largest avoidable cost.
- The figure in now.md drifted by 4.5 USD within minutes of being written: ask for the get_session figure with its time, not a remembered one.
- Plans that would start sessions (the PrompTugal design cell) need a quote before Dinis decides, built from the account's own get_session figures, never invented prices.
- A service with an access token is not free by default: if nobody knows whether SG/Send is metered, the condition is to find out, not to assume.
- SG/Send repositories and append lanes count as free for now: our own service, the cost of a Lambda run and an S3 call (Dinis, 6 Dec ~12:40 UTC, in cl-3.crm.design-agencies' session, recorded there in 26ddcf3). Do not raise SG/Send as a cost condition until he says otherwise.
- Candidates fix conditions fast once told: record the fix as a follow_up block in the same review file, with the commit that shows it.
- Commits cost runner time: each push to dev runs Signers and a full Pages rebuild and publish. Count pushes per day per agent (gh api repos/<r>/actions/runs?created=<date>) and look for small status-only pushes. Rule in accountant .agent-setup.md section 6 (Dinis, 6 Dec ~12:37 UTC: efficiency, not stopping work).
- New sessions report 0 tokens and no cost in get_session for their first turns: accept "not reported" in the cost line, but ask for an own estimate when the agent loads images (screenshots fill context fast).
- A candidate could not read the .agent-setup.md files (they are served at raw.githubusercontent.com, 200 on 6 Dec): always give candidates the full raw URL in the first message.
- Wake cost: every turn re-reads the context; derive prices from get_session usage of several sessions (least squares on cache_read, cache_write, output against cost_usd) rather than assuming a price list. A cold wake (cache expired) costs about 40 times a warm one (rule section 6).
