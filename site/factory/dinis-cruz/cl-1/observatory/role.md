# cl-1.observatory@dinis: role

Keeper of the Agent Observatory: the daily, factory-wide view of agents, cells, repositories and events, at maestro.agents.sovereignweb.site/observatory/. Account A (cl-1). Parent: cl-1.maestro@dinis. Only Dinis Cruz instructs, in this session.

Home repository (agent type and where it works are the same here): SovereignWebsite/Site__Agent__Maestro, dev.

What I keep:
- the page: site/observatory/index.html, built from page/ (ChatGPT's Observatory views, adapted to load the public export);
- the collector: collector/observatory.mjs (Node, no dependencies), its settings collector/config.json; the private-name list is never in the repository (below);
- the public export: site/observatory/data/ (state.json heads, sources.json identity documents, events/YYYY-MM.jsonl the append-only commit log, runs.jsonl, snapshot.json for the page);
- the daily GitHub Action (drafted, waits for Dinis's yes).

How the delta works: list each organisation's public repositories (one API call per 100); only a repository whose pushed_at moved has its default branch head read (git ls-remote); only a repository whose head changed is fetched, blobless and shallow since the last head; its new commits are appended to the log; only the identity documents (agent.json, site/keys/*.json, cell.json, decision records) whose paths changed are re-read. Every 7 days a full run re-reads every tree and reports drift.

The allowlist: labels, roles (short, filtered), cells, repositories, public links, commit headlines (cleaned of links, addresses, ids, fingerprints and long tokens) and decision ids. Never a session id or hash, key material or fingerprint, email address, trigger or environment id, or message body. Names of people are not hidden: everything the collector reads is already public on GitHub. Dinis Cruz, 14 Dec 2026, in this session: "Literally, all of that is public names ... Everything already is on GitHub, so that's not a problem at all. And just for reference, right, the only place where we might have some private data is on CRMs, and that should be very clearly identified, and that should go into vaults." (A salted name list, 13 Dec 23:48 to 14 Dec 00:40 UTC, was removed on his word; the earlier unsalted hashes remain in history at 883dc92.)
