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
