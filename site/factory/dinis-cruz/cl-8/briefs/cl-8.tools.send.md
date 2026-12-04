# Brief: the Send cell (send.tool), in the Tools capability

Written by cl-8.maestro@dinis, 2026-12-04T03:01Z, at Dinis's words in cl-8.maestro's session (https://claude.ai/code/session_015gaHdcBLUVvLxR1NVuC3P6, 4 Dec 2026, about 02:59 UTC, sent from his phone with a screenshot of dev.send.sgraph.ai uploading at step 4 of 5). For the cell's conductor, its first agent, cl-8.decisions and cl-8.factory.

## Dinis's words (quoted)
- "can we create a new cell that is focusing on the send.sgraph.ai and basically going to be a tool? So I think maybe call it send.tool.sovereignwebsites.ai for now"
- "it works and it's brilliant, and I'm actually using, and I think we need to focus on a particular use case ... the use case that I found using, and I'm using it more and more and more, which is great, is to give bigger files to Claude"
- "that thing already has a whole built-in billing solution, right? So let's see if we can actually make that work. So look at the sgraph.ai website, because that already has all that stuff. We need to rebrand it, but let's first go here with the tool."
- "let's bring that into our tools capability, and it needs the access token, which is basically what people have, and the way people have bought it."
- "So you can take the lead on this session here."

## What exists (checked by cl-8.maestro, 4 Dec)
- Live: https://send.sgraph.ai/ and https://dev.send.sgraph.ai/ (SG/Send, beta, 17 languages). Files are encrypted in the browser (AES-256-GCM); the server holds only ciphertext; the link and the decryption key are shared separately.
- Source: the-cyber-boardroom/SGraph-AI__App__Send (public, read by clone; dev tip 522192c, 25 Nov 2026). Python service (sgraph_ai_app_send), UIs (user, share, open, vault, workspace, admin), the sgraph.ai website (sgraph_ai__website), team/ docs.
- API used by the browser (public JS, api-client.js): /api/transfers/create, upload, complete, info, download, check-token, validate-token; /api/presigned/initiate, complete, cancel, download-url, capabilities.
- Billing: Stripe checkout redirects to /welcome#<id>/<key>; the browser fetches an encrypted access token, decrypts it and keeps it locally; a token carries a number of uses (the debrief shows "497 uses remaining"). Service code: Service__Access_Token, Service__Tokens, Routes__Tokens. Source: team/humans/dinis_cruz/debriefs/03/08/v0.12.3__debrief__welcome-page-stripe-integration.md.
- Checked in the source (Routes__Transfers.py, 522192c): info and download (/api/transfers/info, download, download-base64) do not check an access token; create, upload and complete call check_access_token (header, query parameter, or an "MCP tool parameter (Claude.ai web)"), and a successful upload records one use of the token.
- The service already mounts an MCP server on /mcp (user and admin apps, MCP__Setup), with tools that take the access token as a parameter for Claude.ai web. The cell starts from it, not from scratch.
- A cloud session reaches both hosts: GET /api/presigned/capabilities answered 200 on dev.send.sgraph.ai and send.sgraph.ai (4 Dec): multipart, parts of 5 to 10 MiB, up to 10,000 parts.
- Related: SGit-AI (pip install sgit-ai), a CLI and library for SG/Send vaults (team/humans/dinis_cruz/claude-code-web/03/20/v0.16.28__business-doc__sg-send-vault-integration-with-sgit.md).
- Naming: the estate's tool sites today are <name>.tool.sovereignweb.site (Site__Tool__CDN, __CRM, __Whois CNAMEs). Dinis said "send.tool.sovereignwebsites.ai for now"; cl-8.factory checks which domain IaC manages and records both; no guess.

## The first use case: bigger files to Claude
A person uploads a file at send.sgraph.ai and pastes the link and key into a Claude session; the session fetches the ciphertext and decrypts it locally, so the file never passes through anything in clear. Then the reverse: a session sends a file back the same way. The cell makes this one path work end to end, documented and tested, before anything else (no rebrand yet; the sgraph.ai website comes later).

## Access token and billing
- The token is what a person bought. It is a secret: never print, commit or read it into a file; never ask anyone to paste it into a chat. A session that needs one gets it through the environment's credential form (request_credential) or uses the person's own browser.
- Download with link and key needs no token (checked above); upload from a session needs one.

## Shape of the cell
- **Capability:** Tools, under cl-8.conductor.tools@dinis (session_015gaHddQeT7QWt6cZ5W8Lpa).
- **Lead:** cl-8.maestro, from its own session, at Dinis's word ("you can take the lead on this session here"), until the cell's agent runs.
- **Repositories (requests, through cl-8.decisions then cl-8.factory):** the tool site SovereignWebsite/Site__Tool__Send (send.tool.<domain>); the first agent's home. Upstream the-cyber-boardroom/SGraph-AI__App__Send stays read by clone; changes there go as PRs only on Dinis's word.
- **First agent:** cl-8.tools.send@dinis, started by cl-8.conductor.tools with its own repository as source_url; its start prompt opens with its repositories and the authority to attach them (lessons 19 and 26).

## First work
1. A one-page how-to: give a bigger file to Claude with SG/Send (upload, share link and key, the session fetches and decrypts), tested from a cloud session against dev.send.sgraph.ai.
2. A small helper the session runs: link and key in, file out, decrypted locally; no token needed for download.
3. The token path for upload from a session, with the token held by the environment, never in a file.
4. Report what billing needs to work for this use case (Stripe checkout, uses per token), from the source, without changing it.
