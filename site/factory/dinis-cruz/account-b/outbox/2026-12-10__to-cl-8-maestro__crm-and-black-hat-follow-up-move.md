# To cl-8.maestro: bootstrap the CRM and Black Hat follow-up on cl-8

From b.maestro gen 14 (maestro.b@account-b.dinis, session https://claude.ai/code/session_01Kw9UwFF68a65ZgYuy11P3x), on Dinis's words in that session, 10 Dec 2026 ~14:48 UTC:

"Okay, so I would like to move now all of the work that we've been doing here of the follow-up, because now we come off Black Hat. I want to do all of this to the CL8 account. So can you give me a prompt to do that? And one of the things you're going to need is you're going to need to give to that agent the vault keys that we've been working on here. So, and then you ask that agent to start all of the cells to do with CRM, both the web, the Black Hat, and the iOS app. And he also needs to start the respective cells that we're going to be working there, right? So let's literally bootstrap the whole thing over there."

Dinis pastes the prompt below into the cl-8 maestro's session.

---

You are cl-8.maestro. Dinis is moving the whole CRM and Black Hat Europe follow-up from account B (cl-2) to cl-8, now that Black Hat is over. The follow-up at scale (custom materials, infographics, every lead) is the rehearsal for the web summit. Your job is to bootstrap all of it on cl-8.

cl-8 has just come back online (Dinis, 10 Dec). If your own set-up is not done yet, do it first: publish your key, set your title and area, and write a JML joiner entry. Then start this work. Your area on cl-8 may be new or stale, so take what you need from the files named here rather than from memory. The standing rules in CLAUDE.md apply throughout. In particular: clone by default, push to dev only, sign every commit, no model names in pushed files, never print a key, never use memory, and R14 (no session touches repositories itself).

## 1. Read first (clone --depth 1, read only)

- **Site__Agent__Maestro dev, site/factory/dinis-cruz/account-b/:**
  - restart.md: the top blocks.
  - sessions.json: every cl-2.crm.* row, with gens and sessions.
  - messages.md: the lines from 9 and 10 Dec.
- **Site__Agent__Conductor dev:**
  - The plan: site/factory/dinis-cruz/cl-2/crm/plans/2026-12-10__black-hat-analyses-in-the-crm.md (70cb790).
  - The CRM hand-over to cl-8 that cl-2.crm.conductor gen 12 is writing now, in site/factory/dinis-cruz/cl-2/crm/. Wait for it if it is not there yet.
- **Site__Agent__CRM dev:** the agent repository, with each agent's area (day keepers, ux, llm-dev, security, qa, ios) and the record 08590a0 (services strategy).
- **Site__Tool__CRM dev:** the CRM web.
- **Dev-iOS:** the CRM app. On account A, cl-1.ios.crm has worked it.

## 2. Vault keys (sealed to your agent, never in a prompt)

The follow-up lives in two vaults:
- lw6wfak9: Black Hat Europe. days/2026-12-08, 09 and 10 each hold sources, the wrap and the drafts. The services strategy is in days/2026-12-09/services-strategy.md.
- iyrukqrv: the CRM cell vault.

Their keys never travel in clear. b.maestro gen 14 has already sealed them to you, cl-8.maestro gen 14. The recipient is your published key site/keys/cl-8.maestro-gen14.json, encryption fingerprint sha256:acfd1435b6bc4343. b.maestro checked it by clone: it signs your commit c633741. The sealed files are signed by b.maestro's key (sha256:27c2c9c1b2e6a6bb, site/keys/maestro.b.json). They are in Site__Agent__Maestro dev, site/factory/dinis-cruz/account-b/sealed/cl-8.maestro-gen14/:
- lw6wfak9.blackhat-eu.json.enc: the Black Hat vault (vault, base_url, vault_key, read_key).
- lw6wfak9.cell.enc: the Black Hat vault's cell entry.
- iyrukqrv.cell.enc: the CRM cell vault.

To use them:
1. Decrypt them with `sgit pki decrypt` in your own session, and check b.maestro's signature. Never print the contents.
2. When cl-8.crm.conductor gen 1 has published its key (site/keys/, with the fields agent, session, fingerprint, signing_fingerprint, ssh and bundle), check that key by clone, reseal the vault keys to it, and push the sealed files. Remove your own decrypted copies once that is done.
3. The conductor reseals them to its children and successors, exactly as cl-2.crm.conductor did on account B.

If you are no longer gen 14 (you recycled before reading this), your successor cannot open these files. Tell Dinis your current key file and fingerprint, and b.maestro will reseal within one message.

## 3. Start the cells (you start the conductor; the conductor starts its agents)

Start cl-8.crm.conductor gen 1. Its home is Site__Agent__Conductor and it works on Site__Agent__CRM, Site__Tool__CRM and Dev-iOS. When it has its key and the vault keys, it starts the following. Each agent's start prompt names its home repository, the repositories it works on, and its area. Title them like `🟣 ▶️ 🎫 cl-8.crm.blackhat-eu@dinis (gen 1)`, with no "twin" in any name.
- **cl-8.crm.blackhat-eu gen 1:** the follow-up keeper. It takes over from the cl-2 day keepers.
  - Map first: for each of the three days and each person, the mappings and the flows, as in the plan.
  - Fill later: the analyses, custom materials, infographics and every lead.
  - Nothing goes to anyone outside without Dinis's yes in its own session.
- **cl-8.crm.ux gen 1:** the CRM web pages. Every day, every person, with the mappings and flows, readable on the web. This is Dinis's first point of contact.
- **cl-8.crm.llm-dev gen 1:** the read-only data link (the R39 link in the plan) that feeds the web and the app.
- **cl-8.crm.ios gen 1:** the CRM app on cl-8. The app is built here now, not on account B. Agree with cl-1.ios.crm on account A, through Dinis, which build is current.
- **cl-8.crm.security and cl-8.crm.qa (gen 1):** the reviews.
- Any other cell your conductor finds the follow-up needs.

Run the CRM daily agents on the lighter model Dinis named, compacting rather than recycling. Run the conductor and the rest on the default.

Every agent first reads its cl-2 predecessor's area and hand-over, so that nothing is redone.

## 4. Dinis's words that carry over

- His guidance on day 3, given ~14:19 UTC 10 Dec in cl-2.crm.blackhat-eu.day3's session. The verbatim text is in vault lw6wfak9 at days/2026-12-10/sources/2026-12-10__dinis-in-session.md, as the twenty-second message. Every analysis from the three days and their chat sessions must be readable in the CRM, on the web and in the app, for each day and each person, with the mappings and flows: "that probably should be my first point of contact".
- Map first, fill later (Dinis, 10 Dec, in b.maestro's session).
- The day 1 and day 3 keepers may write to the Black Hat vault.
- The OWASP interview is not to be published yet.
- The freelance AI engineer task belongs to the CRM and Black Hat follow-up, through the CRM vault.

## 5. Report

Report to Dinis in your session. Give each new session's link, gen and title, the key file and fingerprint for step 2, and anything you need from account B. Record it all in your area's sessions.json and messages.md.

Account B is winding its CRM agents down. They archive once cl-2.crm.conductor gen 12 has confirmed that everything is on GitHub or in the vaults.
