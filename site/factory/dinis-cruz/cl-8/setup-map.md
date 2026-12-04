# cl-8 setup map: which agent needs which repositories

Updated 2026-12-03T14:53Z. Data: [setup-map.json](setup-map.json). Kept by cl-8.maestro; each agent keeps its own entry as `setup.json` in its area, in its own agent repository.

## The rule (Dinis, ~14:53 UTC 3 Dec 2026, in cl-8.maestro's session)

> "each agent should always have a repo for the agent itself, with the agent role, which is where it pushes everything, and should then have the repo required or mapped by that. So I think we need to have a centralized mapping of this sort of what agent. In fact, it should be on the repo itself, but you should have a copy of it that you also maintain, which is the setup scripts and the setup environment and the setup repos that each agent or each cell and each environment actually needs."

He also noted that "we are still creating new agents without the correct repos" and that this should be "quite big on your onboarding and actually JML workflows too".

So, for every agent:
1. **Its agent repository**, `Site__Agent__<Role>`, shared across accounts: where it pushes everything (key, area, checklists, work notes).
2. **The repositories its work needs**, each with push or read: product sites, the cell repository (`AgileCell__<Domain>__<Name>`).
3. **Its environment and setup**: which cloud environment, which variables (names only), which setup steps.
4. **Before the session exists:** the starter checks every repository exists and admits the agent; a missing agent repository is requested first. Then the session is created with its agent repository attached (`source_url`), and the rest attached at once.

## Now

| Agent | Agent repository (push) | Also needs | Cell | State |
|---|---|---|---|---|
| cl-8.maestro@dinis | Site__Agent__Maestro | Site__Agent__Maestro__Claude__4 (read) | none (maestro) | set up: all attached |
| cl-8.factory@dinis | Site__Agent__Factory | SovereignWebsite__IaC (push) | none (account-wide) | part: IaC attached by Dinis, request on branch work/cl-8.factory-jml; needs an IaC policy entry and Dinis's merge; Site__Agent__Factory attach refused |
| cl-8.decisions@dinis | Site__Agent__Decisions | none | Decisions (serves all cells on cl-8) | set up 14:52 UTC once Dinis spoke in its session (key sha256:2bba4b9c19446bcb) |
| cl-8.jml@dinis | Site__Agent__JML | Site__Agent__ABP (read), Site__Agent__Maestro (read) | none (account-wide) | not set up: agent repository does not exist (request F-CL8-1, Dinis's yes 14:49 UTC) |
| cl-8.conductor.aws@dinis | Site__Agent__Conductor | Site__Agent__AWS (push), Site__Platform__AWS (push), Site__Platform__AWS__Roles (push), AgileCell__Video__AWS-Debrief-01 (read), AgileCell__Platform__AWS (push) | AWS | set up ~14:55 UTC, no refusals (agent repository attached at creation) |
| cl-8.aws.lambda@dinis | Site__Agent__AWS | Site__Platform__AWS (push), AgileCell__Platform__AWS (push, to create) | AWS | started ~15:01 UTC by cl-8.conductor.aws, agent repository attached at creation |
| cl-8.aws.iam@dinis | Site__Agent__AWS | Site__Platform__AWS (push), Site__Platform__AWS__Roles (read), AgileCell__Platform__AWS (push, to create) | AWS | started ~15:27 UTC by cl-8.conductor.aws, agent repository attached at creation |
| cl-8.aws.security@dinis | Site__Agent__AWS | Site__Platform__AWS (push), Site__Platform__AWS__Roles (read), AgileCell__Platform__AWS (push, to create) | AWS | started ~15:28 UTC by cl-8.conductor.aws, agent repository attached at creation |

## Gaps this map shows
- Three of five agents started before their repositories were attached; their own attach calls were refused. Creation attaches only one repository (`source_url`), so the others still need attaching in each session.
- Site__Agent__JML and AgileCell__Platform__AWS do not exist; both wait on a factory that can file IaC requests.
| cl-8.abp@dinis | Site__Agent__ABP | Site__Agent__Decisions (read) | account (governance) | started ~15:47 UTC by cl-8.conductor.account, agent repository attached at creation |
| cl-8.security@dinis | Site__Agent__Security | Site__Agent__Decisions (read) | account (governance) | started ~15:47 UTC by cl-8.conductor.account, agent repository attached at creation |
| cl-8.strategy@dinis | Site__Agent__Strategy | Site__Agent__Decisions (read) | account (governance) | started ~15:47 UTC by cl-8.conductor.account, agent repository attached at creation |
| cl-8.accountant@dinis | Site__Agent__Accountant | Site__Agent__Decisions (read) | account (governance) | started ~15:47 UTC by cl-8.conductor.account, agent repository attached at creation |
| cl-8.counsel@dinis | Site__Agent__Counsel | Site__Agent__Decisions (read) | account (governance) | started ~15:47 UTC by cl-8.conductor.account, agent repository attached at creation |
| cl-8.conductor.crm@dinis | Site__Agent__Conductor | see setup-map.json | CRM | started ~18:38 UTC by cl-8.maestro, agent repository attached at creation |
| cl-8.conductor.gmail@dinis | Site__Agent__Conductor | see setup-map.json | Gmail | started ~18:38 UTC by cl-8.maestro, agent repository attached at creation |
| cl-8.conductor.tools@dinis | Site__Agent__Conductor | see setup-map.json | Tools | started 18:51 UTC by cl-8.maestro, agent repository attached at creation; Video Recorder first |
| cl-8.conductor.observability@dinis | Site__Agent__Conductor | see setup-map.json | Cells monitoring | started 02:02 UTC 4 Dec by cl-8.maestro |
| cl-8.observability@dinis | Site__Agent__Observability | none | Cells monitoring (session reporter) | started 4 Dec by cl-8.conductor.observability on record session-reporter |
| cl-8.crm.email@dinis | Site__Agent__CRM | see setup-map.json | CRM | set up by cl-8.conductor.crm, all attached |
| cl-8.crm.vault-share@dinis | Site__Agent__CRM | see setup-map.json | CRM | set up by cl-8.conductor.crm, all attached |
| cl-8.crm.keeper@dinis | Site__Agent__CRM | see setup-map.json | CRM | set up by cl-8.conductor.crm, all attached; lands PRs on Site__Tool__CRM |
| cl-8.crm.padel@dinis | Site__Agent__CRM | see setup-map.json | CRM (padel expert) | started by cl-8.conductor.crm on Dinis's word |
