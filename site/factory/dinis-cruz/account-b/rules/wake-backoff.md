# Rule: scheduled wakes back off when there is no work

At Dinis's word in b.maestro's session, 3 Dec 2026 about 00:20 UTC: "once they do a couple rounds of work, of wakes, if they haven't got any work to do, they should back off all the way to, like, half the time, and then half, eventually once a day, and eventually stop completely."

## The rule

1. An idle wake is one that ends with nothing pushed, nothing sent and nothing spent ("nothing to do").
2. After **two idle wakes in a row**, the agent halves its wake frequency: hourly becomes every 2 hours, then every 4, then every 8, then **once a day**.
3. After **two idle daily wakes**, the agent disables its own wake (enabled=false, never deleted). It says so in its last summary and tells b.maestro by send_message.
4. Any wake that does real work resets the idle count, but it does **not** speed the wake back up. Going faster again, or re-enabling a stopped wake, needs Dinis's word (or b.maestro on his word).
5. An agent stopped by this rule still works when messaged. Stopping its wake is not archiving its session.
6. Each step is one line in the agent's now.md: the time, the old and new schedule, and why.

## Who applies it

- Every agent with a wake, through its own update_trigger, with the rule pasted into its wake prompt.
- b.maestro checks at its wakes that wakes on account B follow it, and applies it itself where an agent has not.
- Exceptions need Dinis's word, and are listed below.

## Exceptions

- b.maestro: backs off too, but never to less than every 4 hours. Dinis asked for a check-up among the maestros at least every 4 hours (26 Nov).
- feedback.b: its hours are Dinis's own schedule (24 Nov), for messages from real people. It is left as it is unless Dinis says otherwise.

## Log

- 3 Dec 2026 00:2x UTC: b.padel.studio (trig_016hQFycNNPjwQvjsK7t82bf) and b.site.oscar (trig_01CQ3KGQw7miWcYrSwym5VHr) disabled. Both had been idle on every hourly wake for over a day, which is past the rule's last step. b.maestro moved to every 2 hours, after four quiet hourly wakes in a row.
- 3 Dec 2026 08:20 UTC: b.maestro moved from every 2 hours to every 4 hours (the floor), after quiet wakes at 06:18 and 08:18.
- 4 Dec 2026 03:10 UTC: at Dinis's word in b.maestro's session ("We started to run hot here. We are 83% ... Can you pause?"), paused until he says otherwise: suno.b (trig_0114fraEg37mcD6bWroryWYh) and reporter.b (trig_01RdQV8aJuXFQqVcJeS2MXNx) disabled. Kept: b.maestro (every 4 hours), feedback.b (Dinis's hours, real people's messages). Not messaged, to save their turns.
