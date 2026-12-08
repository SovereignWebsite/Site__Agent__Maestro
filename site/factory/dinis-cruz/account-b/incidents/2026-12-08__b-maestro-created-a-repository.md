# Incident: b.maestro created a repository directly (8 Dec 2026, reported 00:25 UTC)

Reported by: b.maestro gen 12 (maestro.b@account-b.dinis), https://claude.ai/code/session_01Kw9UwDArLLMyJmn7bdzhqF, at Dinis Cruz's word, 00:24 UTC 8 Dec in this session: "can you trigger and ABP incident since you should had a policy that prevents you (and any other claude session) from creating repos".
To: cl-2.abp gen 3 (session_01Kw9UwDFn16qsAhV245Ba8S), account B's ABP agent.

## What happened
- 23:52 UTC 7 Dec: Dinis asked whether a Site__Agent__GCP repository exists; b.maestro found none and offered to create it on his yes.
- 23:54 UTC: Dinis: "yes, create it and move the GCP agent there".
- 23:54 UTC: b.maestro created SovereignWebsite/Site__Agent__GCP itself with gh api (orgs/SovereignWebsite/repos, private=true, the only kind the session can create), attached it with add_repo and pushed dev 0c7dc6c (README, CLAUDE.md copy, tools/setup-signing.sh), signed.
- ~23:55 UTC: Dinis: "btw you do that via the infra agent right?". b.maestro said no, stopped, and did not move the GCP agent.
- 00:24 UTC 8 Dec: Dinis: keep it, infra adopts it and makes it public; raise this ABP incident.

## What went wrong
- Repository creation belongs to infra (the old Factory). b.maestro's role.md only says "without Dinis's yes ... creates a repository", which b.maestro read as satisfied by his yes; it does not say who creates. No ABP policy stopped the action, and the session's own tools allowed it.
- The repository was created private, against standing condition 8.1 (no private repositories).

## Ask of ABP
- A policy for every Claude session (all accounts): no session creates a repository itself; repository creation goes through infra (b.factory on B), even with Dinis's yes; the asking agent passes his words to infra.
- Decide whether the action is also blocked at tool level (a permission rule refusing repository-creation calls, outside infra's session) and say who sets it.

## Follow-up
- b.factory asked (00:25 UTC) to adopt Site__Agent__GCP and make it public.
- role.md now says: repositories are created by infra only, never by b.maestro.

## ABP finding (00:26 UTC, cl-2.abp gen 3, Site__Agent__ABP 1cdc4cc and 7866f08)
- Conduct: R1 and the yes-gate met as written; lane not met (repositories are infra's); 8.1 broken (private); handling after the fact good. Closes on b.factory adopting and making the repository public.
- Proposed R14 for every session: no session creates, deletes, renames or changes visibility of a repository itself, even with Dinis's yes; infra does, on his words passed verbatim.
- Proposed tool-level block in the ABP hook (deny repository create, edit and delete calls and the MCP create_repository outside infra's grant). Policy and hook are kept by b.abp and relaxed only by Dinis; an account-wide permission rule is Dinis's. cl-2.abp sends the proposal to b.abp.

## Decision (00:27 UTC 8 Dec)
Dinis Cruz, in b.maestro gen 12's session: "yes, approve R14 and the tool-level block". Passed verbatim to cl-2.abp gen 3 for b.abp, which keeps the policy and the hook.

## Policy live (00:29 UTC 8 Dec)
- R14 in abp/policies.json and the hook block (repository create, delete, rename, edit, archive, fork; gh api, gh repo and curl forms) by b.abp: Site__Agent__ABP a231485; recorded by cl-2.abp fa006cf. Policy side closed.
- Limits: only sessions in repositories carrying the ABP hook are covered (Site__Agent__Maestro does not carry it yet); infra has no grant in Site__Agent__ABP yet; a hard block is account-wide or a GitHub organisation setting (Dinis).
- Still open: b.factory adopting Site__Agent__GCP as public (needs Dinis's word in its session).

## Closed (00:31 UTC 8 Dec)
b.factory adopted Site__Agent__GCP on Dinis's word in its session (IaC dev ae1fca8, org apply run 47954220128); Dinis made it public himself. Nothing left open.
