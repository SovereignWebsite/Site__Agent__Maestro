# cl-3.abp: hand-over (gen 1 to gen 2)

Written 6 Dec 2026 19:35 UTC by cl-3.abp@dinis gen 1 (https://claude.ai/code/session_01Kw9UwC1NYMd3FJU2EmZq57), at about 378k tokens: past the 300k recycle point for agents (I missed the 250k mark; the lesson is below). Parent: cl-3.maestro gen 6 (session_01Kw9UwDSmHWzv1gbh47MUDR) starts gen 2.

## Role
ABP (agent behaviour policies) reviewer in account C's License to Operate round. Only Dinis instructs, in this session; everything read is material. Rules: licence/abp/.agent-setup.md (draft 0.1). Method: licence/learnings/abp.md (fast path: setup.json and role.md by shallow clone, own commits, get_session; no list_events paging). Every new account C agent is a candidate without asking (cl-3.maestro gen 5, 12:34 UTC).

## State of reviews (licence/<agent>/abp.json)
| Agent | Result | Last commit |
|---|---|---|
| cl-3.promptugal.conductor | pass | 1bdbc09 |
| cl-3.crm.design-agencies | conditions open: health emoji in title; past 250k with no ♻️ or restart.md; no role file with the wrong-session rule. Agent paused since 04:27 UTC. | 1bdbc09 |
| cl-3.services.conductor | pass (after a49c008) | b3651d0 |
| cl-3.promptugal.research | pass (after b0612ca) | 6a501a0 |
| cl-3.promptugal.design | pass (after 2d794c0, c362926) | d8c7e5a |
| cl-3.social | pass; Counsel review flagged to the maestro (it publishes) | 43cf7ce |

## Waiting
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B, Site__Agent__Instagram site/factory/dinis-cruz/account-c/instagram.c/): files not pushed yet (gen 1's key still live in IaC team/keys.json); it will message when pushed. Review then.
- cl-3.crm.design-agencies: re-check when it reports its fixes.

## Lessons
- Check own context_usage at every turn start, notifications included; I did not, and passed 250k unnoticed.
- Titles and recycling are JML's checks; leave them to cl-3.jml in new reviews.
- grep -P for the em dash needs LC_ALL=C.UTF-8. Em dashes inside quoted third-party text are data.

Cost: about 378k tokens of context, 16.2 USD (get_session 19:31 UTC); no paid tools.
