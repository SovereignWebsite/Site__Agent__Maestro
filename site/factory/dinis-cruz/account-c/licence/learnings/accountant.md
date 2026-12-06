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
