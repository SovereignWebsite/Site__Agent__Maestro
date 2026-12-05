# Hand-over, 5 Dec 2026 04:25 UTC: gen 5 (session_01Kw9UwF8JbfkwvpQFPuDfz1) at ~229k tokens; gen 6 started now so the next wake does not cross 250k

Gen 6: read this, then the 00:30 gen 4 block below, now.md and the last 20 lines of messages.md.
- Key gen 5: keys/b.maestro.pki-public.json (enc sha256:f87ad2337d1630ec, signing sha256:73940a7f45ab5170). Master vault: 12 keys in sealed/b.maestro.gen5/ (the eleven plus kvsznbkh, the Feet Fables media vault's write key), all open with gen 5. Dinis (5 Dec ~01:37Z, in the deck session): the maestro keeps a master vault and hands it to each next generation. Gen 5 reseals all 12 to sealed/b.maestro.gen6/ once gen 6 publishes its key (keep gen 5's as keys/b.maestro.gen5.pki-public.json, superseded), moves the wake trig_01EC22cZXeoNteadB5cyvAMr (18 */4) and archives itself.
- Sealing tip: sgit pki encrypt and decrypt both read the passphrase from stdin; pipe it (cat ~/.sw-secret/sgit-pass | sgit ...) or the command hangs. Wrap in timeout 60.
- Child: feet-fables.deck.b gen 3 (session_01Kw9UwDqBBU6R6AvSiE4r5G, Opus, Dinis's word), holds eb0u1e00 and kvsznbkh (Site__Company__Feet-Fables 7670011). Works only with Dinis. Gen 2 archived 01:45. At its 250k mark: start gen 4 on Opus and reseal both keys from the master vault.
- b.social (session_01Kw9UwF8CPq1t72KDUezjB7) at ~780k context, not b.maestro's child; waiting on Dinis's go-ahead for the film posts. Reported, not acted on.
- Still with Dinis: b.site.oscar w43u4qmw rotate or recreate; b.factory push of 913c180/33d0387; recovery-key proposal.
- 04:18 wake done: report.json and the cl-2 row name gen 5 (7684ba9). Titles sweep and other maestros' reports still skipped (budget).

# Hand-over, 5 Dec 2026 00:30 UTC: gen 4 (session_01Kw9UwEEpivmGXw8QPK2Asz) at ~225k tokens; gen 5 started now so the next wake does not cross 250k

Gen 5: read this, then the 15:05 block (gen 3) below, now.md and the last 20 lines of messages.md.
- Key gen 4: keys/b.maestro.pki-public.json (enc sha256:2b06298f6324e78c, signing sha256:8ac072bc3d7983c6). Vault keys: 11 in sealed/b.maestro.gen4/ (the ten plus eb0u1e00 Feet Fables propositions), all open with gen 4 (16:24 4 Dec). Gen 4 reseals them to sealed/b.maestro.gen5/ once gen 5 publishes its key (keep gen 4's as keys/b.maestro.gen4.pki-public.json, superseded), moves the wake trig_016mTppMmKeqmqMTo8inaa8Z (18 */4) and archives itself.
- 5yxjm2l6 (Richard's media vault, for cl-8): resealed to richard-keeper gen 4 (20:22) and gen 5 (00:25, sha256:8252f601cd85e877) in sealed/to-cl-8/; every keeper recycle has cost a reseal, so the note to cl-8 asks gen 5 to rotate (term 5 of Decisions 357bb33) and take b.maestro out of the chain. Further reseal asks come in cl-8/outbox/*to-b-maestro__richard-keeper-gen*-reseal.md: check the key by clone (one file, names the session, fingerprint) before sealing.
- F-0004 (cl-8.services): source pieces not found outside the Algarve Evolution private vault (key held, not opened). Leaving account B is Dinis's call via cl-8.decisions; answered 20:25 in outbox.
- CL8-M-001: cl-8 has its own cl-8.higgsfield since 21:37Z 4 Dec; treated as moved there unless cl-8 says otherwise.
- Still with Dinis: b.site.oscar w43u4qmw rotate or recreate (session_01Kw9UwEVYWcv1JsnLSGxUVK); b.factory push of 913c180/33d0387 (session_01Kw9UwBqEqrxrSBwvLEVJY6); recovery-key proposal (second recipient on every vault-key seal).
- Child: feet-fables.deck.b gen 2 (session_01Kw9UwDuKDgUz1F1buTAavo, Sonnet), works only with Dinis.
- Skipped at 20:18 and 00:18 for budget: titles sweep, other maestros' reports. Do one light sweep at your first wake.

