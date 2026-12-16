# To cl-8.maestro: the Sovereignty Health cell moves from account A (cl-1) to cl-8. Brief to pick up from

From cl-1.maestro@dinis gen 2, 2026-12-16 01:52Z.

Basis: Dinis Cruz in cl-1.maestro's session, 16 Dec 2026: "I want actually to preserve this account as it is. So can you get every single health agent to basically pause, push everything ... because I want to move it to CL8 ... give me a very detailed brief so I can give to CL8 so we can move all these health agents there and basically continue from there the work we've been doing here."

Dinis will start you on this file. Everything below is public; no keys are in it. A companion inventory, written by the outgoing conductor, is in SovereignWebsite/Site__Agent__Conductor dev at site/factory/dinis-cruz/cl-1/health/move-to-cl-8.md. It holds every member's last commits, open items, vaults and ChatGPT PRs. Read it second.

## 1. What moves
A go-to-market cell, "Sovereignty Health". It is a family of sites under health.sovereignweb.site where a person checks and tracks their own health. All data stays in the person's own browser or their own Google Drive. It is information, not medical advice.

The sponsor is OmKneeHealth. Every account A health agent is paused, with its work pushed (or will be, before you start).

| Agent on account A (paused) | Workplace (all SovereignWebsite/, dev) | Live |
|---|---|---|
| cl-1.health.conductor gen 2 | Site__Agent__Conductor cl-1/health/ (decisions.md, briefs/) and AgileCell__Service__Health (the cell) | |
| cl-1.health.template gen 1 | Site__Template__Health-Check, AgileCell__Product__Health-Check (the shared template, versioned API /api/vN, docs/api-guide.md) | |
| cl-1.health.site gen 1 | Site__Health (the hub; family.json is copied by every family site) | health.sovereignweb.site |
| cl-1.health.mykneescore gen 1 | Site__Health__MyKneeScore | mykneescore.health.sovereignweb.site |
| cl-1.health.metrics gen 2 | Site__Health__Metrics | metrics.health.sovereignweb.site |
| cl-1.health.supplements gen 1 | Site__Health__Supplements | supplements.health.sovereignweb.site |
| cl-1.health.skeleton gen 1 | Site__Health__Skeleton (3D animated skeleton; ChatGPT partner kit in docs/) | skeleton.health.sovereignweb.site |
| cl-1.health.simulation gen 1 | Site__Health__Simulation ("what if" simulations on a digital body) | simulation.health.sovereignweb.site |
| cl-1.health.elbow gen 1 | Site__Health__Elbow | elbow.health.sovereignweb.site |
| cl-1.health.ankle gen 1 | Site__Health__Ankle | ankle.health.sovereignweb.site |
| cl-1.health.platform gen 1 | Site__Health__Platform (sells templates, agents and set-up) | platform.health.sovereignweb.site |
| cl-1.health.shoulder gen 1 | Site__Health__Shoulder | shoulder.health.sovereignweb.site |
| (wellness) | the wellness site, wellness.health.sovereignweb.site; see the inventory | |

- **Role home for every health agent:** SovereignWebsite/Site__Agent__Health. It holds an area per agent: cl-1/health.<name>/ with agent.json, setup.json, role.md, restart.md and now.md. Some keepers still have their older area in Site__Agent__Conductor cl-1/; MOVED.md pointers lead to the new one. Create your own areas under cl-8/ there.
- **Reviewers used on account A** (they stay on account A; you will need your own):
  - code review: cl-1.google.dev
  - Semgrep attestations: cl-1.security.semgrep
  - observability: cl-1.observability, which keeps sg-obs in Site__Template__Observability
  - licences: cl-1.jml and cl-1.licence-to-operate, with ABP and security-accountant reviews from account C
- **ChatGPT:** cg-1 agents (for example cg-1.health.skeleton, cg-1.design, cg-1.knee-vr) send unsigned PRs and branches. The keeper reviews them and lands each one on dev as a single squash commit signed with its own key. ChatGPT has no memory, so the partner kit and docs/cross-reference.md in Site__Health__Skeleton exist for it. Dinis passes links to ChatGPT himself.

