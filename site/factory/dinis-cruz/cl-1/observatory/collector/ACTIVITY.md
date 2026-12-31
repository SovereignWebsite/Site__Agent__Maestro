# activity.json (schema agent-activity/1)

A small public file (about 40 KB, 6 KB compressed) with the factory's GitHub activity, for admin pages and phones. Made by the Agent Observatory's collector at every run, from public repositories only. The full data is snapshot.json next to it.

- `schema`: "agent-activity/1". A field that changes meaning gets a new number.
- `generated_at`: when this file was built (UTC, ISO 8601).
- `collected`: `last_run` (when the repositories were last read), `mode` ("delta" or "full"), `last_full` (the last full re-read).
- `page`, `full_data`, `fields`: the Observatory page, the full snapshot and this description.
- `totals`: `agent_labels` (one agent can have several labels across generations), `cells` (cell.json manifests), `repositories` (public repositories read), `organisations`.
- `last_24h`, `last_7d`: `commits`, `agents` (distinct Agent: trailers), `repositories` (with at least one commit), `commits_without_agent` (no Agent: trailer: seeds, people, tools).
- `by_agent`: up to 40 agent labels with commits in the last 7 days, busiest in the last 24 hours first: `agent`, `account`, `commits_24h`, `commits_7d`, `last` (`time`, `repository`, `title`, `url` of its newest commit).
- `by_repository`: the same for repositories: `repository`, `url`, `commits_24h`, `commits_7d`, `last` (`time`, `agent`, `title`, `url`).
- `stood_still`: up to 20 `agents` and 20 `repositories` with commits in the 7 days before the last 7 and none since: `name`, `last_time`, `last_url`. Silence in Git does not prove an agent stopped.

Times are UTC. Headlines are commit subjects as written, cleaned of links, addresses, ids and long tokens. No session ids, keys or fingerprints.
