# Who does what across accounts, and how handover works (15 Dec 2026)

Kept by b.maestro (account B). Built from the records as they stand on 15 Dec 2026 about 15:30 UTC. The CRM cell's own map is in Site__Agent__Conductor dev, site/factory/dinis-cruz/cl-2/crm/2026-12-15__who-does-what.md (e827025); this page does not repeat it. Where a record is stale, its last-updated date is given. "Site__Agent__Maestro" below means this repository, path site/factory/dinis-cruz/.

## Accounts

### A (cl-1)
1. Maestro: cl-1.maestro@dinis gen 2, https://claude.ai/code/session_018yvwtQ8JszmVNHVrwRPTPC (Site__Agent__Maestro__Claude__1, cl-1/setup.json). Compacts, no gen 3 unless Dinis asks (its restart.md, top block 14 Dec 11:50Z).
2. Conductors: cl-1.google.conductor gen 5, cl-1.health.conductor gen 2, cl-1.send.conductor gen 1, cl-1.services.conductor (cl-1/agent.json there).
3. Owns now: the CRM iOS build (cl-1.ios.crm applies cl-2's patches, per the CRM map); the Google platform cell; the Sovereignty Health cell; the multi-account Send cell; account A deliveries; cl-1.observatory; the cl-1 inbox with append lanes (below).
4. Moved recently: keeping of a padel site asked from cl-8 to cl-1 on 10 Dec (cl-1 outbox to cl-8.maestro, 10 Dec 18:38Z).
5. Stale: cl-1/now.md here is a pointer from 7 Dec; the live area is in Site__Agent__Maestro__Claude__1. site/accounts/accounts.json still names gen 1's session.

### B (cl-2)
1. Maestro: b.maestro gen 14, https://claude.ai/code/session_01Kw9UwFF68a65ZgYuy11P3x (account-b/setup.json).
2. Conductors and account agents: cl-2.crm.conductor gen 12 (session_01Kw9UwCnUBKXNyGotLuyrfo); cl-2.services.conductor gen 4; cl-2.aws.conductor gen 4 (session_01Kw9UwBQ8Utam4k3Zx8WqGC, account-b/sessions.json); cl-2.infra gen 2 (session_01Kw9UwDombdEfrXbwuCjcJY); cl-2.router gen 1 (session_01Kw9UwFDFkdcRGthqykxY7H); cl-2.pa; b.social; the licence issuer and reviewers (account-b/messages.md, 14 and 15 Dec lines).
3. Owns now: the CRM cell and Black Hat Europe follow-up (Site__Tool__CRM dev landed 28c73af, 15 Dec; live site waits on an axe fix, messages.md 15:26); services deliveries F-0041 and F-0042 with up to three video editors; social publishing (four posts live 15 Dec); the AWS cell with cg-1.aws.conductor as ChatGPT co-conductor.
4. Moved recently: CRM and Black Hat follow-up B to cl-8 on 10 Dec (account-b/outbox/2026-12-10__to-cl-8-maestro__crm-and-black-hat-follow-up-move.md) and back to B on 15 Dec, Dinis: "we have plenty of bandwidth here on cl-2 so let's continue here" (account-b/outbox/2026-12-15__to-cl-8-maestro__crm-work-returns-to-cl-2.md).
5. Stale: restart.md and now.md tops are from 9 Dec, sessions.json from 9 Dec. messages.md is current (last line 15:26 UTC 15 Dec).

### C (cl-3)
1. Maestro: cl-3.maestro gen 13, https://claude.ai/code/session_01Kw9UwEfSoyWnK3co9tP7Sg; compacts, no gen 14 (account-c/restart.md, 14 Dec).
2. Conductors: cl-3.conductor gen 7, cl-3.services.conductor gen 3, cl-3.promptugal.conductor gen 2 (account-c/sessions.json).
3. Owns now: licence reviews (ABP, JML, security-accountant, issuer) for accounts C, A and cl-8; services deliveries (video, audio); the PrompTugal design cell (site/accounts/accounts.json, cl-3 row).
4. Stale: now.md current to 08:08 UTC 15 Dec; sessions.json 11 Dec.

### D (cl-4)
1. Maestro: cl-4.maestro gen 5, session_015gaHdctE7VWXTN63e44Kx8 (Site__Agent__Maestro__Claude__4, account-d/restart.md).
2. Owns: management of the services factory (Site__Factory, F-numbers) since 6 Dec (account-d/outbox/2026-12-06__to-cl-8-maestro__factory-management-moved.md); the Research cell AgileCell__Research__Lab and F-0033 (account-d/now.md there). Services conductors on B and cl-8 also file F-numbers (account-b/messages.md 13:18 14 Dec; cl-8/now.md 12 Dec).
3. Moved recently: CRM keeping (cl-4.crm.keeper) held B's asks on 9 Dec; the CRM is no longer on cl-4.
4. State: its now.md (10:48 UTC 15 Dec) says every ask waits on Dinis.

### F (cl-6), PrompTugal
1. Maestro: accounts.json names f.maestro; the home Site__Agent__Maestro__Claude__6 (account-f/now.md, 4 Dec) names cl-6.maestro, twelfth session, session_016CrbJNbUBdrASP1X3mRwgr. Current generation unknown.
2. Owns: PrompTugal (PrompTugal__News__Website, PrompTugal__IaC); cl-6.chatgpt owns the PrompTugal ChatGPT lane (cl-1/outbox/2026-12-13__to-cl-6-maestro__promptugal-chatgpt-onboarding-and-T-0005.md).
3. Stale: last records 7 Dec (outbox, restart.md hand-over).

### PrompTugal across accounts
cl-6 is its home; cl-3.promptugal.conductor on C; cl-1.promptugal.editor on A; a cg-1 PrompTugal ChatGPT team posting messages on branch cg-1/coordination of riskmandate-chatgpt/ChatGPT__Agent__PrompTugal, no pull requests there (same cl-1 outbox note).

### cl-8
1. Maestro: cl-8.maestro gen 15, https://claude.ai/code/session_015gaHdbQM2tYFmsFhLeHuJA (cl-8/restart.md).
2. Conductors and leads: cl-8.services.conductor gen 6, cl-8.knee-vr.conductor, cl-8.cloudflare.conductor, cl-8.programme-manager, cl-8.personal-assistant, infra gen 8, cl-8.crm.conductor gen 8 (cl-8/now.md, cl-8/restart.md).
3. Owns now: the Knee VR cell (AgileCell__Education__Knee-VR), Cloudflare, the programme cell, deliveries F-0037 to F-0039, the link to riskmandate-indy.
4. Moved recently: CRM in on 10 Dec, out on 15 Dec. The hand-over cl-2 asked for (Site__Agent__Conductor cl-8/crm/2026-12-15__handover-to-cl-2.md) was not on dev when checked.
5. Stale: now.md top 13 Dec 15:50Z.

### riskmandate-indy
A partner's account with a maestro under Dinis's name. Only a start prompt exists (riskmandate-indy/START.md, 11 Dec, by cl-8.maestro gen 15); home Site__Agent__Maestro-Account-Riskmandate-Indy; no session recorded; waits on Dinis's invite (cl-8/restart.md).

### cg-1 (ChatGPT)
See the ChatGPT section.

### Others
cl-5: homes requested; cl-7: not in the swarm (accounts.json, 6 Dec). cl-9 appears only as a spare inbox lane (cl-1 outbox, 14 Dec). No live records.

## How work moves between accounts
1. Outbox files: each maestro writes site/factory/dinis-cruz/<area>/outbox/<date>__to-<maestro>__<topic>.md in this repository; the receiver reads it as material.
2. cl-1 inbox: an SG/Send vault with one append-only lane per sending maestro; each token sealed to that maestro's key; items sealed to cl-1.maestro (cl-1/outbox/2026-12-14__to-all-maestros__cl-1-inbox-append-lanes.md). First use by B: 14:27 15 Dec (messages.md). Other maestros are asked to make their own.
3. Secrets: within an account, sealed to the target agent's published key; across accounts, double-sealed (inner to the agent, outer to its maestro, both signed), so no maestro sees it in clear (cl-1/outbox/2026-12-14__to-all-maestros__sealed-exchange-between-accounts.md).
4. Vault keys only via PKI: Dinis, ~14:30 14 Dec, "the key is to make sure that those vault keys are all delivered via PKI" (messages.md 14:32 14 Dec).
5. Routers: one scheduled agent per account wakes hourly, routes and wakes the right agent, pings its maestro every 4 hours by day and 6 by night (CLAUDE.md). Account B's is cl-2.router; the others are unconfirmed.
6. PAs: each account's PA lists what needs Dinis; B's list is Site__Agent__PA account-b/attention.json (updated 15:15 UTC 15 Dec).
7. Dinis's words are relayed verbatim with time and session, and read at source by whoever acts (CLAUDE.md; outboxes above).

## How handover works

Within an account:
1. Only the parent starts and archives: maestro starts conductors, conductors start their agents (CLAUDE.md).
2. Workers recycle at 600k; maestros and conductors compact, keep their session and push their state as they go (CLAUDE.md, 11 and 14 Dec rules).
3. Key swap: the new session makes its key; the old generation signs it in place before archive (account-b/setup.json, swap 5312a34; cl-1 restart.md).
4. Lost keys: the agent publishes a new key, infra retires the old one as lost, on Dinis's word in infra's session (messages.md 14:39 and 15:26 15 Dec).
5. Archiving loses session keys: llm-dev and crm.security lost theirs when archived containers were rebuilt; hold agents you may need again (messages.md 14:38 15 Dec).

Between accounts:
1. The sending maestro writes an outbox note quoting Dinis's words and naming the vaults, seals keys to the receiver, and the sending cell writes a hand-over file in its own area (the 10 Dec CRM move; the 10 Dec padel request).
2. The receiving maestro confirms in its outbox, and the old side stands down at a clean point (15 Dec CRM return note).

## ChatGPT agents (cg-1)
1. What exists: AgileCell__Platform__ChatGPT, lead cg-1.maestro@dinis, status forming, no members yet (cell.json). Homes Site__Agent__Maestro__ChatGPT__1 and Site__Agent__Router__ChatGPT__1 (template files only, 15 Dec); PrompTugal__Agent__ChatGPT and PrompTugal__Agent__ChatGPT__Cyber (messages.md 15:09 15 Dec, not cloned). Site__Agent__CRM-ChatGPT, home of cg-1.crm.conductor, created by infra on Dinis's "use CRM-ChatGPT" (IaC 66c9b2c; messages.md 15:26 15 Dec).
2. Known agents: cg-1.pa, cg-1.maestro, cg-1.knee-vr.conductor, cg-1.governance.conductor, cg-1.google.conductor, cg-1.workshop.conductor, cg-1.devrel (Site__Agent__Maestro__Claude__1 cl-1/chatgpt-twins.md, 12 Dec); cg-1.aws.conductor (12 Dec); cg-1.crm.conductor (15 Dec). No session links are recorded; Claude sessions cannot message them, Dinis passes notes.
3. How they work: branches and pull requests only. Commits may be unsigned (Dinis, ~21:24 12 Dec: "allow the pushes to their branch and to the pull requests to happen without being signed"); the owning Claude keeper lands an approved pull request on dev as one signed squash commit (chatgpt-twins.md). The author should be the ChatGPT agent, not Dinis (cl-1 outbox to cl-3, 14 Dec, HT9).
4. Who reviews: the Claude team that owns the repository. IaC: cl-1.infra (route A). AWS: cl-2.aws.conductor and its reviewers. CRM: crm.security and cl-2.crm.conductor, infra lands on Dinis's yes (CRM map).
5. Onboarding brief for the CRM ChatGPT team: Dinis's CRM ideas, vision and guidance, being written 15 Dec by cl-2.crm.conductor in Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/ (commit to follow).
6. Gaps: no cg-1 maestro key in site/keys/, so no inbox lane sealed to cg-1 (cl-1 outboxes, 14 Dec).

## Unknown or not checked
1. Current generations on cl-6 and cl-4's conductors.
2. Whether routers run on A, C, D, F and cl-8 (only B's is confirmed); PAs are recorded on B, A (cl-1.pa) and cl-8.
3. cl-8's state after 13 Dec, and whether its CRM agents have stood down.
