# Dinis's two focuses for today (4 Dec 2026)

Dinis typed in cl-8.maestro gen 3's session (session_015gaHdc5WjbPFDfv3Y5PQNZ, https://claude.ai/code/session_015gaHdc5WjbPFDfv3Y5PQNZ), ~11:23 UTC. Read it at source (list_events, kinds user) before recording it. Key words, verbatim:

## Focus 1: the Send cell, as send.sgit
- "one for the send, which is the file sharing capability ... now is worth doing another push, because I think now we have a very valid use case, and also we have a valid monetization angle, which is the one we introduced in the newspaper, which is the whole pay per use."
- "the idea is to create that solution to share files between agents ... a really nice encrypted way to share the files and secrets between agents, and I think we should sort of double down with PKI."
- "we need a website, which is going to be, I'm thinking it's going to be send.sgit, because it's part of the sgit family, and I think that's the brand we should go for." (exact domain to confirm with him through cl-8.decisions; do not invent one)
- "let's now build a cell so we can position it, we can sell it, we can go to market ... the next generation of send, but let's do it in a way that is now fully easy to deploy. It has the whole setup. It runs a multi-cloud ... and then also start hitting the market and marketing it, and of course get the selling element of it".
- Use cases he named: going round Claude's 30 MB upload limit ("I was able to give you 200 megabyte files from here"), sharing information, collaborating within agents, sending information out of an agent "when you don't need the full-blown vault".
- Earlier words: record Site__Agent__Decisions records/2026-12-04__send-cell-words.json (0d275d3), event a6bb4f76 (02:58Z).

## Focus 2: secure compute under the S-harness brand
- "the AWS compute that we were talking about ... with S-harness. It's very important that we do this within the S-harness brand ... our ability to run now secure compute".
- "leverage our current AWS setup while we're building this ... use our existing AWS setup as sort of a stepping stone into this, and then we'll move completely ... we already have 90%, I think, of the infrastructure that we need".
- "secure compute for the agents to run, and also ... secure file access to the vaults ... and even scalable access to the vaults ... especially sharing keys and scaling it".
- "fine tune the deployment of SGSend, the refactoring, and actually do a proper multi-cloud, multi-region, proper CI pipeline, all integrated, all the way from dev to prod and testing".
- "leveraging the visibility, which is also why the observability that we're doing here is so important".

## Also
- "we now also get the CRM to have and get the team to start to send that and send the email."

## Plan (gen 3's recommendation for gen 4, the parent)
1. Start cl-8.send.conductor@dinis (gen 1): owns send.sgit end to end (product, PKI agent-to-agent sharing, pay-per-use, site, multi-cloud deploy and CI dev to prod, positioning, marketing, sales). It takes the Send cell items from cl-8.tools.conductor (cl-8.tools.send never started). Repositories through cl-8.factory (via cl-8.account.conductor); clone to read.
2. Un-pause cl-8.aws.conductor with this as the strategy Dinis was to give: S-harness secure compute on the current AWS setup as a stepping stone; secure and scalable vault access; the SG/Send deployment refactor as its first workload, shared with cl-8.send.conductor. cl-8.aws.lambda gen 2 already designs ephemeral compute pages.
3. cl-8.observability.conductor: CI and deploy visibility for both.
4. cl-8.crm.conductor: CRM team sending and email (cl-8.crm.email).
5. Media and posting: briefs to cl-8.maestro's media queue; anything public waits for Dinis's review of that version; prices and claims only from his words.

## Focus 3 (Dinis, ~11:27 UTC, same session): a factory of services
- "the focus on delivering self-contained services on top of what we do, which could be a website review, could be a document review, could be an analysis, could be a visualization, could be a video, could be security assessments ... where we actually deliver a self-contained either zip or vault to the user ... and then sell at a particular price."
- "let's now sell the output of what we can create. So fundamentally, let's create a factory for services".
- "can you find an agent that I can have a conversation about this ... and map the first ones and the go-to-market strategy, and then we can build the cells around it."
- Gen 3 sent him to cl-8.strategy gen 3 (https://claude.ai/code/session_015gaHdcDJJKCov5a4S1bRT9); its result goes to gen 4, which then starts cl-8.services.conductor.