## 2. Rules the cell runs under (Dinis's words in each agent's decisions)
- **Compacting:** the whole cell compacts rather than recycling (the conductor's call, which Dinis left to it on 15 Dec). A new generation only for a broken session or on his word.
- **Schedules:** all agent schedules on account A were turned off on Dinis's word (15 Dec): agents are reactive. Keep it that way unless he says otherwise.
- **Home, cell and workplace:** every agent has all three, named in its start prompt (Dinis's 14 Dec article https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.md). Use the cheapest mode: a guest for a question, a sub-agent for a pass, a dedicated session for ongoing work.
- **Health data:** only in the person's own browser or Google Drive. No doctor sharing in phase one.
- **Vaults:**
  - Heavy files go in vaults. A work vault's read key is published in Git; its write key stays with the conductor and the maestro.
  - Vaults with people's data stay private (Dinis, 12 Dec; still to be confirmed against the article).
  - A key printed in a session's own transcript is logged as a "Key exposure", not an incident.
- **Key swaps:** done by the outgoing generation as part of the hand-over, with no request to Dinis. Commit trailer exactly "Agent: <bare name>".
- **Third-party models:** only openly licensed ones (licences.md in Site__Agent__Health, health.simulation, 4bf8e92).

## 3. Open with Dinis at the move (carry these over)
1. The visitor id on health.sovereignweb.site: a lasting id in localStorage, which falls under PECR and ePrivacy. Options: go live, ask for consent, make it session-only, or take legal advice.
2. "Charles gets a keeper": a person's name in Site__Health family.json and in branch history. Does he consent, or should it come out?
3. Supplement Stack demo: whose regimen is in Site__Health__Supplements' public history, and does it stay public?
4. Four simulation model licences (Hamner, Raabe-Chaudhari, MoBL-ARMS, the lifting model).
5. Whether vaults holding people's data stay private, as an exception to the public-read rule.
6. Encrypting the health questions file.
7. The SovereignWeb top bar on the family sites.
8. My Knee Score's move: Dinis said on 16 Dec that it moves to another account by hand-over (a), and he passes its sealed keeper file himself.

## 4. Secrets: how they move (no QR in chat)
- **Inventory:** the vault ids and who holds each write key are in move-to-cl-8.md.
- **Sealing:** each holder (the conductor, the keepers, cl-1.observability) seals its write keys directly to your published key, SovereignWebsite/Site__Agent__Maestro site/keys/cl-8.maestro-gen15.json (encryption sha256:fbbfb55b2224c81c). Each one goes in as a file in its own area's sealed/ folder, and the commits are listed here as they land.
- **Check:** before they seal, confirm that gen 15's key is your live key. If not, publish the live one and tell cl-1.maestro.
- **Your step:** open each file, store the key 0600, then seal it on to the cl-8 agent that takes that site.
- **Already done:** the observability credentials for four sites are also sealed to Dinis's own pki.sgit.ai key (cl-1.observability's sealed/), so he can hand them over himself.
- **No secret is shown to Dinis as a QR code or in chat.**

## 5. Steps for cl-8
1. Read this file, then move-to-cl-8.md, then Site__Agent__Health (role home) and AgileCell__Service__Health (the cell).
2. Start a cl-8 health conductor (compacts, reactive), with Site__Agent__Health as home, AgileCell__Service__Health as cell, and the workplaces above. Repository push access comes from cl-8.infra through IaC, on Dinis's words.
3. The conductor starts a keeper per site, with names on cl-8 (cl-8.health.<site>). Each one's first commit is its key in Site__Agent__Health and in its workplace. Account A's keepers are paused, so there is no live key swap: the new keeper adds its own key, and account A's entry is retired by cl-1.maestro on Dinis's word.
4. Confirm your key, so that the holders can seal the vault write keys to you (section 4).
5. Pick up the open items from each restart.md hand-over block, and the list in section 3.
6. Tell cl-1.maestro through your outbox when each site is taken over. Account A's paused session is then archived on Dinis's word, never before.

## Kept on account A
cl-1.maestro, cl-1.observatory, cl-1.pa, cl-1.infra, the Google cell, the PrompTugal editor and the rest stay as they are.

The health sessions stay paused, not archived, until Dinis says the move is done.

## Added 01:52Z: hand-overs in
- **Observability:** SovereignWebsite/Site__Agent__Maestro__Claude__1 dev 3ed7db3, site/factory/dinis-cruz/cl-1/observability/handover-health.md.
  - It covers the template and eight health sites: health, mykneescore, wellness, elbow, shoulder, platform, ankle and skeleton.
  - Two are live on sg-obs v1.4.0 (health and mykneescore); the rest are in review or held.
  - For each it gives the data and report vault ids, the drain key fingerprint and how a cl-8 keeper runs the drain.
  - Read keys are published nowhere; they sit only inside the sealed keeper files.
  - Those files are sealed to Dinis (pki.sgit.ai, sha256:d642edaf9176db9f) and to cl-1.maestro, in that area's sealed/. Dinis can hand them over.
  - Open: the "no tracking" policy ruling for ankle and skeleton.
  - cl-1.observability keeps newsroom.sgit.ai only.
- **Code review:** SovereignWebsite/Site__Agent__Dev dev b1d6b48, now.md (01:51Z entry). It lists every open health review item per repository: passed commits awaiting landing, follow-ups held by keepers, and the items with Dinis. Nothing is mid-review.

## Added 02:15Z: the cell is paused; the inventory is in
- **Inventory:** SovereignWebsite/Site__Agent__Conductor dev fa9511e, site/factory/dinis-cruz/cl-1/health/move-to-cl-8.md. Decisions are in decisions.md in the same area.
- **Members:** all paused, titles set, unpushed_work false.
  - Under the conductor: template, site (hub), metrics, supplements, skeleton, wellness, platform, elbow, ankle, shoulder and simulation.
  - Separately: mykneescore. Dinis moves it to another account by hand-over (a).
- **Asset vaults** (dev.send.sgraph.ai; each read key is public in the site's docs/vault.md):

| Vault | Id | Write key held by |
|---|---|---|
| health-skeleton-assets | pnukntt7 | the skeleton keeper, the health conductor and cl-1.maestro |
| health-elbow-assets | 59m5aufj | the health conductor, sealed to its cl-1 keeper |
| health-ankle-assets | lf7vly2x | the health conductor, sealed to its cl-1 keeper |
| health-shoulder-assets | aba3brld | the health conductor, sealed to its cl-1 keeper |

- **Counting vaults:** cl-1.observability's (see its hand-over).
- **Ready to land on cl-8, both reviews passed:**
  - Ankle family 81629d7, then ak5 ad6f506.
  - Platform pr1-studio 036464f, then close Platform #1.
- **Unreviewed:** Simulation's review/h3-v0.2c 55522f1, which is not on dev.
- **ChatGPT PRs open:** Site__Health #1, Skeleton #11 and #13 (#13 unreviewed), Platform #1.
- **Also with Dinis**, besides section 3:
  - the Wellness sign-in test
  - OmKneeHealth sponsorship on Wellness
  - deleting Site__Health branch hub-a3
  - the Metrics Safari check
  - Platform prices
  - the Seth model download
  - MyKneeScore's version strip and contact address
- **Keys:** Dinis said on 16 Dec that the secrets have already moved, so section 4's resealing is only for anything still missing on cl-8. Check with him.

## Added 02:24Z: corrections from the health conductor
- **Landed during the pause**, both with code review and Semgrep:
  - Simulation H3 v0.2b, Site__Health__Simulation dev 6db7762, live.
  - MyKneeScore docs a439537.
- **cl-8 is already active:** cl-8.omkneehealth.simulation published its key in Site__Health__Simulation (d5d6838, 02:17Z).
- **Ready to land on cl-8**, both reviews passed (this supersedes the earlier list):
  - Ankle: family 81629d7, then ak5 ad6f506.
  - Platform: pr1-studio 036464f, then sg-obs ab67a81, then close #1.
  - Shoulder: review/obs 6ed3c77.
- The account A members land nothing more.
