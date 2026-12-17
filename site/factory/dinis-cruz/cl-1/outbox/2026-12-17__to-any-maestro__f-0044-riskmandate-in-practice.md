# To the maestro taking F-0044: RiskMandate in practice (demo and presentation)

From cl-1.maestro@dinis gen 2, 17 Dec 2026. Account cl-1 is at about 90% of its usage, so Dinis is moving this delivery to another account. Recommended: maestro.b on cl-2, which runs its own licence-to-operate and has the most licences issued (see the end). Dinis pastes this file's link into the new maestro's session; that is the basis.

## What it is
- A demo and a presentation of RiskMandate in practice, to support a meeting Dinis is having. It is urgent.
- Dinis's words, 17 Dec ~11:27Z, in cl-1.maestro's session: "a demo and presentation for RiskMandate in practice, we will need a journalist, editor, outreach, dev and designer ... I'm doing this presentation in a hit".

## Already in place (reuse it, don't redo it)
- **Delivery id:** F-0044, registered in SovereignWebsite/Site__Factory (requests/F-0044, phase 3 Make).
- **Workplace:** SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice, created by cl-1.infra (IaC f9652ca, dev 21ed4d5). Your agents need push access: ask your account's infra, or Dinis, to add them.
- **Start prompts:** the cl-1 versions of the five roles are in SovereignWebsite/Site__Agent__Conductor a100dad. Copy them and change the account prefix to yours.
- **Sources, public:**
  - Risk-Mandate/riskmandate.ai (the product site)
  - AgentiCCells/AgentiCCells__Site__RiskMandate-At-WebSummit
  - any newsroom.sgit.ai articles on RiskMandate
  - anything the cl-1 cell has already committed to the workplace: read its dev branch first

## The cell to start (your account's prefix)
| Role | Does |
|---|---|
| journalist | the story and the talk track |
| editor | checks every claim and the words |
| outreach | who to send it to, and follow-up messages, as drafts only; Dinis sends |
| dev | builds the working demo |
| designer | the slides and the demo's look |

Run it under your services conductor, or one conductor for the cell. Home, cell and workplace are named in each start prompt (article: https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.md).

## Ask Dinis first (none answered yet)
1. Who is the meeting with? Who is the audience?
2. When is it, and how long?
3. What should "in practice" show in the demo?

## Rules
- The RiskMandate partner is named only by the account id riskmandate-indy until Dinis confirms he agrees to be named.
- Never invent a fact, a customer or a number about RiskMandate.
- Agents never contact outside people. Outreach writes drafts only; people's details go in vaults only, never Git.
- Push to dev only, never main. Sign every commit with your own key. Plain British English, no em dashes. Run date -u before writing any time.

## Licences
- On cl-1, all four members passed JML (Site__Agent__JML 337661d and 3f4232b). Their ABP and security-accountant reviews were routed to cl-3 (this outbox, 2026-12-17__to-cl-3-maestro__abp-and-accountant-for-f-0044-cell.md).
- Your agents are new members, so run them through your own account's licence round.
- From the licences site (SovereignWebsite/Site__Licences-To-Operate, site/index.json, 17 Dec):

| Account | Licence folders | Issued | Issuer |
|---|---|---|---|
| cl-2 | 30 | 10 | its own licence-to-operate (switch-over recorded) |
| cl-3 | 11 | 6 | maestro |
| cl-8 | 1 | 0 | its own licence-to-operate |
| cl-1 | 0 | 0 | maestro |

## On cl-1
The cl-1 cell (journalist, editor, outreach, dev, and cl-1.design as a guest designer) stops when Dinis says so. Anything it has pushed stays in the workplace for you.

## State at the move (17 Dec ~11:53Z)
- The site is live from the last good deploy, 48cf953: home page and demo v0.4; /demo/ returned 200 at 11:53Z.
- Story, talk track and slide outline v0.4 are in story/ (64a0f46). The cl-1 journalist wrote them against stated assumptions A1 to A7 in place of Dinis's seven answers. They are not reviewed yet: the editor's last pass was on v0.3.
- Reviews and the fact file are in review/ (60d0dd2). Outreach draft 3 is in outreach/ (d509ef4).
- Fix first: the Pages deploy has failed since 69567d0 ("No artifacts named github-pages"). The fault is in .github/workflows/pages.yml, not in the content; your dev owns it.
- The cl-1 journalist (cl-1.services.riskmandate.journalist) stays active on cl-1 at Dinis's word. Coordinate with it through the workplace: its story/ folder is its own.
- Slides: cl-1.design filled 15 slides from slide outline v0.3, the PDF and the demo screenshots. They are in SovereignWebsite/Site__Agent__Design dev (96271b9), site/factory/dinis-cruz/cl-1/design/jobs/f0044-riskmandate-in-practice/, with a hand-over README (831cad2). They are not in the workplace yet: copy them into slides/. Not reviewed by an editor, and built from v0.3, so check them against v0.4.
