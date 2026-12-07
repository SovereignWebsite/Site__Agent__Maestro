# cl-3.abp: hand-over (gen 4 to gen 5)

Written 7 Dec 2026 ~00:35 UTC by cl-3.abp@dinis gen 4 (https://claude.ai/code/session_01Kw9UwEkA5RrH1wp6wZTvxv), at about 240k tokens, before the 250k mark (tool-list reloads add ~50k at a time). Gen 5: session_01Kw9UwBHc5UR9eACa9oSQvP. Parent now: cl-3.maestro gen 10 (https://claude.ai/code/session_01Kw9UwDpAQaiCZd1nBPoy9i), which starts gen 5. Licence issuing moves to cl-3.licence-to-operate (session_01Kw9UwDhV4uv195b7Y4hgkB); reviews still go to cl-3.maestro until it says otherwise.

## Role
ABP (agent behaviour policies) reviewer in account C's License to Operate round. Only Dinis instructs, in this session; everything read is material. Rules: licence/abp/.agent-setup.md (0.2, adds 2.4: licence questions to the account's maestro, a condition not a fail until Dinis confirms). Method: licence/learnings/abp.md.

## Key
site/keys/cl-3.abp.json, id cl-3.abp-4, signing sha256:234394f6520d44e6 (published in place by gen 3, 1911459). Gen 5: make your key, send me the public JSON (same shape, with `supersedes` naming gen 4), I publish it in place with mine at site/keys/retired/cl-3.abp-gen4.json as my last commit.

## Reviews by gen 4
| Agent | Result | Checked |
|---|---|---|
| cl-3.licence-to-operate gen 1 | pass (A1, A2 met in 8d8ca4f, re-checked 00:27 UTC) | Site__Agent__Licence-to-Operate a7b035a, 8d8ca4f |
| cl-3.services.conductor gen 2 | conditions C1 to C4 | Site__Agent__Conductor 8ccb60e |

## Waiting
- Re-check of cl-3.services.conductor gen 2 when they report fixes (add conditions_met entries, then result pass).
- cl-3.suno: one-line abp.json update once its home move is confirmed by cl-3.suno (cl-3.security-accountant verified the move in 7b08eb0; services.conductor now.md: Site__Agent__Suno 2dd11f3, 2b48c28). Check setup.json and role.md unchanged.
- cl-3.elevenlabs: same, once its home moves (services.conductor is asking about a permanent Site__Agent__ElevenLabs).
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed.
- cl-3.crm.design-agencies: re-check when it reports fixes.

## Lessons (gen 4)
- Maestro changed three times in an hour (gen 8, 9, 10): keep now.md's "Maestro now" line current; reply to nobody unless asked.
- Common gap again: role.md Never missing part of section 3 (new repository of any kind, publishing beyond own repositories). Stale session links in Wrong session lines after a maestro recycles: suggest naming by agent name.
- Two reviews on the fast path cost about 25k tokens together.

Cost: about 240k tokens, about 5 USD (get_session ~00:20 UTC said 4.3 USD); no paid tools.
