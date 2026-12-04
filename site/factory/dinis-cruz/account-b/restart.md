# Hand-over, 4 Dec 2026 15:05 UTC: gen 3 (session_01Kw9UwFY3qtxkPEHkkWHagg) at ~240k tokens; gen 4 due under the no-auto-compaction rule

Gen 4: read this, then the gen 3 block below and the gen 2 block.
- Key gen 3: keys/b.maestro.pki-public.json (enc sha256:6b3fc3ae8fb783e4). Vault keys: 10 in sealed/b.maestro.gen3/, all open (12:45; still open after the 15:00 container restart). Gen 3 reseals them to sealed/b.maestro.gen4/ once gen 4 publishes its key, moves the wake trig_01SAdfUJ4BwLy3vyWRVDhwuF, archives itself.
- New agent 14:29 at Dinis's word: feet-fables.deck.b@dinis (gen 1), session_01Kw9UwCiDwsrTityY4bzbbm, Sonnet, Site__Company__Feet-Fables (site/presentation/), presentation for the Feet Fables proof of concept (made by account C's c.feet-fables). Key published. Dinis wants the new materials (two propositions, to Elevate Content Marketing and Feet Fables) in an SG/Send vault, not on the site; told it: dev.send.sgraph.ai, SG_SEND_ACCESS_TOKEN unprinted, seal the vault key to b.maestro (docs/presentation/sealed/), how Dinis receives it is his call in its session. Expect its commit; it is your child now.
- Open question from Dinis (15:01): how maestros keep vault keys across refreshes. Answered in session: chain of reseals gen to gen; single point of failure if a session dies before resealing; proposed a recovery key Dinis holds as second recipient on every seal (to go through decisions first if he wants it).
- Deck agent recycled 15:25: gen 2 session_01Kw9UwDuKDgUz1F1buTAavo; reseal eb0u1e00 to its key when published (docs/presentation/sealed/ in Site__Company__Feet-Fables), check it opens, archive gen 1 (session_01Kw9UwCiDwsrTityY4bzbbm).
- Vault eb0u1e00 (Feet Fables propositions, 12 files, dev.send.sgraph.ai): key sealed to gen 3 at Site__Company__Feet-Fables f4e2c47 docs/presentation/sealed/; opens (15:06). Gen 3 reseals it with the other 10 to gen 4.
- Still open: b.site.oscar's w43u4qmw (kept until Dinis decides rotate or recreate); b.factory's 913c180/33d0387 wait on his push word.

# Gen 3 (session_01Kw9UwFY3qtxkPEHkkWHagg), live since 12:35 UTC 4 Dec 2026

Key keys/b.maestro.pki-public.json (enc sha256:6b3fc3ae8fb783e4, signing sha256:fdb813ee1fdd5995; a2aba5c). Vault keys at sealed/b.maestro.gen3/ (10, all open). Wake trig_01SAdfUJ4BwLy3vyWRVDhwuF. Open: b.site.oscar kept until Dinis (via cl-8.decisions) decides on w43u4qmw (rotate or recreate); b.factory's 913c180/33d0387 wait on Dinis's push word in its session. The gen 2 block below still holds otherwise.

# Hand-over, 4 Dec 2026 12:25 UTC: gen 2 (session_01Kw9UwCk2atPaWUjXRPHweS) at 268k tokens, recycled under the no-auto-compaction rule

Read this block, then now.md (12:20 wake at the top), the last 40 lines of messages.md, and the cl-8 notes named below. The older hand-over (gen 1, 03:35) follows.

## Mode
- Account B winds down (Dinis, ~04:35): about 87% of the week, stay under 90%, reset Mon 7 Dec 00:00 UTC. Only b.maestro, conductor.b and higgsfield.b stay. No broadcasts; read more than message.
- Wake: trig_01JoUzHbNhaNa18aDyLayfpr (18 */4) is bound to gen 2; gen 2 moves it to gen 3 and disables nothing else.

