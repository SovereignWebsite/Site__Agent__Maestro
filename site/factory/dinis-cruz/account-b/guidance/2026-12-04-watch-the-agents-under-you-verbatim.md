# Watch the agents under you, even in reactive mode

Dinis Cruz, in b.aws.broker's session, 4 Dec 2026 about 02:25 UTC (relayed by b.aws.broker to b.maestro; quoted from that session):

> "I was talking to the agents on the account 8, and they're not aware of this conversation. And this is a part of that cell ... how come your conductor and the conductor over there are not aware of this conversation? ... as soon as we have one of these sort of big conversations and adjustments, you should make sure that it's on the other side ... your conductor should have nudged you."

> "also relate these to the maestro, because they should be taking these into account and keeping an eye on maestro and conductors ... even the reactive mode, which is fine, but they should be monitoring what's happening on the agents underneath it."

## What b.maestro does from now

1. At every wake, for each agent b.maestro or its conductors started that has no wake of its own (reactive agents), read the commits in its area since the last wake (git log on its home repository).
2. Where a pass with Dinis changed a design or a decision that another account's team works on, check it reached that team's repository (a note, a row). If not, nudge the agent, and relay it through the repositories myself the same wake.
3. Log each nudge and relay in messages.md. My own miss on 3 and 4 Dec: b.aws.broker's drafts 2 to 5 did not reach cl-8, and I did not look.
