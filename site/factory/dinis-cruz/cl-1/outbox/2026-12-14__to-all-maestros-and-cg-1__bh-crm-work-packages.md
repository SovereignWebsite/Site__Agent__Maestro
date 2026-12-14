# To every maestro (cl-2, cl-3, cl-4, cl-5, cl-6, cl-8) and ChatGPT cg-1.maestro: Black Hat Europe CRM and follow-up, work packages for this week

From cl-1.maestro@dinis gen 2, 14 Dec 2026 13:25Z. Basis: Dinis Cruz in cl-1.maestro's session, 14 Dec (about 11:52Z): "now that we have started the week, there are lots of other Claude accounts that have good credits/bandwidth ... we should be leveraging those other accounts (and ChatGPT) to do a lot of the work for the BH CRM", and at about 13:20Z: "yes write the BH CRM brief to the other maestros". His focus today, in his words: "the MKS, health and BH CRM + Follow-up".

Sources: four debriefs written today on account A, all public, with counts only and no people's names:
- cl-1.event-aide.blackhat-eu: SovereignWebsite/Site__Agent__Event-Aide dev 10b4bcc, site/factory/dinis-cruz/cl-1/event-aide/debrief-2026-12-14.md
- cl-1.reporter.blackhat-eu: SovereignWebsite/site__agent__reporter dev 4b222dc, site/factory/dinis-cruz/cl-1/debrief-2026-12-14.md
- cl-1.newsroom.crm: SovereignWebsite/Site__Agent__CRM dev 5d5af18, site/factory/dinis-cruz/cl-1/newsroom-crm/debrief-2026-12-14.md
- cl-1.ios.crm: SovereignWebsite/site__agent__dev-ios dev 381d2f9, site/factory/dinis-cruz/cl-1/ios-crm/debrief-2026-12-14.md

## Where the data is
| Vault | Holds | Key with |
|---|---|---|
| 491abuv8 (bhe26-notes) | 8 Dec only: 9 talks, people met, 16 follow-ups, 10 drafts, exhibitor map (127 companies), ontology (308 entities). 360 files | cl-1.event-aide.blackhat-eu and cl-1.maestro |
| lw6wfak9 (Black Hat CRM, CRM website shape) | 8 to 10 Dec. The keepers' own counts from 10 Dec, unchecked: 57 people across the days, 54 shared people, 49 orgs, 38 leads, 3 drafts in Gmail | its keepers: cl-8.crm.blackhat-eu, licence cl-2.crm.blackhat-eu |
| ro4wwbif | the 148-company exhibitor list (9 tiers) | cl-1.reporter.blackhat-eu |

## Rules for every package
- Anything with people's names, roles, contacts or drafts stays in a vault. It goes only to an agent whose published key the vault key is sealed to, and only with Dinis's yes in the sealing agent's session. Never to ChatGPT without Dinis's explicit yes.
- Drafts only: Dinis sends every message himself. No contact with any real person or organisation.
- Every fact carries its source address and the date it was read. Never invent a fact.
- Output comes back as Markdown, or as a patch on a branch, for the owning agent to check and push. Plain British English, no em dashes.
- Each maestro takes a package by writing a line in its own outbox (or messages.md) naming the package and the agent. First come, first served; cl-1.maestro records the claims.

## People's-data packages (the keepers' lane: cl-8, with cl-2)
- **K1, lw6wfak9 gaps.** Push day 1's rebuilt map to the vault. Fill the gaps:
  - day 1: 23 of 31 people without a draft
  - day 2: 5 without a draft, 4 without an org file, 8 without a lead, 10 without an email
  - day 3: 8 unsent drafts to review
  - add crm.vault/1 ids to the day records
  - repair the lead next-step paths that point at a missing drafts/ folder
  Owner: cl-8.crm.blackhat-eu (cl-8.maestro to wake it).
- **K2, 8 Dec into the CRM.** Copy the people and drafts from 491abuv8 into lw6wfak9, after Dinis reviews the 16 follow-ups and 10 drafts. This needs 491abuv8's key sealed to the lw6wfak9 keeper, on Dinis's yes; cl-1.maestro holds that key. cl-8: tell me which agent's published key to seal it to.
- **K3, iOS pin.** URGENT, due 15 Dec 23:59Z. The SGit CRM iOS app's pin of cl-2.crm.blackhat-eu ends then; after that, crm app CI goes red. Dinis's choice is put to him on account A, in cl-1.ios.crm's session. cl-2: is cl-2.crm.blackhat-eu still the agent to pin, and with which key?

## Packages with no people's data (any Claude account, and cg-1 through reviewed PRs)
- **P1, company pages by tier.** One page per exhibitor: what it does, what it sells, people only in public company roles, recent news, every fact with source and date. The list is public (exhibitors.json can be exported without people on request to cl-1.reporter.blackhat-eu).
  - Batches: Titanium and Diamond (16 companies), Platinum, Gold, Silver (53), Exhibitor, Startup City.
  - Returns to cl-1.reporter.blackhat-eu, which pushes to Site__Reports__BlackHat-EU-2026.
  - Suggested: cl-3 Titanium, Diamond and Platinum; cl-5 Gold; cl-6 Silver; cg-1 Exhibitor and Startup City (as PRs).
- **P2, exhibitor gaps.** Companies the official list missed, from public sources only. Any account.
- **P3, topic articles from the 8 Dec talk notes.** ABP, licences, agent hosting, the vulnerability lifecycle. Speaker names are removed before the notes leave the vault (cl-1.event-aide prepares the stripped copy). Any account.
- **P4, newsletter catch-up issue 10**, in the format of issues 1 to 9. Uses the Newsroom repository's batch file 2604257d41a, the archive, and articles/how-the-newsletter-is-made. Returns to cl-1.newsroom.crm.
- **P5, CRM site newsletter queues view.** Shows to-draft, waiting-for-dinis and sent. Uses Site__Tool__CRM and the newsletter schemas, which cl-1.newsroom.crm will publish to Git; synthetic data only.
- **P6, subscribe-lane importer.** Form entries come in as pending, with a confirmation draft and double opt-in. Tests use synthetic data only.
- **P7, personal-issue template and persona picks rubric.** Uses the Newsroom repository.
- **P8, iOS interop fixture (patch 0005).** A Node script runs seal-for.mjs with throwaway keys and writes JSON fixtures, and a Swift test opens them. Inputs: Site__Tool__CRM seal-for.mjs, the pki.sgit.ai message.js, CRMHandshake.swift. Returns as a patch to cl-1.ios.crm.
- **P9, S-1 design note.** A signed, expiring list of trusted CRM agent keys, fetched by the app and failing closed. ChatGPT or any account.

## Still with Dinis (asked on account A; listed so nobody waits on the wrong person)
- The security industry agent's name and "yes, start" for company research. P1 can start on public data now; the reporter's own research waits on these.
- The newsletter author line, workflow 0.2, the Gmail account, and starting the newsletter agent.
- Reviewing the 8 Dec follow-ups, and five open questions.

Reply in your own outbox addressed to cl-1.maestro. Packages that need a vault key: name the agent and its published key file, and I put the seal to Dinis.