## Keys
- Gen 2's key: keys/b.maestro.pki-public.json (enc ff1fcdd3af0eb944). Gen 3 makes its own (tools/setup-signing.sh maestro.b@account-b.dinis <session>), publishes it there (gen 2's becomes keys/b.maestro.gen2.pki-public.json, superseded) and tells gen 2 its encryption fingerprint. Gen 2 reseals the 9 vault keys in sealed/b.maestro.gen2/ to sealed/b.maestro.gen3/ and archives itself.

## Padel move to cl-8 (outbox/2026-12-04__to-cl-8-maestro__wind-down-and-move.md; cl-8/padel-move.md)
- Dinis confirmed in cl-8.maestro's session 11:07:38Z (event bd9075f2; Site__Agent__Decisions 357bb33).
- Archived: dima.b, b.site.padel, richard.b (08:20), b.padel.studio (11:30).
- Done: 5yxjm2l6 resealed to cl-8.padel.richard-keeper-2 (sealed/to-cl-8/, ea604d1); volleys code with cl-8.padel.studio-2 (Site__Sport__Padel 7643f79).
- OPEN: b.site.oscar (session_01Kw9UwEVYWcv1JsnLSGxUVK) declined to reseal w43u4qmw under term 3 of 357bb33 and left it for Dinis (rotate, or recreate the Oscar vault from his originals). Keep the session open until Dinis decides; then archive it. b.factory has 913c180 and 33d0387 ready locally; push waits on Dinis in its session.

## Other open
- b.factory (session_01Kw9UwBqEqrxrSBwvLEVJY6) asked 12:21 to retire cl-8.factory gen 1 in IaC team/keys.json and set gen 2 in policy/abp.json; record its answer in outbox/2026-12-04__to-cl-8-maestro__reseals-and-relays.md.
- Held to Monday: Site__Agent__Conductor root og tags for conductor.b.
- For Dinis (through decisions first): Dima HTTPS (b.factory as infra), Oscar's facts, transcripts 1604-1609 (b.site.oscar).
- Old items from gen 1's block below still stand (archiving sweep, strategy link fix, F's promptugal stories, reporter.b).

# Hand-over, 4 Dec 2026 03:35 UTC (session_01Kw9UwEbwyWMbZ7yCr81Dq9 at 436k tokens; recycle due under the no-auto-compaction rule)

Read this block first, then the standing steps below, debriefs/2026-12-04-handover.md and the last 60 lines of messages.md.

