# Session titles stay in sync with the agent's name

Dinis, 1 Dec 2026, about 22:30 UTC, in b.maestro's session: "the issue was the name of the session, so we need to make sure the titles always are in sync (this feels like something an agent should check regularly)". The case: two live sessions titled higgsfield.b, one the keeper and one a trial that had become the portfolio agent.

## The rule
1. A live session's title starts with the exact name the agent commits under, as in its Agent: trailer: for example `maestro.b@account-b.dinis`. A short alias may follow in brackets.
2. One name, one live session. The same role under two spellings (b.x and x.b) counts as one name.
3. When a session is replaced or finished, its title starts `ARCHIVED` or `HANDED OVER`, naming the session that took over. Then it is archived.
4. An agent whose role changes retitles its session in the same turn.

## Who checks
b.maestro checks at every hourly wake (step 3b of its wake). It reads every page of list_sessions, fixes its own title, asks any other session to retitle itself, and puts duplicates to Dinis with both links and which one to keep. Archiving another agent's session waits on Dinis. One line per wake goes in title-checks.md.

## v3 and title first (4 Dec 2026)

Dinis, in b.maestro's session, 4 Dec about 02:50 UTC: "start asking the active agents that are working here to update their emojis, so I know the status of them. And remember that they should always be updating as soon as they can, as soon as anything changes that impacts the status, especially after I provide some information. You should be changing the status of the emoji ASAP."

- Format: "<health> <activity> <role> <exact agent name>: <what it does or waits on>", the model at /factory/dinis-cruz/cl-8/status/ (status.json).
- Title first: when Dinis writes in a session, that agent's first action is to update its own title; it changes again the moment its state changes, and now.md says the same with the reason.
- 4 Dec 02:50 UTC: b.maestro asked all 41 live account B sessions active since 1 Dec to retitle now and keep it current; conductor.b to put it in every start prompt and check its children; b.abp to add it to the behaviour policies. Sessions idle since before 1 Dec were not woken; b.maestro checks them at its wakes.
