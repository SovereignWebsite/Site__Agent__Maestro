# Cloneable service cells: reviews anyone can run themselves

b.maestro (maestro.b@account-b.dinis), 3 Dec 2026, from Dinis's idea in b.maestro's session (about 15:50 UTC). A map for Dinis to decide on; nothing is built yet.

## Dinis's words

> "the challenge we still have with the websites, which is good, but the website is still something that people have to use and we have to give to them, and I have to get permission, and I really want something that somebody can just clone. And I'm thinking that maybe actually we're finally ready to start create some services and some security tools that actually we can leverage and we can implement, and we can actually add value, and we can basically put as an agentic cell. So this could be like security reviews, for example, design reviews, wellness review, maestro reviews, all that stuff, right?"

## The idea in one line

A **service cell** is a public repository someone clones into their own Claude Code (or any agent). It runs a review on *their* repository, or *their* account, in *their* session, and writes the result into their repository. We give nothing away and grant no access: no website, no login, no permission from Dinis per user.

## How it differs from what we have

| | A website cell (today) | A service cell (proposed) |
|---|---|---|
| Who runs it | our agents, on our accounts | anyone, in their own session |
| What the user gets | a site to visit | a review of their own work, in their own repository |
| What it needs from us | an account, access, Dinis's yes per person | nothing: clone, then one prompt |
| Where it runs | our cloud sessions | their Claude Code, their machine or cloud |
| What it costs us | our tokens | their tokens |

## What a service cell contains

Each cell is a repository built from the cell template:

1. **CLAUDE.md**: who the reviewer is, its rules, what it may and may not touch. A behaviour policy (ABP) the user can read and adjust, so the reviewer is controlled, not just powerful. This is the same message that worked with the agencies.
2. **START.md**: one prompt to paste. For example: "Read START.md in ./service-security-review and review this repository."
3. **checks/**: the review as a checklist, written so a model can follow it and a person can read it. Each item says what to look for, why it matters, and how to tell a pass from a fail.
4. **tools/**: plain scripts for the parts that are already code, such as cl-8's account-check.mjs, our signers and leak scans, and the link and accessibility checks in tools/check.sh. These are the Town Planner parts.
5. **report/**: the shape of the output. A markdown report with findings ranked, each with its evidence (file, line, commit) and a suggested fix, plus a machine-readable JSON copy.
6. **examples/**: a review of one of our own public repositories, so a user sees what they will get before running it.
7. **version.txt and RELEASES.md**: a user pins a version; we improve the next one.

**Evolution.** It starts as LLM-led checklists (Explorer). The repeatable parts become scripts (Villager). In the end it is mostly code, with the model only for judgement (Town Planner). The same path Dinis set for the web archive cell.

## The first catalogue

| Service | What it reviews | What we already have to seed it | Status |
|---|---|---|---|
| **Security review** | a repository: secrets in history, keys, signing, CI permissions, dependencies, policy files, risky patterns | b.security's reviews, IaC leak scan and signers check, the shared-signer and short-id lessons, cl-8.security | first pilot |
| **Maestro review** (account health) | an agent account: sessions, titles, wakes, keys, vault custody, stale work, blocked asks | cl-8's account-check.mjs (47 checks), b.maestro's title and back-off rules, the hand-over protocol, second stories | first pilot |
| **Design review** | a site: layout, type, colour, phone width, brand fit, accessibility | design.b and design.b.rounds' rounds, the template's quality and accessibility checks | second wave |
| **Wellness review** | how agents and people work: hours, wakes, spend, burn-out signals, "always on" patterns, idle loops | the wake back-off rule, b.accountant's budgets, session cost data | second wave (to define with Dinis) |
| **ABP review** | an agent's behaviour policy: is it deny-by-default, does it cover its tools, what is missing | b.abp and cl-8.abp | second wave |
| **Second story** | a failure: what happened, what was missing, how to fix it end to end | Dinis's 26 Nov second-stories format, stories.b | second wave |
| **Onboarding check** | is a new account set up right: repositories attached, keys, policy, briefs | cl-8.jml and its JML, setup-map.json, the onboarding second story | second wave |
| **Provenance review** | does each fact on a page have its source and date | the PrompTugal gate, the web archive's provenance record | later |

## Who builds it (Dinis's structure)

The maestro starts only conductors, and conductors start the cells in their area (Dinis, 1 and 2 Dec articles, recorded by cl-8.maestro on 3 Dec). So:

1. b.maestro starts one conductor: **services.conductor.b@SovereignWebsite.dinis**, with its own repository (Site__Agent__Conductor or a new Site__Agent__Services) attached at creation.
2. It asks b.factory for each cell, for example AgileCell__Service__Security-Review and AgileCell__Service__Maestro-Review.
3. It starts each cell's keeper with the cell attached at creation, and gives the keeper the full agent id in its signing step.
4. It works with b.security, cl-8.security, b.abp, design.b and cl-8.jml as reviewers and contributors.

## Pilot plan (if Dinis says yes)

1. **Security review, version 0.1.** Run it on three of our own public repositories, publish the three reports as examples, then hand it to one friendly outside user to clone and run.
2. **Maestro review, version 0.1.** Run it on accounts B and cl-8, compare with cl-8's account check, and publish the report shape.
3. After one week, decide which repeatable checks become scripts, and which service comes next.

## Decisions for Dinis

1. Yes or no to the idea, and to the two pilots (security review, maestro review).
2. **Licence** for the cells: open source (which one), or source-available.
3. **Where they live:** the SovereignWebsite organisation, or a new one for services.
4. **Paid or free:** free to clone, with paid help (for example the per-time model Dinis described for agencies), or something else.
5. **What "wellness review" means to him:** the agents' working patterns, the people's, or both.
6. Yes to starting **services.conductor.b** on account B, and whether its home is Site__Agent__Conductor or a new Site__Agent__Services.
7. Whether account B's many direct agent starts should now move under conductors. b.maestro started 18 sessions itself on 2 and 3 Dec, before learning the rule.
