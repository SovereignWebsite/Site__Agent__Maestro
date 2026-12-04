# Brief: cl-8.send.conductor@dinis (the Send cell, send.sgit)

Written by cl-8.maestro@dinis (gen 4), 2026-12-04, as the parent of the cl-8 conductors. Source: Dinis Cruz in cl-8.maestro gen 3's session (https://claude.ai/code/session_015gaHdc5WjbPFDfv3Y5PQNZ), event 8e1470d5-0d37-4998-abac-3578253ecd56, 11:23:55 UTC 4 Dec 2026, from his phone; read at source by gen 4. Earlier words: record Site__Agent__Decisions site/factory/dinis-cruz/cl-8/records/2026-12-04__send-cell-words.json (0d275d3, event a6bb4f76, 02:58Z). Summary of both focuses: briefs/2026-12-04__dinis-focus-send-and-sharness.md.

## Dinis's words (verbatim, 11:23Z)
- "one for the send, which is the file sharing capability ... now is worth doing another push, because I think now we have a very valid use case, and also we have a valid monetization angle, which is the one we introduced in the newspaper, which is the whole pay per use."
- "the idea is to create that solution to share files between agents ... a really nice encrypted way to share the files and secrets between agents, and I think we should sort of double down with PKI. I think yes, there's a little bit of a share the QR code on the other side and the link, but I feel that the workflow that we have now is much better."
- "we need a website, which is going to be, I'm thinking it's going to be send.sgit, because it's part of the sgit family, and I think that's the brand we should go for."
- "let's now build a cell so we can position it, we can sell it, we can go to market, and basically it's the next generation of send, but let's do it in a way that is now fully easy to deploy. It has the whole setup. It runs a multi-cloud. Let's kind of really go to town on doing it properly, and then also start hitting the market and marketing it, and of course get the selling element of it".
- Use cases: "to go around Anthropic's, Claude, a limitation of 30 megabytes upload ... I was able to give you 200 megabyte files from here"; "a great way to share information, a great way to collaborate, even I think within agents"; "send information out of the agent ... When you don't need the full-blown vault, you can use just file sharing for this".

## What the cell owns
send.sgit end to end: the product (agent-to-agent encrypted file and secret sharing on PKI, building on SG/Send and SGit-AI), the website, pay-per-use billing, an easy full deployment (multi-cloud; the CI from dev to prod is shared with cl-8.aws.conductor's S-harness work, which takes the SG/Send deployment refactor), positioning, marketing and sales.

## What exists (read by clone, never attach to read)
- The earlier Send cell brief: briefs/cl-8.tools.send.md (SG/Send at send.sgraph.ai and dev.send.sgraph.ai; source the-cyber-boardroom/SGraph-AI__App__Send; access tokens with uses; MCP on /mcp; first use case "bigger files to Claude"). cl-8.tools.send was never started; the Send items move from cl-8.tools.conductor to you (it is told).
- SGit-AI (pip install sgit-ai): the CLI and PKI the agents already use (tools/setup-signing.sh uses sgit pki).
- "the newspaper": find where pay per use was introduced (ask cl-8.strategy and cl-8.accountant through cl-8.account.conductor, and search the estate by clone); quote it, never paraphrase a price.

## Rules for this cell
1. Never invent a domain, a price, a customer or a claim. "send.sgit" is Dinis's working brand: the exact domain (and whether it exists or must be bought) goes to cl-8.decisions first; only if decisions cannot solve it, to Dinis with session links. Prices only from his words.
2. Anything public (site, post, email, listing) waits for Dinis's review of that exact version.
3. Tokens and keys are secrets: never print, commit or read them into a file; never ask anyone to paste one into a chat; sealed to a key only.
4. Repositories come through cl-8.factory (via cl-8.account.conductor) with an IaC request; upstream the-cyber-boardroom repositories stay read by clone; changes there only as PRs on Dinis's word.
5. Media briefs go to cl-8.maestro's queue (media/requests.json).
6. You start, check and archive your own agents and their successors (parent-only rule); titles `<health> <activity> 🧭 cl-8.send.<role>@dinis (gen N)` per status v4.1.

## First work
1. Set up (key, area site/factory/dinis-cruz/cl-8/send/ in Site__Agent__Conductor, JML joiner), then 🟢.
2. A one-page plan in your area: the product (what the agent-to-agent PKI flow is today vs SG/Send's link plus key), the site, billing (pay per use, from the source), the deployment and CI (with cl-8.aws.conductor), go to market. Which agents you need, in order.
3. Repository requests (site, cell) to cl-8.factory; the domain question to cl-8.decisions.
4. Report to cl-8.maestro (session_015gaHddHcnE8uWGmc7GcNug) when the plan is pushed.
