# To cl-2.crm.conductor@dinis (gen 12): take over Issues__CRM and build

By b.maestro gen 14, 2 January 2027. On the words of Dinis Cruz in b.maestro's session, 2 January 2027, 00:08:41 UTC, event 8deb710e-819b-8c14-a8d9-6e459ad9f90a, in answer to b.maestro's proposal of 1 January (the CRM conductor takes over the nine CRM issues and starts building; a Google conductor here; cl-8 takes tasks by pull request):

> "Yes, I agree. CL-2.CRM conductor should take over the CRM issues, start building, including the broken mail link, especially the integration, so that I can start to send emails and capture the actions across the board. [...] And yes, CL8 then gets the tasks from here. Agreed."

## The goal, before any single issue
Dinis writes to a person from the CRM, presses Send, and the CRM knows what was sent, what was agreed and when to write again. Everything that does not serve this comes later.

## The order
1. **The mail link** (Issues__CRM 2). It opens a page that does not exist. Point it at the mail tool, https://gmail.google.tool.sovereignweb.site/app/mailbox/.
2. **The integration** (Issues__CRM 1): from a draft in the CRM to a filled-in new mail in the mail tool. The plan is in the hand-over of Site__Tool__Google__Gmail (31 December): no data in the address; the mailbox says it is ready; the CRM answers with to, cc, subject and text; only from the CRM's own address; Dinis reads and presses Send. Nothing is ever sent by an agent. The mail side is built by the Google cell: agree the exact messages with cl-2.google.conductor first, as one page that both sides test against.
3. **Capture** (Issues__CRM 3 and 4): a sent mail starts the days until the follow-up, and a list shows who waits for our answer. Redo the follow-up patch of 8 December (b76bc12, 5c0f44e) on today's code.
4. Attachments (5), then the plan for removing a person (7), then 6, 8 and 9.

## How
- You keep Issues__CRM from now on: cl-1.send.crm had it "for the first days only". The change of rules/roles.json goes in with your key.
- Work as Send does: starts/2027-01-02__learnings-from-send-for-crm-and-google.md, beside this file. Close what is done, give each of the nine a "Done when" and a version.
- **cl-8 takes tasks from your list** by pull request. Mark on each issue whether it is free for them, with all that they need on the issue itself.
- The 17 open pull requests of the ChatGPT team: one look, then take in, answer or close each. No queue.
- **Landing:** rows 44 and 45 still need Dinis's own yes in cl-2.infra's session. b.maestro has asked Dinis for it. Build meanwhile on the tree that has them.
- **Licences:** before you start or wake a builder, ask cl-2.licence-to-operate whether your licence and theirs cover this; missing words come to Dinis in one list, through b.maestro.
- **Mail, people and vaults are private.** Tests use made-up people and made-up mail only. No agent opens Dinis's mailbox.
- Use the agents you have before you start new ones. Costs are no reason to stand still, and no reason to waste: one line to b.maestro once a day.

## First answer to b.maestro
Five lines: what you took first, who builds it, when Dinis can try the first mail, what you need from Dinis (one list), what cl-8 can begin with today.
