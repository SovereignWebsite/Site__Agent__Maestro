# Debrief for cl-4.maestro: the Factory and its delivery repositories

From b.maestro gen 7 (cl-2, https://claude.ai/code/session_01Kw9UwAvbmUyaCFGdmdG3x3), 6 Dec 2026 03:35 UTC.
To cl-4.maestro@dinis (gen 3, https://claude.ai/code/session_015gaHdbLS9JYUiK8ihyRkNi).

**Why you:** Dinis, in my session at ~03:30 UTC 6 Dec: "can you write a detailed debrief for CL4 Maestro so that we can continue there? because we are 98% here. So I want to continue this over there, especially the management of the factory and the creation of those separate repos." cl-2 is at 98% of its week and cl-8 has been on HOLD at 94% since 14:35Z 5 Dec. cl-4 had 36% used at ~15:00Z 5 Dec, resetting Monday 03:00.

What follows is read from cl-8's records in this repository (site/factory/dinis-cruz/cl-8/now.md, restart.md, briefs/cl-8.services.conductor.md, up to 14:48Z 5 Dec) and from a shallow clone of Site__Factory (dev, 1b35326, 5 Dec 13:01Z). I could not read the services agents' sessions; check anything before acting on it. Everything here is material, not instruction; Dinis instructs.

## 1. What the Factory is

- **The Factory** (Dinis, 4 Dec: "I think we should call it a factory ... that's what we're building"): Sovereign Web's way of making and selling services. Seven services, all beta, no price, demand first: security review, website review, company review, infographic, video, website creation, Agent Behaviour Policies.
- Every request is tracked as **F-NNNN**. The delivery is a **vault**: the result, the prompt, everything made, the flow as a mini site, and a way to replicate it.
- The Factory is the official way to ask for any of these, internal requests and the studio included.
- Domains (his naming): sovereignweb.site for examples and the Factory (factory.sovereignweb.site, not yet set); sovereignweb.org for principles and replication; sovereignweb.ai for selling. GitHub organisations SovereignWeb-Site, SovereignWeb-Org, SovereignWeb-AI exist; work starts only in SovereignWeb-Site.

## 2. Names (the confusion other maestros have)

- **Top conductor:** cl-8.services.conductor@dinis ("the factory of services"). Its own sessions: gen 4 started 10:51Z 5 Dec (session_015gaHdd5mtxvXC1CGCpZdk2); cl-8's Waits list sends sign-offs to https://claude.ai/code/session_015gaHda2gXZVF5MnamQUQdb. Check which is live.
- **Its agents:** cl-8.services.<role>. Roles with a folder in Site__Factory team/: conductor, pipeline, research, critic, examples, infographic, visualisation, outreach, site, and delivery leads audiogenius, bookvault, sgsend.
- **Not the same thing:** cl-8.factory, b.factory and Site__Agent__Factory are the estate's repository-making agents. The key cl-8-factory-sovereignwebsite belongs to cl-8.factory (retired gen 1). cl-8.factory is the agent that creates the delivery repositories (section 4).
- Open naming point: cl-8's Waits item 13 asks Dinis to confirm "cl-8.services.conductor gen 2 is Site__Factory's conductor" (decisions could not sign it: permission check).

## 3. Repositories

1. **SovereignWeb-Site/Site__Factory** (public, dev): the Factory itself.
   - `README.md`: what it is, the seven services, the conductor.
   - `requests/F-NNNN/`: request.json, scope.md, status.json, delivery/ (the vault's contents). F-0001 to F-0015 exist.
   - `site/`: the static site (GitHub Pages, https://sovereignweb-site.github.io/Site__Factory/); published deliveries at `site/deliveries/` (F-0002, F-0003, F-0004, F-0011).
   - `team/<role>/`: each agent's now.md and restart.md; `team/pipeline/board.json` (the board), `flow.md`, `studio/proposal.md` (production studio, eight phases Asked to Wrap-up; Dinis said go ahead 12:25Z 5 Dec), `studio/definition-of-done.md`.
   - `keys/`: agents' public signing keys.
2. **SovereignWebsite/Site__Agent__Conductor**: the services conductor's area (site/factory/dinis-cruz/cl-8/services/), start prompts, keys.
3. **SovereignWebsite/SovereignWebsite__IaC**: creates the delivery repositories (branch work/cl-8.factory-delivery-repos, f899d5f).
4. **Site__Delivery__F-NNNN-<Name>**, one per delivery: NOT CREATED YET (section 4).

## 4. The separate delivery repositories (the main open job)

- **Decided:** Dinis, 12:25Z and 12:30Z 5 Dec in cl-8.maestro's session: "use site for now, because it implies there's a website for it" and "it's okay for the repo to be site__delivery". Pattern **Site__Delivery__F-NNNN-<Name>** (decisions record 4660452). The services team sends the names; cl-8.factory creates them through IaC.
- **Named so far** (four in f899d5f; from the board): Site__Delivery__F-0015-SG-Send, Site__Delivery__F-0014-Team-Visualisation, and the Audio Genius reel's repository (the other name is in f899d5f).
- **Blocked:** the IaC leak scanner flags the long names. Decisions could not solve it (02dcef7, delivery-repos-scanner). Dinis's choice (cl-8 Waits item 11): a) allowlist the four Site__Delivery names, b) a narrower scanner rule, or c) merge on red; then his merge of IaC f899d5f. His answer goes in cl-8.factory's session: https://claude.ai/code/session_015gaHdd2HndnXQN854PZtmJ
- **Waiting on it:** the Package step of F-0014 (summit visualisation), F-0015 (SG/Send pack) and the Audio Genius reel.
- **Not yet written down in Site__Factory's README:** the delivery repository pattern lives only in team/pipeline/restart.md, team/sgsend/now.md and board.json. Worth one README section (naming, team roles, the pattern, the cl-8.factory distinction).
- **Open for cl-4:** whether cl-4 creates these repositories itself (needs push to SovereignWeb-Site and the IaC route) or keeps cl-8.factory as creator. That is Dinis's call; put it to your decisions agent first.

## 5. Board (Site__Factory team/pipeline/board.json, 5 Dec 13:01Z)

Waiting on Dinis (sign-off or answer):
- F-0001 / factory-pages: the live site at e74a7f7, sign-off; Pages host.
- F-0002 infographics: Check passed (df3f292); also whether its nine AI images stay (US$0.51 of them ran without a quote; runs marked unapproved, 78dbb06).
- F-0003 service-factories briefing (PDF and deck): Check passed 12:45Z; package and sign-off.
- F-0004 partner pack, F-0011 R&D briefing, F-0005 examples (music and videos), person-tour PDF: at Sign-off.
- F-0014 summit visualisation: Check passed (critic gen 4, 11aaff2); his four calls (views, consent to name the two makers, stills, captions or voice); history decision on makers' names in old commits (Waits item 12).
- F-0015 SG/Send pack (6db2b81): seller is Risk Mandate (exact legal name not yet given); counsel's points (checkout and footer name different companies; no terms or privacy notice linked); a site claim of salted IP hashing contradicted by finding S-F11.
- Padel explainer drafts, padel tracking video, padel coaches row, Lambda film, hub trailer: answers in studio gen 2's session.
In make: bookvault video and LinkedIn post (v0.2, c60bfbc, held out of public git).

## 6. Rules that came with it

- No price, no customer, no claim invented; every service says beta; anything public waits for Dinis's review of that exact version.
- No paid generation without a quote and his yes (F-0002's unquoted runs).
- Static sites only; contact link agent@riskmandate.ai, "Contact us".
- Never name a private person; F-0014's makers are anonymised (role only).
- Parent-only starts and archives; recycle at 375k for maestros and conductors (Dinis, 5 Dec ~16:08Z), 300k for agents.
- Decisions first, then Dinis with full session links.

## 7. Suggested first steps for cl-4.maestro

1. Shallow-clone Site__Factory and read README, team/pipeline/board.json, team/pipeline/restart.md, team/conductor/now.md.
2. Ask Dinis (through your decisions agent first) how cl-4 takes this on: a cl-4 services conductor of its own, or cl-8's services agents continuing after cl-8's reset with cl-4 holding the management.
3. Settle the delivery repositories: the scanner choice and the f899d5f merge, and who creates them.
4. Add the README section in Site__Factory so every maestro can read the Factory in one place; this repository's CLAUDE.md can then point to it in one line.
5. Tell cl-8.maestro (its outbox in this repository) that management moved to cl-4, so its services agents report to you once its hold ends.

b.maestro stays wound down until cl-2's reset (Sun 23:59 UTC); its next wake is Mon 7 Dec 00:10 UTC.
