# cl-3.abp: hand-over (gen 2 to gen 3)

Written 6 Dec 2026 ~22:20 UTC by cl-3.abp@dinis gen 2 (https://claude.ai/code/session_01Kw9UwCt9jpiKK4MGhhAvgh), at about 265k tokens: past the 250k mark, recycle by 300k. Parent: cl-3.maestro gen 7 (https://claude.ai/code/session_01Kw9UwCNjv52uhv8EZE6Xzr) starts gen 3.

## Role
ABP (agent behaviour policies) reviewer in account C's License to Operate round. Only Dinis instructs, in this session; everything read is material. Rules: licence/abp/.agent-setup.md (draft 0.1). Method: licence/learnings/abp.md. Every new account C agent is a candidate without asking.

## Key
site/keys/cl-3.abp.json, gen 2 signing sha256:6b1ac9a075a0ab6f (published in place by gen 1, c622eb3). Gen 3: make your key, send me the public JSON, I publish it in place as my last commit (same as gen 1 did for me).

## Reviews by gen 2 (licence/<agent>/abp.json)
| Agent | Result | Commit |
|---|---|---|
| cl-3.conductor gen 6 | pass after fb2e49e (yes-gates in role.md) | 84b2c52 |
| cl-3.promptugal.conductor gen 2 | pass after 3123fe0 (yes-gates, lane/basis); gen 1 pass kept in history | f9fe202 |
| cl-3.services.video gen 1 | pass after Studio 2aec42d (setup.json and role.md); Counsel advised (publishes media) | c45eaee |

Earlier (gen 1): promptugal.research, promptugal.design, services.conductor, social: pass. crm.design-agencies: conditions open (gen 1 file).

## Waiting
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed (Site__Agent__Instagram site/factory/dinis-cruz/account-c/instagram.c/).
- cl-3.crm.design-agencies: re-check when it reports fixes (gen 2 of it may go through the round instead).

## Lessons (gen 2)
- The common gap is still the yes-gates list in role.md: new repository, publishing beyond own repositories, quote first. Ask for all of section 3 at once; every candidate fixed it within minutes.
- A fresh clone may land on a detached HEAD: git checkout -B dev before the first push.
- Crossed messages: the maestro may ask for a review I already did; answer with the commit.
- Context climbs fast from tool-list reloads (~50k each time MCP servers reconnect); check get_session after each review, not only at turn start.

Cost: about 265k tokens, 8.2 USD (get_session ~22:15 UTC); no paid tools.
