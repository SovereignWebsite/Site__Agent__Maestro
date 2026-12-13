# Replaying two existing histories

These figures describe the history adapter before the Observatory reconciles it with other feeds. The 249 exact labels and 2,595 event records include aliases and different observations of the same work.

| Source | Recorded window used, UTC | Labels | Records |
|---|---|---:|---:|
| [AWS swarm replay](https://github.com/SovereignWebsite/Site__Platform__AWS/blob/dev/docs/swarm/data/replay.json) | 23 November 2026, 02:40:15 through 22:34 | 52 | 1,280 |
| [WebGL management snapshot](https://github.com/SovereignWebsite/Site__Agent__WebGL/blob/dev/preview/views/data.json) | 3 December 2026, 13:16:41 through 7 December, 12:40:37 | 197 | 1,315 |

## How to read the clock

Times describe when a source places an event. Author and committer time cannot be distinguished from these extracts. A phase entry or handover may have been written later than the moment it describes. The AWS replay combines Git, schedules, logs and session records. Wakes and spawns are replay markers without independent execution telemetry. The adapter pads minute timestamps with zero seconds. Simultaneous rows are sorted by ID for stable rendering and carry no implied causal order.

Both rosters cover their own snapshots. The adapter omits inferred birth dates and never treats silence as evidence of inactivity. It cannot reconstruct who was online or the exact team membership at an earlier instant.

## AWS

The source supplies 50 agents and two additional actor labels in events. Legacy account suffixes are hints. The roster binds 50 session identifiers to agent labels. Each is replaced by the first ten hexadecimal characters of SHA-256 of the exact identifier. These are linkable internal pseudonyms with a collision risk. No per-action session is asserted.

The 1,140 commit rows reduce to 1,105 by repository and seven-character revision. Other records comprise 100 handovers, 28 distinct wake markers, 23 transfers, 22 spawns and two message markers. One repeated wake in the same minute collapses and two unattributed notes are omitted. A transfer entry links source and destination labels without merging them. A handover associated with a commit is a separate observation about that revision.

## WebGL

The source was generated on 7 December at 12:40:54 UTC. Its full window begins on 19 November. The top-level counts include 5,779 commits and 232 decisions. Only a subset has individual rows in the 18 delivery records. The 192 roster labels are retained along with five other exact aliases from the event data.

- The 2,554 delivery commit rows reduce to 1,004 distinct repository and revision pairs. The same change can affect several deliveries. The source manifest identifies repository owners. Twenty-seven revisions are flagged as unverified by the source. No signatures were independently verified here.
- There are 115 agent-attributed phase and state reports, 39 directed handovers and one sign-off record. Anonymous and human-authored steps are excluded. A sign-off identifies the recorder.
- The 621 appearances of decision metadata reduce to 76 distinct rows across 66 revisions. A row represents a log entry, including instructions, notes and rules. Attribution is to the recorder. Prefer the underlying decision record when both sources cover the same action. Some phase and state reports also overlap Factory history.
- Nine single mentions are retained as mentions. Repeated handover summaries and undated file co-edits are excluded. The 71 letter records retain sender aliases and timestamps. Recipient routes can address groups so they do not create agent edges. These records say nothing about whether a letter was read.

## Reproducing the extract

Save the two source files as `replay.json` and `data.json` in a private folder outside the distributed site. From the source root run `python3 tools/history.py /path/to/input`. The script writes `history.json` there without network access. The dev links can change. Input byte hashes for this run follow.

| Input | SHA-256 |
|---|---|
| replay.json | `eecb731a18c6be24df02b05c56240b86327c7caac21bf613a22d847b9bef25c4` |
| data.json | `4978b859cca89e282a4a6df3b0198e51ffb28a16f9a0aeab7f220aadd19269e2` |

The converter builds labels from fixed categories, request numbers, states and short revisions. It excludes message text, notes, commit subjects, raw session strings, names of human decision makers and cryptographic key material. The output still contains operational agent identifiers. A public release would need separate privacy review and an allowlisted export. A future collector should store full revisions and durable source record IDs to improve cross-feed deduplication.
