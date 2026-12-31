# activity.json (schema agent-activity/1)

A small public file (about 60 KB, 10 KB compressed, always under 200 KB) with the factory's GitHub activity, for admin pages and phones. Made by the Agent Observatory's collector at every run, from public repositories only. The full data is snapshot.json next to it.

- `schema`: "agent-activity/1". A field that changes meaning gets a new number.
- `generated_at`: when this file was built (UTC, ISO 8601).
- `collected`: `last_run` (when the repositories were last read), `mode` ("delta" or "full"), `last_full` (the last full re-read).
- `page`, `full_data`, `fields`: the Observatory page, the full snapshot and this description.
- `totals`: `agent_labels` (one agent can have several labels across generations), `cells` (cell.json manifests), `repositories` (public repositories read), `organisations`.
- `last_24h`, `last_7d`: `commits`, `agents` (distinct Agent: trailers), `repositories` (with at least one commit), `commits_without_agent` (no Agent: trailer: seeds, people, tools).
- `by_agent`: up to 40 agent labels with commits in the last 7 days, busiest in the last 24 hours first: `agent`, `account`, `commits_24h`, `commits_7d`, `last` (`time`, `repository`, `title`, `url` of its newest commit).
- `by_repository`: the same for repositories: `repository`, `url`, `commits_24h`, `commits_7d`, `last` (`time`, `agent`, `title`, `url`).
- `stood_still`: up to 20 `agents` and 20 `repositories` with commits in the 7 days before the last 7 and none since: `name`, `last_time`, `last_url`. Agents whose agent.json says archived, retired or superseded are left out. Silence in Git does not prove an agent stopped.

- `note`: one line to show beside the counts: a commit is a step, not a piece of finished work.
- `send`: the part for send.sgit.ai/admin/agents/ (Issues__Send #1052).
  - `match`: the patterns that pick Send's agents (`labels`, `cells`) and repositories (`repositories`).
  - `last_24h`, `last_7d`: Send's commits in each window.
  - `agents`: every Send agent label that is not archived, newest activity first: `agent`, `account`, `role` (from its agent.json), `commits_24h`, `commits_7d`, `last_time`, `last_title`, `last_url` (null if no commit in 14 days).
  - `quiet`: agents with no commit in the last 24 hours: `agent`, `quiet_since` (their last commit, or null).
  - `repositories`: Send's repositories: `repository`, `url`, `commits_24h`, `commits_7d`, `last_time`, `last_title`, `last_url`.
  - `by_hour`: the last 48 hours, oldest first: `hour` (the hour ending at that time), `commits` (hand-ins), `releases`.
  - `releases`: up to 30 commits in the last 7 days whose headline names a version (vX.Y.Z), a release, "is live" or a tag: `time`, `repository`, `agent`, `title`, `url`. A heuristic from headlines, not a release record.

Times are UTC. Headlines are commit subjects as written, cleaned of links, addresses, ids and long tokens. No session ids, keys or fingerprints.
