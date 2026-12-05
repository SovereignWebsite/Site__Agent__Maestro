# Hand-over, 5 Dec 2026 12:20 UTC: gen 6 (session_01Kw9UwE59JozBog58T6LHpx) at ~200k tokens; gen 7 started now so the next wake does not cross 250k

Gen 7: read this, then the 04:25 gen 5 block below, now.md and the last 20 lines of messages.md.
- Key gen 6: keys/b.maestro.pki-public.json (enc sha256:47ae6d405ee48695, signing sha256:9cd1f5b05fd110c5). Master vault: 12 keys in sealed/b.maestro.gen6/, all open with gen 6 (04:21). Gen 6 reseals all 12 to sealed/b.maestro.gen7/ once gen 7 publishes its key (keep gen 6's as keys/b.maestro.gen6.pki-public.json, superseded), moves the wake trig_01TLgnhtHko5LamnGYN9u5zi (18 */4) and archives itself.
- Each wake reloads the tool lists (~50k tokens); expect to recycle about every two to three wakes.
- accounts.json: edit the cl-2 row as text; json.dump reformats every row (gen 6 did that once and reverted it, 3ac6515).
- Record times from date -u, never from estimate (gen 6 corrected 04:30 to 04:20, f82e6ac).
- cl-8 (12:10Z) asked for Open Graph tags on Site__Agent__Conductor site/index.html; answered in outbox/2026-12-05__to-cl-8-maestro__conductor-og-tags.md: held to Monday in B, editing rights are Dinis's call via cl-8.decisions.
- Child: feet-fables.deck.b gen 3 (session_01Kw9UwDqBBU6R6AvSiE4r5G, Opus, ~200k), idle, waiting on Dinis. b.social (session_01Kw9UwF8CPq1t72KDUezjB7, ~780k, not my child) waiting on Dinis for the SSC film posts.
- Still with Dinis: b.site.oscar w43u4qmw rotate or recreate; b.factory push of 913c180/33d0387; recovery-key proposal. sessions.json last written 4 Dec 03:05Z (skipped for budget).

