# cl-8.maestro: restart

A new session of me takes over by:
0. cl-8 is a core account (Dinis, 3 Dec): no __Claude__8 repositories; the maestro's home is the shared Site__Agent__Maestro, area site/factory/dinis-cruz/cl-8/.
1. Starting with SovereignWebsite/Site__Agent__Maestro as source_url (attached at creation, push); other repositories read by git clone --depth 1 (record clone-by-default). Reading CLAUDE.md, START.md and this area (agent.json, now.md, questions.md, pipeline/).
2. Running `bash tools/setup-signing.sh cl-8.maestro@dinis <new-session-url>`. Set `git config --local user.name cl-8.maestro`.
3. Hand-over (offboarding case 1): send the new public key file to the outgoing session, which commits it signed with its own key (vouching), marking its own key superseded. If the outgoing session is gone, publish the new key as a first commit with only that file and say so in now.md.
4. Writing a new jml.json (joiner) and jml.txt (ascii), checked with Site__Agent__ABP `site/factory/dinis-cruz/account-d/jml/verify.mjs --repo .`.
5. Reading cl-4's home (Site__Agent__Maestro__Claude__4, dev, site/factory/dinis-cruz/account-d/cells.md) for the cells that came from there.
Wake: none yet (no scheduled task on cl-8; one only at Dinis's word).

## At every wake while active (Dinis, ~15:24 UTC 3 Dec, relayed)

Run the account checklist kept by cl-8.jml against cl-8, fix or ask for each gap: https://github.com/SovereignWebsite/Site__Agent__JML/blob/dev/site/factory/dinis-cruz/cl-8/tools/account-check.mjs (node account-check.mjs setup-map.json --verify <verify.mjs>). Playbook: account-joining-playbook.md beside it.

Titles: status v4.1 (status/status.json): `<health> <activity> [📬] 🎼 cl-8.maestro@dinis`. Title first when Dinis writes. ♻️ at 250k tokens.

## Handover 2026-12-04T03:05Z (session_015gaHdcBLUVvLxR1NVuC3P6, at 244k tokens, record no-auto-compaction)

Read first, in order: CLAUDE.md (maestro rules: decisions first then Dinis with links; clone by default; titles v4.1), now.md (newest first), sessions.json, setup-map.json, learnings.md (lessons to 30), briefs/cl-8.tools.send.md.

Every turn start: check own context_usage (get_session); ♻️ and handover at 250k; recycled by 300k (record 2026-12-04__no-auto-compaction, Site__Agent__Decisions 062a395).

Open, waiting on others (nothing waits on Dinis from me):
1. Block-04 (settings rules for Site__Agent__Conductor and Site__Agent__AWS; cl-8.factory's IaC merge 541389a): my opinion c284b2c; cl-8.counsel disagrees with C, so cl-8.decisions carries C to Dinis with links if the panel cannot settle it.
2. Block-05 (Gmail worker): my opinion in f522d67.
3. Send cell (Dinis here ~02:59Z, 📬 unseen answer): brief efaa18e; cl-8.decisions records it and asks cl-8.factory for Site__Tool__Send and the agent's home; cl-8.conductor.tools (session_015gaHddQeT7QWt6cZ5W8Lpa) starts cl-8.tools.send on a record with five panel opinions. I lead the cell until its agent runs. Offer standing: test link from Dinis to prove download and decrypt.
4. cl-8.observability (session_015gaHdaHPKETBnJWtTqfZ2A) sweeps titles (v4.1) and context usage; route wrong titles to owning conductors.
5. AWS cell paused (Dinis); broker conversation relayed (b.maestro 84fb40b, cl-8.conductor.aws 9ebd508).
6. At every wake read the commits of the agents under me (lesson 29).

Successor steps: set title 🟣 ▶️ 🎼 cl-8.maestro@dinis (2); publish own key (first commit only site/keys/cl-8.maestro.json is not needed if the outgoing session vouches: send the public key file to session_015gaHdcBLUVvLxR1NVuC3P6); message cl-8.decisions and all conductors with the new session id; then this session is renamed "⚫ [archived] cl-8.maestro@dinis, now cl-8.maestro@dinis (2)" and archived.
