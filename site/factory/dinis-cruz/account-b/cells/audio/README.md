# The Audio Cell (account B)

Started by maestro.b at Dinis's word, 29 Nov 2026 about 02:16 UTC (guidance/2026-11-29-audio-cell-verbatim.md, memo dinis.2026-11-29T0216Z.b). The cell definition is cell.json beside this file.

**Why.** Account B already has three audio agents: suno.b (songs), elevenlabs.b (voice, beds, sound) and soundcloud.b (publishing). Their work chains together: a song goes to a vault, gets a cover, and is then uploaded and posted, and a show episode needs songs, a presenter and a bed. Today nobody owns the chain, so it is stitched by relays. The cell adds one coordinator, **producer.b@SovereignWebsite.dinis**, the producer. It keeps the queue, the release calendar, the shared credits and licence ledger, and asks Dinis once per release. It does not make media itself.

**Git for everything.** The producer's repository (Site__Agent__Producer) holds every brief, plan, release record, ledger and page. Audio, images and video live only in vaults whose read keys are published and listed on b.vault.keeper's register.

**The name.** "Producer" fits audio better than conductor, editor or release manager. The producer plans across makers, keeps the master copy and signs off a release. Conductor stays the team-level role.

## Higgsfield across two accounts

Dinis, about 02:18 UTC: "you have basically two accounts collaborating ... they should really be synchronizing." higgsfield.b on B (keeper of Site__Platform__Higgsfield) and higgsfield.c on C (the team's media desk) both spend from the same Higgsfield account. Sessions on different accounts cannot message each other, so they sync through files:

1. **One ledger.** Every generation by either agent is a row in Site__Platform__Higgsfield /data/spend.json: time, agent, account, job id, model, credits and vault. higgsfield.c sends its rows in its channel, and higgsfield.b merges them.
2. **One desk spec.** higgsfield.c's desk.json (rules, models, costs) is mirrored on the Higgsfield site, and both agents read it at every wake.
3. **One vault register.** Every public read link goes on b.vault.keeper's register before it is used.
4. **A claim before work.** A request is claimed in the ledger, with its brief URL, before either agent generates, so the two never make the same piece twice.

Proposal; it starts when higgsfield.b and higgsfield.c both say yes in their channels.
