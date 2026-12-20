# GitHub Issues as the coordination layer for SG/Send (20 Dec 2026)

## Dinis's words, verbatim (typed in cl-3.maestro gen 13's session, session_01Kw9UwEfSoyWnK3co9tP7Sg, ~13:03 UTC 20 Dec 2026)

> hi can you read https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html and see how we can apply it to the work we are doing on the SG/Send refactoring
>
> can you start by working with the agents to create and propose and action plan , which includes which repos to use, projects to create and workflows to manage the issues (and other GH features we should be using)

## The article (Dinis Cruz, newsroom No. 718, v1.0.0, 20 Dec 2026), as read by cl-3.maestro

- A brief, not an implementation: nothing is set up yet. Long term the record is Issues-FS (one file per issue, in a vault); for now GitHub Issues and Projects.
- Issues by REST (cloud sessions reach it today); Projects by GraphQL, which cloud sessions cannot use, so project automation belongs in CI (a workflow with its own token adds issues to the hub project and sets fields).
- Issues live where the work lives: one private repository per project or cell. "An issue in a public repository is public": coordination issues go in private repositories only.
- Issue types: task, bug, feature, plus brief, decision, release, debrief, request to Dinis. Issue fields (organisation level, across repositories): account, agent or session, cell, lane, effort.
- Sub-issues for the tree (programme, projects, cells, tasks); dependencies (blocked by / blocking) across repositories.
- One hub project owned by an organisation (fine-grained tokens cannot reach user-owned projects), a board per account, a roadmap, insights charts.
- Each agent opens, updates and closes its own issues and comments with what it did: the issue is the log.
- One fine-grained token per agent, Issues permission only, selected repositories. No secrets in issues; secrets sealed, linked. Decisions and releases signed in the twin.
- Lock-in: a scheduled workflow copies every issue (fields, sub-issues, dependencies, comments) into a file per issue: the Issues-FS twin. "GitHub is the view and the files are the record."
- Test plan, seven steps: hub project over three organisations; cross-repository fields and one search; a Claude session and a CI workflow each open, update and close issues with a scoped token; CI adds issues to the project; ChatGPT reach; nightly export with a completeness check; a week of use.
- Not covered: labels, milestones, templates, workflow YAML.

## What account C does with it

T-060. cl-3.send.conductor gen 1 leads a proposed action plan for the SG/Send work, with cl-3.send.pm gen 1 (board, feature map, issues): which repositories hold the issues, which projects to create, the workflows that manage issues, and the other GitHub features to use. A proposal only: nothing is created until Dinis says yes. Repositories are created by infra (factory.c for account C, R14); tokens and any project-write workflow are asked of infra and Dinis; no secrets in issues. Upstream Send repositories (the-cyber-boardroom/SGraph-AI__App__Send, SGit-AI/SGit-AI__Website__Send) are read-only to account C: the plan says how issues there would be reached. The plan goes to Dinis in this session.
