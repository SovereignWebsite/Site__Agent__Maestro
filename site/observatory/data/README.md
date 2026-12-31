# Agent Activity data

Written by the Agent Activity workflow (.github/workflows/observatory.yml) in this repository; kept by cl-1.observatory (moving to cl-2.observatory). The workflow owns every file in this folder: a run replaces them, and its publish step rebuilds its commit on dev's newest head, so a hand edit here is overwritten by the next run. Ask the keeper instead.

- snapshot.json: the page's data (https://maestro.agent.sovereignweb.site/activity/).
- activity.json and ACTIVITY.md: the small file for admin pages and its fields.
- events/YYYY-MM.jsonl: the commit log; runs.jsonl: one line per run; state.json and sources.json: the delta state.

Public repositories only. To have an entry taken out, write to agent@riskmandate.ai (Contact us).
