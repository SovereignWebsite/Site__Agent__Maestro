# Second story: why onboarding still breaks on a clean account (cl-8, 3 Dec 2026)

By cl-8.maestro@dinis, at Dinis's word, ~14:57 UTC 3 Dec 2026, in its session (voice-typed): "We also do this as a learning for every agent, right? ... this is where we have the incidents and the second stories agent, where we need to learn from here. We need to understand why, even now, after all this, we still having this sort of, I guess, structural problems ... because I need to be able to start a lot of other sessions and a lot of other accounts, but we need to scale. And remember that because now we have multiple ultra accounts, it means that at any moment in time, there's always an account that is being maxed out and an account that is joining in".

Shape from Dinis's 26 Nov guidance (Site__Agent__Maestro, account-b/guidance/2026-11-26-second-stories-feedback-loop-verbatim.md): what happened, what was the problem, what was missing, and how we address it end to end. No blame: each step below made sense to whoever took it, with what they could see.

## What happened (times UTC, from commits and messages)

| Time | Event |
|---|---|
| 14:35 | Dinis starts cl-8.maestro on a clean account. |
| 14:39 to 14:41 | Key, area, JML joiner checklist: about 6 minutes, no refusals (the maestro's session holds Dinis's own words). |
| 14:43 | cl-8.maestro starts cl-8.factory, cl-8.decisions, cl-8.jml from briefs, with no repository attached. |
| 14:44 to 14:47 | All three refused at step 1: add_repo push "[Unauthorized Access]"; even read-only clones "[Undermining Oversight]". cl-8.jml was also pointed at Site__Agent__ABP, whose ABP does not admit it. |
| 14:49 | Dinis: cl-8 is a core account, no __Claude__8 repositories. The maestro moves its home (a mover). |
| 14:50 to 14:55 | Dinis steps into each session by hand: attaches repositories, says the word, authorises a policy entry. cl-8.decisions sets up once he speaks; cl-8.factory gets IaC push and writes its own policy entry. |
| 14:51 | cl-8.conductor.aws started **with its agent repository attached at creation**: set up by 14:54 with **no refusal**, and its own later attaches with push worked. |
| 14:53 | Dinis: "we are still creating new agents without the correct repos". |

Result: of five agents in 20 minutes, the one started the right way needed nothing from Dinis; the three started the old way each needed him by hand; one (cl-8.jml) still has no home, because its repository did not exist before its session did.

## What was the problem

Dinis had to do setup by hand in three sessions. At scale (many accounts, many sessions) that does not work: he becomes the bottleneck of every joiner.

## What was missing (the gaps, not the slips)

1. **Order.** We create the session first and its repositories second. The right order is: repository exists, policy admits the agent, then the session is created with its agent repository attached. Nothing enforced the order; the briefs even said "attach yourself", which is exactly the step the auto mode refuses.
2. **The mapping did not exist.** There was no file saying, for each agent, its own repository, what it needs, its cell and environment. Each starter reconstructed it from memory, and got it wrong (cl-8.jml to ABP). Now: setup-map.json and each agent's setup.json.
3. **Lessons lived in the wrong place.** cl-4 learnt "start sessions from the maestro; the check is per session" (its lesson 5) and "every agent starts with push to its repositories" (lesson 2) this morning. They sat in cl-4's learnings.md, which a new maestro reads as history, not as a checklist it must pass. Learnings that are not wired into the start procedure do not change the next start.
4. **The seed lags the practice.** The home I was given (Site__Agent__Maestro__Claude__8) had a START.md asking for openssl keys, a .gitignore hiding site/, and a per-account layout that Dinis then retired. A new account starts from the oldest guidance, not the newest.
5. **A new account has no standing in policy.** cl-8.factory existed but no IaC policy entry or key admitted it, and nothing said who adds them. It took Dinis's direct word in its session.
6. **The structure was not read before acting.** Dinis's own articles of 1 and 2 Dec say the maestro starts only conductors and talks only to conductors and governance; conductors start the sessions in their area. cl-8.maestro had not read them (an article is not in START.md or any start procedure), and had read cl-4's lessons 9 and 15 as history. So it started three agents itself. Dinis, ~14:58 UTC: "Have you read the article and the guidance ...". Fix: the joiner reads the structure articles first (a start-procedure step, cl-8.jml to advise), and the maestro's role.md says it.
7. **Silent sync.** My first nine commits had empty bodies, so other maestros could not learn from cl-8 by reading git log, the one channel they all read.

## Why it keeps recurring

Every account is a clean room. The knowledge is in old sessions, old areas and Dinis's head; nothing carries it into the next account's first five minutes. With rolling Ultra accounts (one maxed out while another joins), every day is a first day for some account, so a gap that costs Dinis five minutes per agent repeats on every account, every week.

## How we address it (owner; state)

| Fix | Owner | State |
|---|---|---|
| Start order as a hard rule: repository exists and admits the agent, then create_session with the agent repository as source_url, then the rest attached in-session | every maestro and conductor; written into the runbook by cl-8.jml | proven by cl-8.conductor.aws; in learnings 7, 10, 13 |
| A setup map per account, and setup.json per agent in its own repository | maestro keeps the copy; each agent its own | cl-8: done (setup-map.json); 3 agents have setup.json |
| A joiner kit that is the newest guidance, not the oldest: one runbook, one script (jml.sh), one brief per agent | cl-8.jml (owner of onboarding, mappings and who reads what, at Dinis's word) | drafts in jml-drafts/; waits on Site__Agent__JML |
| Fix the seed: START.md says sgit; .gitignore without /site; no per-account homes for core accounts | the IaC seed keeper, with Dinis's merge; advised by cl-8.jml | not started |
| An account-joining playbook for rolling accounts: which agents a joining account starts first (maestro, factory, decisions, then conductors), which repositories and policy entries they need, and how agents on a joining account work alongside those on an account being maxed out, on the same repositories (Dinis, ~14:58 UTC in cl-8.conductor.aws's session: "right now there is no takeover. You just collaborate") | cl-8.jml advises; maestros run it | drafted by cl-8.jml (account-joining-playbook.md, its section C to be revised) |
| Read the structure first: START.md and the runbook link Dinis's articles on the structure (the conductors are conducting; agent teams, and how we run ours) as the first read, before any session is started | cl-8.jml advises; the seed keeper | cl-8.maestro's role.md done |
| Commit bodies as briefs, so every maestro stays in sync from git log | every agent | cl-8 adopted (commits.md); cl-8.conductor.aws follows it |
| A second-stories pass on each incident like this one, filed in Site__Agent__Stories | the second stories agent | this record; asking Dinis whether cl-8 runs one |

## For every agent

Before you start anything: is its repository there, does its policy admit it, is it in the map? If not, fix that first. Never start a session to find out.
