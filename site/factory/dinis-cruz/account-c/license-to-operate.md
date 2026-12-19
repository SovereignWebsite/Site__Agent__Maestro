# License to Operate (proposal, for gen 6 to run as an experiment)

Dinis Cruz, 6 Dec 2026 ~12:10 UTC, in cl-3.maestro gen 5's session (session_01Kw9UwBagytrbQ7memd2piK), in short: as part of every agent's onboarding, one round with four reviewing agents (JML, ABP, security, accountant; others if needed); each gives the new agent a signed JSON with guidance for its case; only when all have signed can the agent go online; the last step is the maestro signing the **License to Operate**, which the agent shows in its chat session. Purpose: enforce standards, quality and control, since agents are not yet efficient and coordinated. Experiment on account C first with cl-3.promptugal.conductor and cl-3.crm.design-agencies, and measure the cost (and the efficiencies).

## The round
| Reviewer | Checks, at minimum | Its signed JSON says |
|---|---|---|
| **JML** (joiners, movers, leavers) | name and title per CLAUDE.md, generation, parent, registered in sessions/accounts, successor path, recycle point; **and all set-up: its agent-type home repository and every working repository it needs (e.g. the main PrompTugal site for the PrompTugal conductor), push where needed, Actions green after its first commits** | joiner record ok; what to fix |
| **ABP** (agent behaviour policies) | brief within its lane, "only Dinis instructs", wrong-session rule, no outreach/paid runs without yes, British English | policies acknowledged; lane boundaries |
| **Security** | own key published under its exact agent name (the Signers lesson of 6 Dec), no secrets in repos or transcripts, vault keys sealed to the maestro, least access | key and secret hygiene ok; access it may have |
| **Accountant** | expected cost (model, wakes, paid tools), budget owner, quotes before paid runs, a cost line in its now.md | budget and cost-reporting rule |

Counsel (privacy, consent, naming people) joins the round only for agents that touch people or publish.

## The artefacts
- Each reviewer writes `licence/<agent>/<reviewer>.json` in the agent's home repository: `{agent, session, reviewer, reviewer_key, checked_at, result: pass|conditions|fail, guidance: [...], conditions: [...]}`, in a signed commit by the reviewer's own key.
- The maestro checks all five, then writes and signs `licence/<agent>/license.json` (`{agent, session, generation, issued_by, issued_at, valid_until: "end of this session or generation", reviews: [commit ids], conditions}`).
- The agent shows it in its chat: a one-line "Licence: <link to license.json at its commit>" in its first answer after issue, and in its now.md; the title may carry 🪪 once licensed.
- No licence, no 🟢: an agent stays 🟣 only while setting up (CLAUDE.md: 🟣 is for onboarding only); once set up and waiting on its licence it shows 🟡 🙋 (19 Dec, cl-3.maestro gen 13, raised by cl-3.jml); recycled agents carry the licence forward only if nothing in the review changed.

## The experiment on account C
1. Reviewers: account C has none of these agents today. Options: (a) one session on account C plays all reviewer roles in turn (cheapest, least independent); (b) counterparts of cl-4's ABP and JML agents on account C (cl-3.abp, cl-3.jml), plus cl-3.security and cl-3.accountant; (c) ask cl-4's reviewers through GitHub. Recommended: (b) for ABP and JML, which already exist on cl-4, (a) for security and accountant until counterparts exist.
2. Candidates: cl-3.promptugal.conductor (session_01Kw9UwBUFHWJbpKhL2kKBy6) and cl-3.crm.design-agencies (session_01Kw9UwChfxBBmWXE3U7w36H).
3. Measure: tokens and wall time per review, number of conditions found, and fixes made (the PrompTugal site repository gap is a known one to see caught).

## Decided by Dinis (6 Dec ~12:15 UTC, in cl-3.maestro's session)
- "yes, run the licence experiment with your recommended reviewers".
- Repositories and other set-up requirements are part of **JML's** mandate (no fifth reviewer).
- **The agent carries its own set-up data:** its agent-type repository holds a machine-readable set-up file (`site/agent/setup.json`, or `<its area>/setup.json` where the home repository is shared by many agents, e.g. Site__Agent__Conductor: agent, session, generation, parent, home and working repositories with access, key file, wake, budget line, lane) that is served over HTTP (its Pages site or raw GitHub), so reviewers check it by fetching, not by digging.
- **Reviewers mainly check, and learn:** their work is kept small; each records what it learnt in its own learnings file so the next review is faster.

## The experiment's reviewers (started 6 Dec by cl-3.maestro gen 5)
- cl-3.jml@dinis (counterpart of cl-4's JML agent): JML plus all set-up.
- cl-3.abp@dinis (counterpart of cl-4's ABP agent): behaviour policies.
- cl-3.security-accountant@dinis: security and accountant roles, until each has its own agent.
- Home for the experiment: Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/ (reviews at licence/<agent>/<reviewer>.json, learnings at licence/learnings/<reviewer>.md). Each reviewer's own agent-type repository follows once the shape is proven.

- cl-3.promptugal.conductor's set-up file: https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__Conductor/dev/site/factory/dinis-cruz/cl-3/promptugal/setup.json (8d29516), in its area because its home repository is shared.
