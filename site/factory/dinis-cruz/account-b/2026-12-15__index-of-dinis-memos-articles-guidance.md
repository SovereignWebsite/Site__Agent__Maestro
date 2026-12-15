# Where Dinis's memos, articles and guidance live (index, 15 Dec 2026)

Kept by b.maestro (account B). Dinis asked "whether one place holds all his voice memos, articles and guidance/ideas made from them". Short answer: no. There is no single index. Each account keeps its own, and the newsroom keeps the articles. This page lists what exists as of 15 Dec 2026 about 15:30 UTC. Counts are files counted in shallow clones today; no vault was opened.

## Existing indexes found
1. Newsroom articles index, https://newsroom.sgit.ai/articles/index.md (public; read today): the only index that covers a whole kind of material.
2. account-b/guidance/index.json (Site__Agent__Maestro): an index of Dinis's own words in b.maestro's session, "one page each, by date"; last updated 26 Nov, 17 memos listed.
3. account-b/ideas.json and Site__Agent__Maestro__Claude__6 account-f/ideas/index.json: small idea lists (4 and 6 ideas), both from late November.

Nothing else calls itself an index of memos or guidance (grep of Site__Agent__Maestro, Site__Agent__Decisions, Site__Factory, Site__Agent__Journalist, Site__Agent__PA, Site__Agent__Conductor and the maestro homes for "voice memo", "guidance", "ideas", "index").

## The places

### Articles
1. Newsroom, sgit.ai: 667 articles, 4 desk notes, 5 collections, dated 17 Aug to 15 Dec 2026 (index header and dates, read today). Several are made from voice memos, for example the founder's-site recipe article. Includes "A home, a cell and a workplace" (14 Dec), the brief now in CLAUDE.md. Keeper: the newsroom's journalist sessions; account F's list of 25 Nov names "newsroom.sgit.ai | write article" (account-f/sessions.json). The current keeper is not recorded in the files read.
2. Account drafts: account-a/articles (1 file), cl-1/articles (drafts), Site__Agent__Maestro__Claude__6 account-f/articles (1 file, 2 Dec).

### Voice memo captures and verbatim words
1. account-b/guidance/ (Site__Agent__Maestro): 23 files, 19 Nov to 7 Dec, 16 of them "-verbatim"; kept by b.maestro. Not added to since 7 Dec.
2. account-b/messages.md: every line from Dinis in b.maestro's session, verbatim where marked, to 15 Dec; kept by b.maestro. This is where account B's guidance has gone since 7 Dec.
3. Site__Agent__Maestro__Claude__1 cl-1/memos/: 3 memos from Dinis's voice notes, 10 to 11 Dec (for example the sovereign health check MVP); kept by cl-1.maestro.
4. cl-8/now.md (Site__Agent__Maestro): Dinis's words verbatim with event ids, 3 to 13 Dec; kept by cl-8.maestro.
5. Cell files: for example Site__Agent__Conductor cl-2/crm/2026-12-15__dinis-feedback.md (CRM feedback F1 onwards, 15 Dec), kept by cl-2.crm.conductor. Other cells keep similar files in their own areas; not counted.
6. Vaults: the Black Hat Europe daily notes and drafts are in vault lw6wfak9, days/2026-12-08 to 10 (account-b/outbox/2026-12-10__to-cl-8-maestro__crm-and-black-hat-follow-up-move.md); keys held by the CRM cell. Not opened here, so contents not counted.

### Guidance and standing rules
1. CLAUDE.md at the root of Site__Agent__Maestro: the standing rules for every agent, each with Dinis's words, date and session (3 to 14 Dec); kept by the maestros, copied into homes.
2. account-c/guidance.md (Site__Agent__Maestro): "Dinis's strategic guidance" for account C, served on the maestro site; kept by cl-3.maestro.
3. cl-8/guidance/ (Site__Agent__Maestro): 7 files, 3 to 5 Dec; kept by cl-8.maestro.
4. Site__Agent__Maestro__Claude__6 account-f/plans, notes and decisions: PrompTugal plans and Dinis's words, 25 Nov to 7 Dec; kept by cl-6.maestro.
5. Rules of the behaviour policy (R1 to R17) live in Site__Agent__ABP (cited in CLAUDE.md and account-d/restart.md in Site__Agent__Maestro__Claude__4); not cloned today.

### Decision records
1. Site__Agent__Decisions site/records/: 67 records, 23 to 28 Nov.
2. Site__Agent__Decisions site/factory/dinis-cruz/: account-f/records 134 (26 Nov to 7 Dec), cl-8/records 88 (3 to 10 Dec), account-d/records 8 (3 to 6 Dec). Kept by each account's decisions agent.
3. account-b/decisions/ (Site__Agent__Maestro): 18 files, 19 Nov to 2 Dec; account-b/decisions.json.

### What waits on Dinis
1. Site__Agent__PA account-b/attention.json (updated 15:15 UTC 15 Dec), kept by cl-2.pa; cl-1.pa keeps cl-1/pa/open-questions.md in Site__Agent__Maestro__Claude__1.

### CRM ideas and vision
Dinis clarified (15:30 UTC 15 Dec, relayed by b.maestro) that the index he wants now is of his CRM product ideas, vision and guidance, as an onboarding brief for the ChatGPT team. cl-2.crm.conductor is writing that brief in Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/ (being written 15 Dec; commit to follow). This page points to it and does not repeat it. Its sources include the CRM feedback file above and the CRM cell's map (e827025).

## Gaps
1. Account B's guidance index stopped on 26 Nov and its guidance folder on 7 Dec; since then Dinis's words sit in messages.md lines.
2. Each account keeps its own pattern (guidance folders, memos folders, now.md lines, cell files), in four different repositories.
3. Articles are indexed well, but nothing links an article to the memo it came from, or a rule in CLAUDE.md to the article that explains it.
4. Vault material (daily notes, transcripts) has no public pointer list.
5. Keepers of the newsroom and of cl-6's records are not current in the files read.

**Proposal (not decided):** one index, as a JSON file with a rendered page, at Site__Agent__Maestro site/factory/dinis-cruz/dinis-index.json, kept by each account's PA: every new memo, verbatim capture, article or rule gets one row (date, kind, where, who keeps it, and the id of what it led to), with vault items by vault id and path only. b.maestro seeds it from this page; the router checks once a day that new captures have rows. Dinis decides whether to adopt it and who keeps it.
