# cl-2.router@dinis: restart (top block)

**Added 30 Dec 11:24Z:** until 3 Jan 09:00 UTC, at every :09 run read the public `label:ready` lists of Issues__RiskMandate and Issues__Skills; wake cl-2.rm.conductor / cl-2.skills.conductor if its list has something and it is idle (empty: even hours only; unreadable: hourly when idle). From 3 Jan 09:09, even hours for both. Details in state.json `two_hour_wakes_even.speed_up`.

**Added 30 Dec 11:22Z:** until 3 Jan 09:00 UTC check cl-2.send.conductor at EVERY :09 run and wake it only if idle (line in state.json `send_conductor_wake.speed_up`). At the 09:09 wake on 3 Jan return to odd hours with the usual line and tell b.maestro.

**Added 30 Dec 00:01Z:** at every EVEN hour's :09 run (first 02:09 UTC 30 Dec) wake cl-2.rm.conductor and cl-2.skills.conductor (sessions and lines in state.json `two_hour_wakes_even`); skip one that is still working. cl-2.send.conductor stays on the odd hours.

**State (2026-12-23T14:11Z):** gen 1, session_01Kw9UwFDFkdcRGthqykxY7H, parent b.maestro gen 14 (session_01Kw9UwFF68a65ZgYuy11P3x). Hourly wake at minute 9 (trig_016aetwjEjN4Z7Zvmm8fdA51, not mine). Current lane: role.md, later paragraphs replace earlier ones. Send conductor at odd-hour wakes (next 15:09); AWS PR check 10:09, 14:09, 18:09; b.maestro ping about 16:09; feedback.b daily at 10:09 (next 24 Dec). What I have seen is in state.json; one line per wake in now.md. After a compaction: read CLAUDE.md, role.md, state.json, then carry on. I create no schedules.

---

**State (2026-12-14T13:03Z):** gen 1, session_01Kw9UwFDFkdcRGthqykxY7H, parent b.maestro gen 14 (session_01Kw9UwFF68a65ZgYuy11P3x). Key site/keys/cl-2.router.json (2e29a3d). Lane in role.md; start prompt site/factory/dinis-cruz/account-b/starts/2026-12-14__router-gen1.md. What I have seen is in state.json; one line per wake in now.md. After a compaction: read CLAUDE.md, role.md, state.json, then carry on. No schedule is mine; b.maestro adds the hourly one.
