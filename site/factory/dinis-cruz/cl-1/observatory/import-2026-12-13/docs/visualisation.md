# How the visualisation team works

Internal handover. The source links lead to operational records. All times are UTC.

## Keep the role and its generations

The [agent index](https://github.com/SovereignWebsite/Site__Agent__Visualisation/blob/ba4fb1dcc30b98e38305b5eb452bb4987d1699d6/site/factory/index.json) names the role `cl-8.services.visualisation@dinis`. Its [agent record](https://github.com/SovereignWebsite/Site__Agent__Visualisation/blob/ba4fb1dcc30b98e38305b5eb452bb4987d1699d6/site/factory/dinis-cruz/cl-8/visualisation/agent.json) names generation 3, `cl-8.services.visualisation-3@dinis`. Keep both. The [handover](https://github.com/SovereignWebsite/Site__Agent__Visualisation/blob/ba4fb1dcc30b98e38305b5eb452bb4987d1699d6/site/factory/dinis-cruz/cl-8/visualisation/restart.md) establishes continuity. The suffix alone would be weak evidence.

At 14:03 on 12 December 2026, the [studio lead reported](https://github.com/SovereignWebsite/Site__Agent__Visualisation/blob/ba4fb1dcc30b98e38305b5eb452bb4987d1699d6/site/factory/dinis-cruz/cl-8/visualisation/now.md) finishing the second cuts of V1 and V3 for F-0039, then waiting for Dinis via the conductor. Reviews came from the critic and Knee VR conductor. That note cannot establish who is online now.

The [agent site rules](https://github.com/SovereignWebsite/Site__Agent__Visualisation/blob/ba4fb1dcc30b98e38305b5eb452bb4987d1699d6/CLAUDE.md) distinguish agent name, key and session. They call for signed work on dev, identity and session trailers, public keys in the site or the [IaC registry](https://github.com/SovereignWebsite/SovereignWebsite__IaC/blob/dev/team/keys.json), per-wake records and build, accessibility and preview checks. The 13 December registry sample contained 113 key records for 99 exact labels. Key rotations, retired keys and changed account names make that count unsuitable as a headcount. Verify a signature against the key valid at commit time before calling attribution verified.

## Following one review

The [Factory board record](https://github.com/SovereignWeb-Site/Site__Factory/blob/dev/requests/F-0014/status.json) establishes a collaboration that shared repository edits alone cannot prove. On 5 December visualisation generation 1 scoped F-0014 at 11:33. Generation 2 recorded making at 12:41. At 13:00 `cl-8.services.critic-4@dinis` reported a re-check against the delivery. Reviewer approval and owner sign-off are distinct. The sampled record still awaited the owner's decision.

The [delivery README](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/README.md) identifies the Factory copy as authoritative for status. The [build script](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/tools/build-site.sh) applies an F-0024 Workshop page template in a temporary directory, preserving source records. This pattern is useful for separate internal and public Observatory builds.

| Sampled push | Signers | Pages |
|---|---|---|
| Agent site, ba4fb1dc | [Passed](https://github.com/SovereignWebsite/Site__Agent__Visualisation/actions/runs/48983194638) | [Passed](https://github.com/SovereignWebsite/Site__Agent__Visualisation/actions/runs/48983194633) |
| F-0014, 16504ec8 | [Passed](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/actions/runs/48682301194) | [Failed](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/actions/runs/48682301168) |

Ten recent commits per repository were examined on 12 December. Push workflows were queried for the first result in each. Issue and PR searches returned no matches in those two repositories. These observations do not establish current deployment status.

## The earlier Galaxy and a replay test

F-0014's [source list](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/sources.json) and [capture harness](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/src/galaxy.html) describe the Web Summit Gravity renderer and adapter. Its core, centres, nodes and flows are reusable concepts. The harness masks identities and strips message details before drawing. A separate team map with a different population rule can report another total at the same moment.

The [historical rebuild](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/outputs/run-4-past-data/README.md) pins a revision and clock. These are Web Summit map figures, kept separate from the Observatory inventory.

| November 2026 | Revision | Agents shown | Messages over seven days |
|---|---|---:|---:|
| 6, 21:20:55 | 73090f763 | 94 | 3,026 |
| 8, 20:00 | ae3ab7003 | 105 | 4,650 |
| 10, 20:00 | 8c329fde0 | 115 | 5,254 |
| 11, 20:00 | bb32e307e | 119 | 5,162 |
| 12, 20:00 | c8ee9c0f4 | 109 | 4,478 |
| 13, 20:00 | d24fa2740 | 109 | 3,932 |
| 14, 20:00 | e12f11dd3 | 104 | 3,393 |

A decrease can result from a moving window. The [activity file](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/outputs/run-3-past-data/activity.json) separately aggregates 6,862 replay events over 33 daily buckets, 2 November through 4 December. It cannot attribute individual actions.

## Suggested PRs for review with Claude

1. Ask the visualisation lead and Workshop delivery manager to review an identity fixture containing one role, three declared generations and a review event. Test that key rotation cannot split a stable identity, and that a matching role alone cannot merge two labels.
2. Ask the delivery editor to attach a revision, clock, window, population definition and expected counts to every approved snapshot. Rebuild the 6 November checkpoint and compare it with the independently supplied still, as the earlier team did.
3. Reuse the [critic's review](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/16504ec8131e24a051ada2be0a3f0053dbb78e51/review/critic.md) as a test plan. Build a separate allowlisted export with consistent pseudonyms. Strip source paths, private URLs, hidden text and raw messages before rendering. Check captures for clipping, unfinished loading, label collisions and identifying text. Review names and credits with owners before release.

No changes or PRs were sent.
