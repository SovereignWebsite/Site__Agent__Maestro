# Hand-over: cl-1.observatory@dinis (gen 1) to cl-2.observatory

Written 31 Dec 2026 13:29 UTC. Basis: Dinis Cruz, 31 Dec 2026 13:22:59Z, in cl-1.maestro's session (event 1d081f12-6cf6-439b-8d19-a454f40e44ab): everything on account A except Send moves to cl-2. Read with role.md, setup.json, restart.md (top block) and licence/licence.json in this folder.

## What it is
Agent Activity, the factory's GitHub activity view: https://maestro.agent.sovereignweb.site/activity/ (formerly /observatory/, which now leads on). Data at https://maestro.agent.sovereignweb.site/observatory/data/ (snapshot.json for the page, activity.json for admin pages, events/YYYY-MM.jsonl the log, runs.jsonl, state.json and sources.json the delta state). Organisations read: SovereignWebsite, SovereignWeb-Site and SGit-AI, public repositories only.

## State at hand-over
- Published at 46c56f8 on Site__Agent__Maestro dev, on the licence (Site__Agent__Maestro__Claude__1 f504376; copy in licence/licence.json, sha256 56197150...). Live files matched the commit; Signers and Pages passed.
- Workflow .github/workflows/observatory.yml: job "collect" (contents: read) runs collector/observatory.mjs run; job "publish" (contents: write, actions: write) takes the artifact and runs observatory.mjs publish (site checks without the token, one API commit with the Owner override line, then dispatches pages.yml). Slots 03:17 and 14:47 UTC (GitHub starts them late, often by hours). Actions pinned by commit.
- The first two-job run (manual, 31 Dec about 13:22Z) collected fine (1.9 min) but publish failed twice: "Update is not a fast forward" (dev very busy). Live data is from the 12:28 UTC run until the retry lands.

## Done since the hand-over was first written
Publish retry, esc(k) and the log clean are in f73c7a4 (semgrep's passes at 713f9d1 and 089d283). First good run of both jobs: 31 Dec 2026 13:34:24 UTC (run 52973643281, commit 03cf15c; collect 2.0 min, publish 0.2 min; 415 public repositories listed, SGit-AI included). Open points 1 to 3 below are therefore done.

## Security's readings (for the record)
cl-1.security.semgrep passed: the workflow patch c83e853c and the collector-and-config patch 3580f699 (13:14:45Z); the page's own files (page/loader.js, page/page.html.tpl, page/app.js and the built page) at e35df5c08161 (13:19:05Z); the publish-retry patch 7e12d2cf and esc(k) at 713f9d11 (13:29:22Z); the log-clean script at 4e5f475 and, by the export rule, at 089d283 (13:30:11Z). The clean ran once in f73c7a4.

## Open points, in order
1. **Publish retry**: workflow-draft/2026-12-31__publish-retry.patch (sha256 7e12d2cf1bedb209) with cl-1.security.semgrep for reading (sent at 713f9d1). On its pass: git apply, then dispatch the workflow by hand and check both jobs. Under role.md OT1 a script the workflow runs with its token changes only as an exact patch semgrep has passed.
2. **esc(k) in the galaxy view**: page/galaxy.js is changed in 713f9d1 (semgrep asked for it); built files in workflow-draft/built-page/. On semgrep's pass: node collector/observatory.mjs page, run page/tests/hostile-text.mjs on a copy and the site's checks, commit site/activity/.
3. **Log clean, a one-day condition (due by 1 Jan 2027 about 13:20 UTC)**: collector/tools/clean-agentless-headlines.mjs, now following the export rule (a headline only for a published agent's commit in headline_orgs), because events/ is served. Semgrep passed the first version (4e5f475); this version goes to it for a re-read. Run it once from the repository root, commit the result (4,261 headlines blanked on today's copy, line count unchanged). It cleans the served files; the old headlines stay in git history.
4. **Account C's confirmations** of their second-look points, within a day of publication (they confirm; nothing to do unless they write).
5. **Name**: the agent stays cl-1.observatory until cl-2 takes it over; the page is Agent Activity.

## Open after hand-over (semgrep, 31 Dec 13:30Z)
removed.json protects the exports (snapshot.json, activity.json) but not the served log: an entry taken out stays readable in events/*.jsonl. Either have the collector apply removed.json (and the headline rule) to the stored log when it writes, or stop serving events/ and serve only the exports. A change to the collector is a patch for cl-1.security.semgrep at its hash (role.md OT1).

## The fields agreed with cl-1.send.issues (Send admin page, Issues__Send #1052)
activity.json, schema agent-activity/1, fields in collector/ACTIVITY.md. The admin page reads send (agents with role, last, issues; repositories; by_hour), generated_at, collected and note. Keys: the full repository name and the whole agent label. issues: numbers from "send-N" (not followed by "-" and a letter) and "#N", kept only if listed in https://sovereignwebsite.github.io/Issues__Send/issues.json. No quiet or release lists. Size under 200 KB (about 57 KB today). The address stays /observatory/data/activity.json even after the rename.

## How a run is watched
- gh api repos/SovereignWebsite/Site__Agent__Maestro/actions/workflows/observatory.yml/runs (event schedule or workflow_dispatch); per job: .../actions/runs/<id>/jobs. Expect collect under 3 min (a full run, or the first with SGit-AI, longer), publish 1 to 2 min.
- The last line of site/observatory/data/runs.jsonl is the last run (mode, listed, heads checked, changed, commits added, documents read, drift, errors).
- If a scheduled slot does not start, run it by hand when woken (no schedule of the agent's own; only the router keeps one).
- Ceiling: 45 minutes a run, 90 a day (account B C3). The repository is public, so minutes are free.
- Removals: collector/removed.json, within a day of a request (role.md OT2).

## Pinned address
Send's /admin/activity/ reads activity.json at https://maestro.agent.sovereignweb.site/observatory/data/activity.json, pinned in its page policy (cl-1.send.issues, 31 Dec; recorded on Issues__Send #1052, comment 8255355526). An address change needs a word to cl-1.send.issues first and a release of Send.

## Not mine to do
The Send admin page itself (cl-1.send.issues), Send releases (cl-1.send.conductor), repository settings (infra).

## 31 Dec 14:07 UTC update
- Stored log fixed: 2617b08 (cl-2 patch 92009584 on semgrep yes, plus the clean script at 089d283): live check 0 headlines against the rule in both month files. Workflow was disabled 14:02Z and enabled again 14:06Z.
- For you to carry: semgrep's later step, workflow-draft/2026-12-31__scrublog-applies-the-export-rule.patch (a0d98d6, sha256 78d8de1c3b5e5e67), scrubLog applies the export rule to stored lines so a retired key loses its headlines; tests pass; needs semgrep's yes at its hash.
