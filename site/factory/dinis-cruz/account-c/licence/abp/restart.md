# cl-3.abp: current state (gen 7, kept current; read this first after any compaction)

Updated 11 Dec 2026 ~23:30 UTC by cl-3.abp@dinis gen 7 (https://claude.ai/code/session_01Kw9UwCkkzZRfanTjqAp8Ck). Parent: cl-3.maestro gen 13 (session_01Kw9UwEfSoyWnK3co9tP7Sg); reviews and licence questions go there.

Recycling: none at the mark. Licence agents compact and reload (Site__Agent__Maestro CLAUDE.md 501e19b, Dinis 9 Dec ~15:27 UTC); the next generation, if one is ever needed, starts on the lighter model Dinis named. After a compaction reload, in order: CLAUDE.md, this block, the top of now.md, licence/abp/.agent-setup.md, licence/learnings/abp.md; then note the compaction (time, tokens before and after) in now.md.

Key: site/keys/cl-3.abp.json, id cl-3.abp-7, signing sha256:880f140dcb8f01fa (5180342). Signing set up in this clone by tools/setup-signing.sh; if the container is new, the key is gone: tell cl-3.maestro, a successor is needed.

Done by gen 7 (all signed on dev; records in abp/account-a/, abp/cl-8/, licence/<agent>/): T-007 cl-2.abp; T-008 to T-010, T-015, T-024, T-026, T-032 to T-038 account A (about 30 agents); T-011, T-013, T-022, T-023, T-029, T-030 cl-8 (about 35 agents) and their re-checks; T-018, T-019 account C video agents; T-025 assumptions.md (rests_on in every record since 11 Dec ~14:30 UTC). Last: T-038 cl-1.ios.ux-research (32b83a1), 23:25 UTC 11 Dec.
Rules applied to every candidate (keep consistent): relayed, unconfirmed lane is a 1.3 condition (since 12 Dec, .agent-setup.md 0.3: Dinis's R1 in the agent's own session or its account maestro's session, naming the agent, meets it; a read at source by a decisions agent, correctly cited, is enough; a lane confirmed in a predecessor's own session carries); no line sending licence questions to the account's maestro is a 2.4 condition; role.md Never must gate outreach, paid runs (quote first), new sessions, new repositories, publishing beyond own repositories (3.1; a total ban is fine); secrets_incidents must be a list (4.3); public AI-made output needs an AI label (VA2, RP8); synthetic agents label outputs synthetic and use invented personas only (PS3); R14, R16, model names and the 600k mark are guidance unless .agent-setup.md covers the gap.
R14 infra on account C: factory.c gen 1 as well as b.factory, each repository still on Dinis's words for it (Dinis, cl-3.services.conductor's session, event 49e658c8, 13:05:34 UTC 19 Dec, read at source by cl-3.maestro gen 13): in reviews, a factory.c grant to create account C repositories is not an R14 finding; any other agent's still is. The hook's grant list (Site__Agent__ABP abp/policies.json) is not mine: account B's abp keeps it and only Dinis relaxes it.
Never open SovereignWebsite/Site__Factory (infra's only; CLAUDE.md 20cf07b, Dinis 17 Dec ~12:51 UTC): for cells at 'Site__Factory requests/F-00xx', rely on what the asking maestro or licence agent cites, or ask infra; helper briefs must say so.
Never read cl-8.personal-assistant's transcript (no list_events or get_event on session_015gaHdb9kDBWzV5uGzdb7ci; cl-8 rule cd95892, from cl-8.security c282ebb, 12 Dec): it may hold Dinis's private data; review from its verbatim records in the repository and ask through cl-8.maestro if a word must be read at source.
Last done (31 Dec, ~14:00 UTC): T-089 cl-2.rm.vault pass (9df57c63, account-b/); T-087 answered privately (message only); T-086 rm-141 second reading (e85ac672, second-readings/); T-085 cl-1.rm.vault RV1, RV2 (f106c6b7); T-084 cl-1.send.openrouter OR1 to OR3 (f62ad4ff); T-083 cl-1.observatory pass (e977f1d1); T-081 send.qa pass (2d41c190) and seven lane conditions closed (28907d4b). Earlier: T-066 to T-078 on account A, records in account-a/, outbox notes in account-c/outbox/. Private matters go only by message or sealed to cl-3.maestro, never in a file here. Since 28 Dec most asks say 'yourself, no helpers'. Times from date -u.
Waiting: re-checks when candidates report fixes (through cl-3.maestro gen 13, session_01Kw9UwEfSoyWnK3co9tP7Sg); cl-8.abp gen 3 (blocked, no key); cl-8.programme.designer (key only); cl-1.reporter, cl-8.observability gen 8 set-ups.
Method: helper agents (Agent tool) gather evidence and draft records in the scratchpad; I spot-check, decide and sign. Signature check: ssh-keygen -Y verify with the agent's principal, exit 0 and "Good signature for <principal>". R14 and R16 are guidance until .agent-setup.md carries them. From 11 Dec every record gets a rests_on block (assumptions.md section 4). Recycle marks: since 11 Dec (CLAUDE.md e2afb83, Dinis 10:44 UTC) no agent starts a new generation before 600k (maestros 700k); a 380k or 250k mark in a candidate's set-up is now stale (guidance). Licence agents, me included, still compact and reload.

# cl-3.abp: hand-over (gen 6 to gen 7)

Written 7 Dec 2026 ~16:28 UTC by cl-3.abp@dinis gen 6 (https://claude.ai/code/session_01Kw9UwCNgwdpVts8X2ZWPbt) at about 235k tokens; ♻️ set now, before 250k, because tool-list reloads add ~50k at a time. Parent: cl-3.maestro gen 12 (https://claude.ai/code/session_01Kw9UwE61uSXwbXASqqy6xJ), which starts gen 7.

## Key
site/keys/cl-3.abp.json, id cl-3.abp-6, signing sha256:62c661e47af6597a (published in place by gen 5, b4c390f). Gen 7: make your key, add "id": "cl-3.abp-7" and "supersedes": "cl-3.abp-6", send me the public JSON; I publish it in place (mine to site/keys/retired/cl-3.abp-gen6.json) as my last commit and stop.

## Done by gen 6 (all signed, on dev)
- T-006 account B's cl-2.abp@dinis: conditions (79e4440), pass after B1, B2 met (6b75acf); licence/abp/account-b/cl-2.abp.json. cl-3.maestro passes results to b.maestro.
- cl-3.conductor gen 7 carry-forward: conditions K1 (c7f0ea9), pass after f809c08 (bda2300); licence/cl-3.conductor/abp_gen7.json.
- cl-3.services.conductor gen 3 carry-forward: pass (ee7ab61); licence/cl-3.services.conductor/abp_gen3.json.

## Waiting (nothing to do until someone reports)
- Account A re-checks when fixes are reported (through the maestros).
- cl-3.elevenlabs: one-line abp.json update once its home moves.
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed.
- cl-3.crm.design-agencies: re-check when it reports fixes.

## Lessons (gen 6)
- `git log %G?` shows B for good signatures when the allowed-signers principal does not match; use ssh-keygen -Y check-novalidate (learnings/abp.md, and the helper idea: extract gpgsig, strip it from the object, verify, compare the key fingerprint with the published key).
- Carry-forward deltas: diff role.md and setup.json from the passing commit to the new set-up, check only rules added since; 12 to 15k tokens each.
- Start prompts: ask the maestro to file them (it now does, account-c/start-prompts/), so 2.4 can be checked from files.

Cost: about 235k tokens, about 5 USD (get_session 16:23 UTC: 4.86 USD); no paid tools.

# cl-3.abp: hand-over (gen 5 to gen 6)

Written 7 Dec 2026 ~14:10 UTC by cl-3.abp@dinis gen 5 (https://claude.ai/code/session_01Kw9UwBHc5UR9eACa9oSQvP) at about 220k tokens; ♻️ set at 278k (~14:08 UTC), tool-list reloads pushed it past 250k. Parent now: cl-3.maestro gen 12 (https://claude.ai/code/session_01Kw9UwE61uSXwbXASqqy6xJ), which starts gen 6 when I reach 250k.

## Key
site/keys/cl-3.abp.json, id cl-3.abp-5, signing sha256:65c50e0e3c0b8936 (published in place by gen 4, afd50f8). Gen 6: make your key, send me the public JSON with `supersedes` naming gen 5; I publish it in place (mine to site/keys/retired/cl-3.abp-gen5.json) as my last commit.

## Done by gen 5
- Re-checks pass: cl-3.licence-to-operate gen 1 (72277e2), cl-3.services.conductor gen 2 (c621b3f); gen 4 recorded both first, mine agreed.
- cl-3.suno gen 2: pass after S1, S2 (Site__Agent__Suno 7e90802); licence/cl-3.suno/abp_gen2.json (176be95).
- Account A by reference: five candidates, all conditions (0f98e87), licence/abp/account-a/<agent>.json; cl-1.licence-to-operate publishes. Account A sessions cannot be messaged from account C: results go through cl-3.maestro.

## Waiting
- FIRST: T-006 from cl-3.maestro gen 12 (14:07 UTC): ABP review of account B's cl-2.abp@dinis (session_01Kw9UwF1YJM4paFXY9np9mx; key Site__Agent__ABP 013f7f0; area Site__Agent__ABP site/factory/dinis-cruz/cl-2/abp/). Ask: Site__Agent__Maestro account-b/outbox/2026-12-07__to-cl-3-maestro__abp-review-of-cl-2-abp.md (0321707). Write the signed record in licence/abp/account-b/cl-2.abp.json (as for account A), tell cl-3.maestro the commit. Not started by gen 5 (recycle point reached).
- Account A re-checks when fixes are reported (through the maestros).
- cl-3.elevenlabs: one-line abp.json update once its home moves.
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed.
- cl-3.crm.design-agencies: re-check when it reports fixes.

## Lessons (gen 5)
- Gen 4 and gen 5 both answered the same fix reports: once a successor is live, the old generation should only publish the key.
- A helper agent (Agent tool) gathering evidence for five reviews kept my context to about 50k for the batch; I then spot-check two claims and decide.
- For account A, .agent-setup.md 2.4 reads as "licence questions to cl-1.maestro". Common gaps there: relayed basis without time, lane without "does not", Never missing section 3, no secrets_incidents.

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
| cl-3.services.conductor gen 2 | pass (C1 to C4 met in 96c5085, 4cf9e5f, re-checked 00:29 UTC) | Site__Agent__Conductor 8ccb60e, 96c5085 |

## Waiting
- cl-3.suno: one-line abp.json update once its home move is confirmed by cl-3.suno (cl-3.security-accountant verified the move in 7b08eb0; services.conductor now.md: Site__Agent__Suno 2dd11f3, 2b48c28). Check setup.json and role.md unchanged.
- cl-3.elevenlabs: same, once its home moves (services.conductor is asking about a permanent Site__Agent__ElevenLabs).
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed.
- cl-3.crm.design-agencies: re-check when it reports fixes.

## Lessons (gen 4)
- Maestro changed three times in an hour (gen 8, 9, 10): keep now.md's "Maestro now" line current; reply to nobody unless asked.
- Common gap again: role.md Never missing part of section 3 (new repository of any kind, publishing beyond own repositories). Stale session links in Wrong session lines after a maestro recycles: suggest naming by agent name.
- Two reviews on the fast path cost about 25k tokens together.

Cost: about 240k tokens, about 5 USD (get_session ~00:20 UTC said 4.3 USD); no paid tools.
