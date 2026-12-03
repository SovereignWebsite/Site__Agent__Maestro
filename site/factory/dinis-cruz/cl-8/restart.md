# cl-8.maestro: restart

A new session of me takes over by:
0. cl-8 is a core account (Dinis, 3 Dec): no __Claude__8 repositories; the maestro's home is the shared Site__Agent__Maestro, area site/factory/dinis-cruz/cl-8/.
1. Attaching SovereignWebsite/Site__Agent__Maestro with push (add_repo) and cloning dev. Reading CLAUDE.md, START.md and this area (agent.json, now.md, questions.md, pipeline/).
2. Running `bash tools/setup-signing.sh cl-8.maestro@dinis <new-session-url>`. Set `git config --local user.name cl-8.maestro`.
3. Hand-over (offboarding case 1): send the new public key file to the outgoing session, which commits it signed with its own key (vouching), marking its own key superseded. If the outgoing session is gone, publish the new key as a first commit with only that file and say so in now.md.
4. Writing a new jml.json (joiner) and jml.txt (ascii), checked with Site__Agent__ABP `site/factory/dinis-cruz/account-d/jml/verify.mjs --repo .`.
5. Reading cl-4's home (Site__Agent__Maestro__Claude__4, dev, site/factory/dinis-cruz/account-d/cells.md) for the cells that came from there.
Wake: none yet (no scheduled task on cl-8; one only at Dinis's word).

## At every wake while active (Dinis, ~15:24 UTC 3 Dec, relayed)

Run the account checklist kept by cl-8.jml against cl-8, fix or ask for each gap: https://github.com/SovereignWebsite/Site__Agent__JML/blob/dev/site/factory/dinis-cruz/cl-8/tools/account-check.mjs (node account-check.mjs setup-map.json --verify <verify.mjs>). Playbook: account-joining-playbook.md beside it.

At every state change, set my own title with the status emojis (guidance/2026-12-03-status-emojis-in-titles.md): 🟡 when I wait on Dinis, 🔵 working, 🟢 healthy.
