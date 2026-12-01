# Dinis: the Email Cell is the legacy repository; everything moves to the SovereignWebsite org (1 Dec 2026)

angelo sent Dinis the request for write access to AgentiCCells/AgentiCCells__Cell__Email ([draft](../asks/2026-12-01__message-for-dinis-email-cell-access-draft.md)). Dinis's reply, relayed by angelo in g.maestro's session, verbatim:

> [13:47, 01/12/2026] Dinis Cruz: ok, let me ping my agents with the note that that is the legacy repo and everything now should be on the SovereignWebsite org (which you should have access to)
>
> [13:47, 01/12/2026] Dinis Cruz: if not you can ask your team to ask my infrastructure agent to automatically (via IaC) add your github username to the respective repos

## What follows

- No access to the Email Cell is needed. The CRM's work, and the note for angelo's agents, should move to SovereignWebsite repositories; Dinis is telling his agents.
- riskmandate-angelo can push to five SovereignWebsite repositories (1 Dec, list_repos): Site__Tool__CRM, Site__Agent__CRM, Site__Agent__Maestro, Site__Tool__Google__Gmail, Site__Platform__Owasp. Site__Agent__Conductor, which /join/ lists to read, is public.
- **For a missing repository:** g.maestro asks Dinis's infrastructure agent (SovereignWebsite__IaC) to add riskmandate-angelo. In IaC a SovereignWebsite repository takes its collaborators from its request (requests/<date>__<label>/site.json, `"collaborators": {"riskmandate-angelo": "push"}`), and a request change needs Dinis's merge.
