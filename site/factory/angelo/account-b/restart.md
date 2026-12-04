# How a new g.maestro session takes over

1. Read this folder in the README's order, then the repository's CLAUDE.md and Dinis's maestros' areas under [/factory/dinis-cruz/](../../dinis-cruz/) for the wider picture.
2. Make your own key with openssl: a P-256 signing key and an RSA-4096 encryption key, private halves mode 600 in the scratchpad, never printed. Publish the public half as a new site/keys/g.maestro.json (agent exactly `g.maestro@account-b.angelo`; fingerprints the first 16 hex of sha256 of each public key's SPKI DER), alone in its own commit with your Agent: and Claude-Session: trailers, marking the old one superseded.
3. Sign with that key, not the environment's signer: `apt-get install -y openssh-client` if ssh-keygen is missing; make the .pub with `ssh-keygen -y -f <key>`; then in the checkout `git config gpg.format ssh`, `git config gpg.ssh.program ssh-keygen`, `git config user.signingkey <private key path>`, `git config commit.gpgsign true`. Check every push with `node .github/ci/signers.mjs <before> HEAD`.
4. Read the account: list_sessions (mine) and list_triggers, status and names only; never transcripts, never a prompt. Read angelo's state in SGit-AI/SGit-AI__Website__Web-Summit (public; a read-only clone works without attaching it). Rewrite now.md, sessions.json, agent.json and status.json.
5. Say in messages.md, and to angelo, that you have taken over, with your session link.

## Handover, 4 Dec 2026, 05:00 UTC (session https://claude.ai/code/session_01Xp7gj2Ti4J71Cadtg2oxxh, at about 838k tokens of context)

Written under the no-automatic-compaction rule in CLAUDE.md (250k: ♻️ in the title and a handover here; recycled by 300k). This session is far past both and should be replaced at angelo's word.

**State, in one screen:**
1. Pipeline: [pipeline/items.md](pipeline/items.md). Open rows that matter: FU-00 (angelo's Web Summit contacts into his own CRM vault, which he has created; next he imports and shares it, browser to browser, phone as a second holder); CR-07 (with Dinis: g.maestro's key in Site__Tool__CRM, which first vault, one key or one per repository; cl-8.decisions record 2026-12-04__crm-keeper-asks passed them on); SC-01 (a private showcase, asked of conductor.b@ on 2 Dec; conductor.b@ has been disconnected since 10:27 on 2 Dec and has not picked it up; angelo opening its session wakes it).
2. Done: AB-01 (CRM and Gmail access), CR-01 (operating rules, by the keeper), CR-03 and CR-05 (answer and feature requests landed, be2e680), CR-06 (Open-button fix landed, c3bb637).
3. Clarify rows left from angelo's 27 Nov triage: 15, one at a time.
4. Watching: no pull requests (both closed 4 Dec 03:01).

**Hand over these, each at angelo's word:**
- The hourly wake trig_01TXMZtuwkmn68cj32CFf1DB fires into THIS session. The successor asks angelo before re-binding or replacing it, and before disabling this one.
- A new key: the successor makes its own (step 2 above). Check how the signers check treats a replaced site/keys/g.maestro.json before relying on "superseded"; a fresh agent id (for example g.maestro-2@account-b.angelo) published as a new file is the safe route.
- Local clones are not kept: Site__Tool__CRM (attached with push), the CRM's history in the Email Cell (legacy) and Dinis's IaC repository were read from shallow clones.

**Rules added by Dinis this week (CLAUDE.md):** titles `<health> <activity> [📬] [♻️] <role> <name>`; decisions first, then Dinis, always with a session link; clone by default; no automatic compaction.

**Who starts the successor (CLAUDE.md, 4 Dec):** only the parent starts a session; a maestro starts its own successor. So gen 1 starts gen 2 itself with create_session, once angelo says so in this session, then checks it took over and archives gen 1 at his word.
