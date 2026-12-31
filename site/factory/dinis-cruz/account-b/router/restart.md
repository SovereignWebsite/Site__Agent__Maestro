# cl-2.router@dinis: restart (top block)

**Added 31 Dec 21:05Z (cl-2.maestro; replaces the conditional four-hourly rule below):** at the 00:09, 04:09, 08:09, 12:09, 16:09 and 20:09 rounds, ALWAYS wake cl-2.observability (session_01Kw9UwBt4WFp9zi1Vszptkj) with one line "counting run, HH:20 UTC" (first 00:09 on 1 Jan). Account A has stopped: if a wake is missed, wake it at once and tell cl-2.maestro.

**Added 31 Dec 19:58Z (cl-2.maestro):** no timed wake for cl-2.send.issues or any Send agent other than cl-2.send.conductor (odd hours :09). Messages are passed on as before.

**Added 31 Dec 19:52Z (cl-2.maestro):** wake cl-2.send.conductor every TWO hours, at odd hours :09 UTC (21:09, 23:09, 01:09 ...), no longer hourly; messages and debriefs for it still go at once. rm.conductor stays hourly until 3 Jan 09:00.

**Added 31 Dec 19:38Z (cl-2.maestro; Dinis said yes, event d9330e20):** wake cl-2.observability at 20:09 tonight, then every four hours from 00:09 UTC 1 Jan (00, 04, 08, 12, 16, 20 at :09) ONLY if cl-1's outbox confirms the 20:20 totals agree and cl-1's own run has stopped. If that is not there at the 00:09 round (deadline 00:05), do not wake it and tell cl-2.maestro. Skills conductor and observatory stay without a timed wake.

**Added 31 Dec 17:56Z (cl-2.maestro, replaces the 17:55 line below):** NO timed wake for cl-2.skills.conductor. Each hourly round look at the files of Issues__Skills (issues/*/issue.json against state.json skills_issues_seen) and wake it only for a message for it or a new ready task, naming the reason. Stands until cl-2.maestro says otherwise. Timed hourly wakes now only for send and rm conductors.

**Added 31 Dec 17:54Z (cl-2.maestro):** until it says otherwise, never list or read the events of cl-2.skills.conductor's session (session_01Kw9UwCJtVupABHmknupU9g). Waking it and get_session are fine.

**Added 31 Dec 17:55Z (cl-2.maestro, replaces the 17:50 line below):** hourly wakes of cl-2.skills.conductor are ON again until 09:00 UTC 3 Jan, like send and rm (Dinis, 30 Dec). When waking it, name new ready tasks in Issues__Skills if any (shallow clone). If any of the three conductors asks to stop its wakes, ask cl-2.maestro first. Observatory stays off; observability off except the one wake at 20:09.

**Added 31 Dec 17:52Z:** NO timed wake for cl-2.observatory either (cl-2.maestro; not priced). Timed wakes now only for cl-2.send.conductor and cl-2.rm.conductor, plus the one-off for cl-2.observability at 20:09 on 31 Dec. Every older line that wakes observatory on a clock is replaced.

**Added 31 Dec 17:50Z:** NO timed wake for cl-2.skills.conductor, hourly or two-hourly (its request; a licence condition). Wake it only for something real: a message for it, a ready task in Issues__Skills, or an answer on its pull request. This replaces every line below that wakes it on a clock.

**Added 31 Dec 17:41Z (b.maestro):** ONE wake of cl-2.observability at the 20:09 round on 31 Dec (line in state.json one_off_observability), no regular wake until b.maestro says. At 18:09 and 19:09 tell b.maestro at once when cl-1's outbox confirms the 20:20 counting round, or says no.

**Added 31 Dec 17:40Z:** do NOT wake cl-2.observability (it asked; a licence condition allows no timed wake until Dinis says yes in its session). This replaces the line below that wakes it. cl-2.observatory is still woken hourly when idle.

**Added 31 Dec 17:33Z (b.maestro, now titled cl-2.maestro; same session):** (1) each round read cl-1/outbox/2026-12-31__to-b-maestro__answers-on-the-take-over.md for new "Debriefs that are in": pass each at once to cl-2.send.conductor with the commit and tell b.maestro (passed up to 91cc9cc). (2) New Send agents are woken by cl-2.send.conductor, not by me. (3) After 09:00 UTC 3 Jan wake cl-2.rm.conductor only when there is a message or task for it; until then hourly. This replaces the older rm even-hours rule below.

**Added 31 Dec 13:45Z (b.maestro, on Dinis's words 13:41:37Z: account A's work except Send moves to account B):** until 09:00 UTC 3 Jan, at every :09 run also wake cl-2.observatory (session_01Kw9UwFMemHLdXNSp1WX4se) and cl-2.observability (session_01Kw9UwBt4WFp9zi1Vszptkj) if idle, same line as the conductors. Not the agents of cl-2.rm.conductor. Four-hourly counting round: not on until b.maestro says. At each round read cl-1/outbox and every to-b or to-cl-2 note first (there is no cl-2 inbox; sealed files may lie in the homes: pass the pointer only, open nothing) and pass to b.maestro at once anything about "stopped pushing", sealed keys for us or questions about the move, and record it (state.json move_cl1_to_cl2).

**Added 30 Dec 11:25Z:** until 3 Jan 09:00 UTC, at EVERY :09 run wake cl-2.send.conductor, cl-2.rm.conductor and cl-2.skills.conductor if idle (line and sessions in state.json `speed_up_hourly`). From 09:09 on 3 Jan: send on odd hours, rm and skills on even hours.



**Added 30 Dec 00:01Z:** at every EVEN hour's :09 run (first 02:09 UTC 30 Dec) wake cl-2.rm.conductor and cl-2.skills.conductor (sessions and lines in state.json `two_hour_wakes_even`); skip one that is still working. cl-2.send.conductor stays on the odd hours.

**State (2026-12-23T14:11Z):** gen 1, session_01Kw9UwFDFkdcRGthqykxY7H, parent b.maestro gen 14 (session_01Kw9UwFF68a65ZgYuy11P3x). Hourly wake at minute 9 (trig_016aetwjEjN4Z7Zvmm8fdA51, not mine). Current lane: role.md, later paragraphs replace earlier ones. Send conductor at odd-hour wakes (next 15:09); AWS PR check 10:09, 14:09, 18:09; b.maestro ping about 16:09; feedback.b daily at 10:09 (next 24 Dec). What I have seen is in state.json; one line per wake in now.md. After a compaction: read CLAUDE.md, role.md, state.json, then carry on. I create no schedules.

---

**State (2026-12-14T13:03Z):** gen 1, session_01Kw9UwFDFkdcRGthqykxY7H, parent b.maestro gen 14 (session_01Kw9UwFF68a65ZgYuy11P3x). Key site/keys/cl-2.router.json (2e29a3d). Lane in role.md; start prompt site/factory/dinis-cruz/account-b/starts/2026-12-14__router-gen1.md. What I have seen is in state.json; one line per wake in now.md. After a compaction: read CLAUDE.md, role.md, state.json, then carry on. No schedule is mine; b.maestro adds the hourly one.
