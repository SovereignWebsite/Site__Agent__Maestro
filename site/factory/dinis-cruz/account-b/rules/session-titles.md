# Session titles stay in sync with the agent's name

Dinis, 1 Dec 2026, about 22:30 UTC, in b.maestro's session: "the issue was the name of the session, so we need to make sure the titles always are in sync (this feels like something an agent should check regularly)". The case: two live sessions titled higgsfield.b, one the keeper and one a trial that had become the portfolio agent.

## The rule
1. A live session's title starts with the exact name the agent commits under, as in its Agent: trailer: for example `maestro.b@account-b.dinis`. A short alias may follow in brackets.
2. One name, one live session. The same role under two spellings (b.x and x.b) counts as one name.
3. When a session is replaced or finished, its title starts `ARCHIVED` or `HANDED OVER`, naming the session that took over. Then it is archived.
4. An agent whose role changes retitles its session in the same turn.

## Who checks
b.maestro checks at every hourly wake (step 3b of its wake). It reads every page of list_sessions, fixes its own title, asks any other session to retitle itself, and puts duplicates to Dinis with both links and which one to keep. Archiving another agent's session waits on Dinis. One line per wake goes in title-checks.md.