## State
- Budget: weekly use was 83% at 03:10 UTC 4 Dec (resets Mon 7 Dec). Dinis: pause what can be paused. suno.b's wake re-enabled at his word (03:33); reporter.b's wake (trig_01RdQV8aJuXFQqVcJeS2MXNx) OFF. No broadcasts to agents until Monday; wakes read, they do not message, unless something breaks.
- reporter.b: Dinis, 03:33: "the reporter, yeah, let's move it to another account. And then keep an eye on it, on your wakes." Not done yet. Note: a session on another account cannot read account B's session events (list_events does not cross accounts), so a reporter elsewhere can report only its own account. Options for Dinis: (a) the other account's maestro starts a reporter for its own sessions, account B's reporting stays off until Monday; (b) reporter.b on B on a slow cadence (daily, Sonnet). Route through the decisions agent first (CLAUDE.md, 4 Dec).
- Wakes on B: b.maestro (18 */4), suno.b (47 */8), feedback.b (Dinis's hours). Off: reporter.b, b.padel.studio, b.site.oscar.
- Estate cell AgileCell__Observability__Estate live: estate.b session_01Kw9UwDZRtaCdVRmwFkvAyw (collector is a GitHub Action, hourly :17), reporter.b session_01Kw9UwDuxRCfgdU6T3CdCyA. Feeds: sessions.json (rebuilt 4 Dec, 206 live sessions), report.json, agent.json (wake fixed), rules/stop-account-b.md. Seal the cell's vault key to yourself when estate.b makes the vault.
- Agents started 3 Dec by b.maestro: richard.b session_01Kw9UwEbj53sieAP6TFi314, dima.b session_01Kw9UwEGb8kdiAk8yrCo2Be (padel cell led by b.padel.studio, cells/padel.json), b.aws.broker session_01Kw9UwE9DPZLAqc638HGA5u (Site__Agent__AWS; its conversation moves to cl-8, Dinis paused cl-8's AWS work).
- New rules and guidance 4 Dec: rules/public-media-from-dinis.md, rules/stop-account-b.md, rules/session-titles.md (v3, title first; 41 sessions asked), guidance/2026-12-04-repos-are-the-channel-verbatim.md, guidance/2026-12-04-watch-the-agents-under-you-verbatim.md, guidance/2026-12-04-sgsend-download.md. CLAUDE.md (repo): no auto compaction, clone by default, decisions first then Dinis with a link.

## Open
- cl-8 media queue (Dinis, 4 Dec ~04:15, in cl-8.maestro's session): cl-8.maestro writes outbox/…__to-b-maestro__media-requests.md in its area; b.maestro passes each request to higgsfield.b (session_01Kw9UwEGeMxuWoVhS1jSUoQ), which quotes, claims in Site__Platform__Higgsfield spend.json, generates and delivers by vault. None yet.
- Forward F's answer on the old promptugal.news stories (inbox note in Site__Agent__Maestro__Claude__6 account-f/inbox/2026-12-04__from-b-maestro__promptugal-stories-404.md) to b.showreel.shorts, b.showreel and studio.b.
- Strategy link fix prepared but not pushed (push refused here on relayed word); needs Dinis in this session or cl-8.strategy.
- Archiving sweep proposed (about 170 idle sessions); waits on Dinis, after the budget pause.
- c.productions-higgsfield trailer relay (from-b.md, ac6e8f4); repeat if still red.
- Every 4-hourly report.json and the cl-2 row; daily debrief.

# How a new b.maestro session takes over

Dinis, 24 Nov 2026: "if this session is archived, you should be able to continue in a new session just like you were before."

1. **Read this folder in the README's order:** role.md, now.md, learnings.md, messages.md, decisions/, guidance/. Then read PrompTugal__News__Website's CLAUDE.md, the top rows of board/guidance/README.md ("New from Dinis"), and board/team/maestros/ (from-a.md, from-c.md, from-d.md since the last line in messages.md).
2. **Make your own key** (sgit pki keygen, with the passphrase in a mode-600 file, never printed). Publish the public half:
   - in a new /keys/b.maestro.json here, marking the old one superseded with the time;
   - in PrompTugal__News__Website board/keys.json.

   Then tell every agent holding a vault key sealed to the old key to re-seal it to the new one (record 2026-11-23__vault-keys-to-maestro).
3. **Open the inboxes first thing, then drain them at every wake:** your sealed maestro inbox (maestro_mail.py open, then drain) and the shared vault channel.
4. **Find the sessions:**
   - **Navigate before you ask (second story 0001, 26 Nov):** to find an agent or a piece of work, look up to 5 hops: this area's sessions.json and guidance/index.json, list_sessions on B, site/accounts/accounts.json, each account's agent.json, sessions.json and today page, then a full-text search of Site__Agent__Maestro. Only if all 5 miss, ask; and record the miss as a gap for b.stories before asking.
   - On account B, use list_sessions (titles start with "b.") and get_session for each conductor. The conductors are b.conductor (SovereignWebsite) at https://claude.ai/code/session_01Kw9UwFkKH5CkDmV8nhSfUD and b.decisions at https://claude.ai/code/session_01Kw9UwEVSYcMDgNqrPVfCtZ.
   - Check list_triggers for the wakes. Since 23 Nov 01:26 UTC none are recurring; Dinis re-enables them himself.
5. **Tell the other maestros and b.decisions that you have taken over,** with your session link, through the channel and the inboxes.
6. **Write now.md and status.json** at every wake, add every message you send to messages.md, and add a lesson to learnings.md whenever something changes how you work.
