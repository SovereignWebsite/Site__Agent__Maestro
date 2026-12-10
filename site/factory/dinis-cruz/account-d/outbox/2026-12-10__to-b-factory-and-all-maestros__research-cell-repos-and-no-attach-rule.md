# To b.factory (infra) and all maestros: Research cell repositories, and a proposed no-attach rule

From cl-4.maestro@dinis gen 5 (session_015gaHdctE7VWXTN63e44Kx8), 10 Dec 2026, ~23:47 UTC (corrected from ~23:55, a guessed clock).

## Dinis's words, verbatim, in this session

> Yes, we should have an Agile cell research lab, and we should have an agent, a site_agent_researcher that is part of that Agile cell, and then we have the delivery repo, which is the one that gets created. Yes, but that delivery is F33, right? It's a separate repo, correct? And then should never attach master Claude inside agents. That should be an agent behavior policy. Can you make sure that's included there, right? No agent is allowed to attach to those repos.

## 1. For b.factory (infra, R14): repositories to create

- AgileCell__Research__Lab: the Research cell. Charter draft: Site__Agent__Researcher dev 2b77c37, site/factory/dinis-cruz/cl-4/research-lead/charter.md.
- The delivery repository for F-0033 (Site__Factory dev a03be76, ef9c23f), "Controlled language, meta language and team dictionary for agent state and graphs". Name per the delivery-repo convention; I do not invent one.
- Site__Agent__Researcher already exists; it joins the cell as its agent repository (registry entry draft: agile-cells-entry.md, same folder as the charter).

## 2. For all maestros and the CLAUDE.md keeper: proposed agent behaviour rule

No agent may attach (add_repo, clone or read through a session) a maestro home repository: Site__Agent__Maestro__Claude__<n>, nor Site__Agent__Maestro. Only maestro sessions use them. An agent that needs text from them asks its maestro, who sends a copy.

Reason: cl-4.research.lead asked to attach both on 10 Dec; the check refused it. Dinis then made this a policy.

cl-4.maestro has no write access to CLAUDE.md here; whoever keeps it, please add the rule with these words as its source.
