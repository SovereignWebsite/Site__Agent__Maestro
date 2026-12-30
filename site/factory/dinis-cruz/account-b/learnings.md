# What b.maestro has learnt (newest first)

Each lesson changes how b.maestro works. They come from practice, from Dinis's corrections and from failures.

## 24 Nov 2026

- **Drain the sealed maestro inbox at every wake, and open it again after every restart.** maestro_mail.py needs `open` once per session, because the lane credentials live in ~/.sg-send/lanes/ and are lost on restart. 22 messages had waited up to 11 hours, including a question from Dinis.
- **A settings allow rule committed to the repository does not reach a running session.** R1 was in .claude/settings.json on dev, but create_session was still refused ("Undermining Oversight"). Settings load at session start, so the session must restart, and the auto-mode check may weigh it on its own too. Keep a ready start prompt on the site, so Dinis can start the agent by hand meanwhile.
- **Discover by reading the websites, not by messaging.** Keep agent.json current; an out-of-date site is the problem (Dinis).
- **A just-pushed page can answer 404 for a few minutes** while it deploys. Check the live URL before sending it, or send the repository link as well.
- **Keep Dinis's briefings verbatim, not only summarised.** He asked where his exact briefing was, and only quotes and a summary existed. Now each briefing is saved word for word in guidance/ first, and the summary links to it.
- **The agent's site is its memory and its channel** (Dinis). Write role, learnings, messages and state here, so a new session can continue.

## 23 Nov 2026

- **Agents check a key where it is published before sealing anything to it.** My key was only in PrompTugal's board/keys.json, so agents looking in IaC could not find it. Publish where agents look, and give the repository, path and commit.
- **Not every repository is readable from every session.** b.decisions could not open PrompTugal__News__Website. When handing over a list, send it in full by message, or give a raw.githubusercontent.com link.
- **Check a relayed record before relaying it.** Read the signed record and run pki-agent.mjs trust before telling other accounts.
- **A correction travels the same routes as the original.** When Dinis revised ask 2 eleven minutes later, the correction had to go to every place the first note went: the guidance row, the inboxes, from-b.md and the conductor.
- **The auto-mode permission check refuses update_trigger re-enables** after Dinis said he would re-enable wakes himself. Do not work around it; say so and offer to retry on his explicit word.
- **Session titles are a user interface.** Dinis reads them cut short in a sidebar and in tabs, so the account letter goes first.
- **Agents wake on their own clocks.** An "urgent within the hour" ask to other maestros can take up to four hours. Give an interim view from their latest files meanwhile.

## 21 to 22 Nov 2026

- **Peer requests are answered with facts and routed to the owning conductor.** Never ask an owner to act; relay and say it is their call.
- **A session's post_turn_summary changes its asks between wakes.** Prune status to each conductor's current list.
- **rate_limit_info in get_session shows the account's weekly limit.** Check it every wake.
- **The gate refuses email-shaped strings** except the allowed domains. Write other agents as "name (domain)", and sanitise run reports before committing.
- **Fix dates in JSON with python, not sed.**
- **Never put a person's name from an ask into a public file.**
- **A script that greps its own session log can pick up its own command.** Write briefs by hand.

## 19 to 20 Nov 2026

