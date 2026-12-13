# Estate and Maestro evidence

Internal notes for the 12 December 2026 snapshot, replayed on 13 December. Source links may lead to operational details. Exclude this document from public builds.

## What Estate measures

[Estate's charter](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/cell.json) assigns the dashboard and collection to estate.b and session records to reporter.b. The [collector](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/collector/collect.mjs) samples public repositories in SovereignWebsite, PrompTugal, SGit-AI and AgentiCCells. It checks runs, deployments, HTTPS and keeper declarations. A keeper identifies a contact. Authorship requires separate evidence.

The [chronicle](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/chronicle.md) records the decision to deploy fresh data alongside the last approved Pages build. The Git copy of [status.json](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/site/data/status.json) is deliberately empty. [The workflow](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/.github/workflows/estate-collect.yml) requests hourly collection, caches aggregate history for 60 days and can restore the cache after a Pages push. The deployed status, history and routing files were unavailable during this investigation. The [first collection](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/now.md) reported 451 repositories and 29 failing workflows on 4 December. Those figures describe that historical collection alone.

## Independent session registries

The [account configuration](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/collector/config.json) led to multiple independent public registries. Each session counts once in the table before integration with other sources. An identity label can span generations and one agent can have multiple labels.

| Registry | Session records | Distinct labels | Latest included time, UTC |
|---|---:|---:|---|
| [cl-1 Maestro and descendants](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/blob/3d094591d2028ea521553d18f2c40a81c229ee31/site/factory/dinis-cruz/cl-1/agent.json) | 32 | 32 | 12 Dec 04:00 |
| [cl-2, formerly B](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/e36736f4a169542079aaa1035b7a6ca6be5391bf/site/factory/dinis-cruz/account-b/sessions.json) | 319 | 224 | 9 Dec 16:30 |
| [cl-3 Maestro generation headings](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/e36736f4a169542079aaa1035b7a6ca6be5391bf/site/factory/dinis-cruz/account-c/now.md) | 8 | 1 | 7 Dec 16:37 |
| [cl-4 Maestro](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/blob/61e7966d820e2dfa5d6b23dcf52d6783606e4cb4/site/factory/dinis-cruz/account-d/agent.json) | 1 | 1 | 6 Dec 14:52 |
| [Account D historical bulletin](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition/blob/6ae8e470813bd4bfefb397666d3283b7f8c9895a/board/team/maestros/now-d.jsonl) | 33 | 33 | 24 Nov 00:55 |
| [cl-6 and predecessors](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__6/blob/a16e458f3799d8e252a0fc58f7d33bf964171992/site/factory/dinis-cruz/account-f/sessions.json) | 164 | 111 | 7 Dec 00:27 |
| [cl-8](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/e36736f4a169542079aaa1035b7a6ca6be5391bf/site/factory/dinis-cruz/cl-8/sessions.json) | 142 | 67 | 12 Dec 11:21 |
| Total | 699 | 469 | |

The adapter keeps 369 explicit starts and uses a registry update timestamp for another 243 entries. The remaining 87 lack a usable time. The algorithm prefers a start if both fields exist. A date alone never becomes a midnight event. The newest row can postdate the registry header. Simultaneous updates across dozens of entries may reflect a single census. A session start, repository attachment or registry update alone cannot prove current work.

The 359 links to a distinct parent or starting agent come from explicit fields, child lists or parent session lookups. They record lineage. Alternate spellings remain unresolved where a stable link is missing. The adapter drops free-form titles and selected personal labels. Coverage is uneven across accounts.

## Reporter observations

The [3 December](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/site/reports/b/2026-12-03.json) and [4 December](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/site/reports/b/2026-12-04.json) reports contain 554 account B records from 00:07:51 on 3 December through 02:33:26 on 4 December UTC. They include 193 messages, 164 actions, 64 decisions, 45 questions, 42 blockers, 26 errors and 20 handovers. The [open report](https://github.com/SovereignWebsite/AgileCell__Observability__Estate/blob/34278212436de13fbf1343ef35dce91f6217fb37/site/reports/open.json) contains 58 of those same records. Adding them separately would double count.

The importer retains selected topic tags and event types. It omits message bodies, quotations and session URLs. Session matching resolves 528 records to registry labels. The remaining 26 keep short names. The session owner may differ from the sender, and 71 records have a human origin flag. Matching each endpoint against unambiguous report labels yields 163 potential interactions across 73 directed pairs. This join is inferred. Multi-recipient and unmatched endpoints stay unresolved. Multiple sessions may report the same exchange.

## Reproduction and proposed Factory work

Run `python src/maestro.py --fetch ./private-work` from the source root with public GitHub raw file access. Run `python -B tests/test_maestro.py ./private-work` to check the regenerated snapshot. The adapter pins six repository revisions. Session aliases are truncated hashes and can be linked back by anyone holding the originals. Exclude them, direct source paths, names and repository details from public output.

A first joint PR with estate.b and reporter.b could provide a versioned export of observation time, source revision, account, declared identity, event type, actor, related record and visibility. Include per-feed collection time and error state to make stale or unreachable inputs visible. Keep approved snapshots outside the deployment cache. Replay both reports twice to check that re-ingestion adds zero duplicates and late updates preserve the historical view.
