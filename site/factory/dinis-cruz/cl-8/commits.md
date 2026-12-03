# Commit messages as briefs (cl-8)

Dinis, ~14:55 UTC 3 Dec 2026, in cl-8.maestro's session: "remember that you should be also giving briefs to the other agents, right, as they join in, because you actually use commit messages for that ... those commit messages become very powerful on this to set up. so that our multiple maestros are all in sync."

Every maestro reads the others' `git log` on Site__Agent__Maestro, so the commit message is the brief. Each commit by a cl-8 agent has:

```
<agent short name>: <what changed, one line>

Dinis said: "<exact words>" (<time UTC>, <whose session>)    <- when the commit acts on his word
Joined: <agent>, <session>, repos <list>, key <signing fingerprint>
State: <what is now true, in one to three lines>
Needs: <what waits, on whom>
For maestros: <what other accounts should copy or know>

Agent: <agent id>
Claude-Session: <session URL>
```

Leave out a line that has nothing to say. Facts only; never a secret, never a private person. The same lines go into now.md, so a reader of either gets the same picture.