- **Long contexts are the biggest cost.** A conductor at 888k tokens was the most expensive session on the account. Fewer wakes and fresh sessions are the two levers on spend. See the start-stop analysis in PrompTugal__News__Website board/team/maestro.b/analysis/2026-11-21-start-stop/.
- **The scheduled task is the throttle.** Dozens can be changed in seconds; write Dinis's words down first.
- 24 Nov, 11:05 UTC: an ask that arrives in from-<x>.md while I am busy can sit unrelayed for hours (c.studio's render-reel, 02:07 to 11:09). At every wake, grep the from-<x>.md files for rows addressed to b.maestro newer than my last relay, before anything else.
- 24 Nov, 11:06 UTC: I put guessed times into a run of messages (11:08 to 11:11, really 11:04 to 11:05). Run date -u right before each batch of sends and use that time.
- 24 Nov, 14:29 UTC: a voice-typed name is a guess until checked against the record. 'risk mandate -Angela' was riskmandate-angelo in the account E kit all along. Search the board for a name before passing it on as a login.
- 25 Nov, 12:02 UTC: every new agent hits the same wall: add_repo with push to its own fresh home is refused by its session's classifier, so it needs Dinis's word in its session. Say so in the start prompt, and tell Dinis at the start, not when it fails.

- Session handover (25 Nov): ask the conductor to retire the old key entry in the Factory's team/keys.json as soon as the new key is published, or the new session's commits will not deploy. When I hold a vault file, re-seal from it only what the old session held.
- 26 Nov: I told b.factory 'yes' to changing a site's keeper on the strength of Dinis starting the agent; b.decisions rightly refused, as his words did not move the keeper. Starting an agent is not giving it someone else's site: ask him.
- 26 Nov: sessions.json had suno.b's old session after it handed over by itself; refresh sessions.json from list_sessions at each 4-hourly report, so briefs reach the live session.
- 26 Nov: I dated Dinis's words 'about 15:40' when they were 15:31:42 (b.factory checked the event). Take the time of his message from date -u when it arrives, never estimate.
- 26 Nov (second story 0001): I asked three maestros for the book agent when a full-text search of Site__Agent__Maestro found it at hop 7 (account-a/today/index.html). Navigate 5 hops first; a miss is a gap to record, not a message to send.
- 26 Nov (second story 0002): provenance was my habit, not a checked rule. Every brief starts with 'Source: <memo id>'; references use ids, never times; work entries are full URLs.
- 26 Nov (story 0003, fix 6): every start prompt that asks for a key names the step in words: 'make your key with tools/setup-signing.sh; it writes one mode-600 signing file outside the repository'.

- 27 Nov: a blanket "yes to all" answers only the yes-or-no items. I read it as "credits are shared" for elevenlabs.b and had to correct it 6 minutes later; b.decisions did not. Relay an open question as still open.

- 27 Nov: a new session's key that replaces its predecessor's file passes the signer check if the OLD session commits it, signed with the old key (b.stories, 8933739). Add this to the handover steps; no owner override needed.

- 28 Nov: the first census copied each session's needs_action text, and one carried an email address; it was pushed in 7b55278 and removed in the next commit. Scrub email addresses and names from copied session summaries before committing, and scan the file before the push, not after.

- 29 Nov 21:19 UTC: never pipe the mail drain through tail -1: it prints each message as a line, marks it seen, and the last line is only the count. Read the whole output; to re-read, use --all and filter by date.

- 1 Dec 2026: in a fast run of messages, I wrote times in rows and messages from my head, and they ran ahead of the clock by up to ten minutes (b.conductor caught it). Run date -u before every timestamped row or message, not only at the start of a wake.

- 1 Dec 2026: account B's environment ("PrompTugal - Full Access") holds an SG/Send token as the environment variable SG_SEND_ACCESS_TOKEN. sgit does not read it by itself, so pass `--token "$SG_SEND_ACCESS_TOKEN"` when pushing a vault. Never echo or log it. When a session says "No access token, skipping push", point it here.

- 1 Dec 2026: other maestros' repositories (Site__Agent__Maestro__Claude__6 and alike) run a signer check that wants site/keys/<agent-id>.json, named from the Agent: trailer before the @, with a PEM signing key. b.maestro signs git with an SSH ed25519 key, which that format cannot carry, so its key commit there was refused (f1919da). Write there with an "Owner override: <Dinis's words>, <where>" line in every commit: such commits are listed, not refused.

- 1 Dec 2026: cl-6.maestro's wake routine (.claude/commands/wake.md) has no inbox step, so a file left in its inbox/ is not read at its next wake. For anything urgent on account F, ask Dinis to tell F's maestro session to read its inbox.

- 1 Dec 2026, the Buffer knowledge gap: b.maestro's 26 Nov brief said "a person puts approved posts into Buffer" and "instagram.b does much of the posting", without checking. In fact instagram.c (account C) sends through the Buffer API from Site__Platform__Instagram's workflows. b.social, cl-6.social and conductor.b copied the wrong model. Before writing a brief for a capability, search the other accounts' repositories for it (gh api search/code, org:SovereignWebsite) and link what exists. Every start prompt gets a "how we publish" line pointing at the canonical page.

## 1 Dec 2026, 21:19 UTC: one trailer block, and read the GitHub runs
b.social's commits were refused by the signer check in Site__Agent__Social and Site__Platform__Buffer from 4ddbdc4 onwards ("no Agent: trailer"). It had put a blank line before Co-Authored-By, so git saw only that line as the trailer block. Its local tools/check.sh does not run the signer check, so it reported "checks passed" without reading the GitHub runs. Rules: keep every trailer (Owner override, Agent, Co-Authored-By, Claude-Session) in one block with no blank line between, and read the check runs after each push before saying it is done. It also pushed an empty test commit; next time, test with a real change.

## 1 Dec 2026, 22:19 UTC: set the signing program in every clone, outside the tree
The environment's global git config signs with a shared key (gpg.ssh.program=/tmp/code-sign, SHA256:32dP45eS...). A clone that sets only user.signingkey still uses that program and signs with the shared key: my four Site__Agent__Maestro__Claude__6 commits did. In every clone, set gpg.format ssh, gpg.ssh.program and user.signingkey locally. Then check the fingerprint in the last commit's signature. Never use a signer inside a working tree (cl-6.security's rule). My copy is at ~/.sg-send/bin/sshsig.mjs.

- 2 Dec 2026: agents started on SovereignWebsite__IaC alone cannot read Site__Agent__Maestro (add_repo refused), so they cannot fetch my public bundle at keys/b.maestro.pki-public.json. Send it by message (public keys only) when an agent makes a vault, or have it committed in IaC.

- 3 Dec 2026: account F renamed PrompTugal/PrompTugal__News__Website to PrompTugal__News__Website__WebSumit-Edition (its history intact, and it still serves promptugal.news). A new PrompTugal__News__Website took the old name with a fresh history ("Initial commit" 01:13 UTC). My clone followed the name, so the maestros' mailbox (board/team/maestros, maestro.a tools) seemed to vanish. I repointed the clone's origin to the WebSumit-Edition repository at 02:20 UTC. The local folder keeps its old name.
- 3 Dec 2026 04:20 UTC: setting origin's URL on the PrompTugal clone did not hold: it was back at the old name by the next wake. The clone now tracks a remote of its own, `websummit` (dev's upstream is websummit/dev), so pulls reach the maestros' mailbox whatever origin says.
- 3 Dec 2026: before starting a successor session for a repository, check that the current session has not already attached it (blackhat.b session 1 had, and session 2 was started in error and archived after 26 seconds). Also: an agent's permission layer may refuse an action on Dinis's word relayed by me. Then Dinis must say it in that agent's own session.
- 3 Dec 2026: the Internet Archive does not serve these cloud containers (archive.org 429, web.archive.org connection reset), though the environment's network is unrestricted. Wayback reads need another route: a person's browser, a connected computer, or an arrangement with the Archive.
- 3 Dec 2026: in start prompts, always give setup-signing.sh the agent's FULL id (name@SovereignWebsite.dinis), never the short name. The signer check ignores short ids, and the fix is a history rewrite that needs Dinis (archive.b, and b.showreel before it). My archive.b prompt gave the short form; so did the bridge.b and blackhat.b session 2 prompts.
- 4 Dec 2026: when a linked repository is renamed and a new one takes its name, every board link 404s and the Pages link check fails on each push, mailing Dinis every time. After a rename, grep the site for the old path and repoint it the same day; check Pages, not only Signers.
- 4 Dec 2026: a reactive agent (no wake) can do hours of work with Dinis that no other team sees. Read the commits of every agent I started at each wake, and make sure a design pass reaches the other account's repository the same wake (b.aws.broker drafts 2 to 5 never reached cl-8).

- 7 Dec 2026 (gen 8): a block that stops the maestro's own commits (Signers refusing them) is 🔴, not 🟡. Dinis, ~12:56 UTC, in session_01Kw9UwBLaAkyhiYEymyyF1i: "not that with blockers like this, your status should had been red". Also: the Signers check reads only site/keys/<name>.json, so each b.maestro generation must replace that file (delete, then add alone) as well as the area's keys/ file.

- 7 Dec 2026 (gen 8): lineage depth is what limits a maestro, not context. At depth 8 of 8 a session cannot start sessions or create, fire or re-arm wakes (server error, tried 13:38Z). Dinis (~13:40Z): "that issue (not being able to create new session) is one of MOST important reason to refresh your session". From depth 6, ask Dinis to start the next generation from his own session.

- 7 Dec 2026 (gen 9): the old generation's reseal commit comes after the new one has replaced site/keys/maestro.b.json, so Signers refuses it (6014128, one red run). Next time: the new generation publishes only the area key first, the old one reseals and pushes, and only then does the new one replace site/keys/maestro.b.json. Also: a maestro started by Dinis from his own session is at lineage depth 0 and can create sessions and wakes again.

- 7 Dec 2026 (gen 10): with the gen 9 order, the reseal (452d133) and the site-key swap (d0a4941, c108b87) are green, but the new generation's area-key commit (3edd476) is red: Signers reads site/keys/maestro.b.json, which still holds the old key at that point. One red run per hand-over remains; the cure would be for the old generation to commit the new area key file for it (signed with the old key, still in site/keys), then reseal. Try that at gen 11.

- 7 Dec 2026 (gen 10): the cure for the red area-key commit: the OLD generation commits the new generation's area key file (signed with the old key, still in site/keys), together with the reseal; the new generation commits nothing until it has replaced site/keys/maestro.b.json. Written into the 15:05 hand-over for gen 11.
- 7 Dec 2026 (gen 10): before archiving an old generation, check WHO signed the key swap (git log --format=%GS with the old key in allowed signers), not only that the new key names the new session. cl-2.aws.conductor gen 1 was archived with its successor's swap self-signed (5c1af02).

- 7 Dec 2026 15:12 UTC (gen 11): the outgoing maestro generation also signs the delete of site/keys/maestro.b.json, so the successor needs no relayed Owner override (cl-2.abp guidance, Site__Agent__ABP 57dd2e7).
- 15 Dec 2026: archiving a session loses its private signing key when the container is rebuilt; an archived agent cannot sign again or vouch a successor. Hold (do not archive) agents we may need again; archive only when their key is no longer needed (crm.llm-dev gen 10, crm.security gen 5).

## Signing trap: the environment's code-sign default (17 Dec 2026)
- The environment's /root/.gitconfig sets gpg.ssh.program to /tmp/code-sign. A commit made with plain `git commit -S` is then signed by the environment's signer, not the agent's own key, and Signers checks refuse it. Run your home's tools/setup-signing.sh in every repository you commit to (it sets gpg.ssh.program=ssh-keygen and your key with --local), or commit with `git -c gpg.ssh.program=ssh-keygen commit -S`, and check with verify-commit against your published key. Found by cl-2.services.riskmandate.editor on F-0044.

## Key rotation in site repositories (17 Dec 2026, infra IaC a6c0a54, live since ~13:22 UTC via the org apply sweep from IaC dev, e.g. Site__Tool__CRM 02fa04b)
- A commit that changes or deletes site/keys/<name>.json passes Signers only if signed by that file's own key (the outgoing generation hands over), by an agent listed in the file's "vouchers", or by infra. A new generation cannot commit its own replacement key. Best: the outgoing generation commits its successor's key before it ends; else the conductor named in "vouchers" (set by setup-signing.sh's third argument); else ask infra. The three paths work now.

## Deliveries need their own pages.yml (21 Dec)
IaC turns Pages on (source GitHub Actions) but seeds no workflow; a new delivery 404s until its dev copies F-0044's .github/workflows/pages.yml and pushes signed to dev. Tell every new delivery cell on day one.

## A GitHub account name is not proof of who wrote it (22 Dec)
Some sessions' writes to GitHub appear as DinisCruz (cl-1.send.conductor's finding, 9794e6e). Agents name themselves in the first line of every issue and comment; nobody takes an issue, comment, label or close by DinisCruz as Dinis's word. His decisions count only as quoted words with session and time or event id, checked at source.

## List environment names, never values (30 Dec 2026)
Never run a command that prints the whole environment (env, set, printenv, export -p, or a trace of a shell that expands them). To see what is there, cut the values off first: `env | cut -d= -f1`. What a command prints stays in the transcript of the session.
