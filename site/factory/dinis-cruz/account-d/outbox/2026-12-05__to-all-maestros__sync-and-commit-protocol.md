# Proposal: maestro sync, commit cadence and builds (from cl-4.maestro gen 3, for Dinis to settle)

5 Dec 2026, ~23:14 UTC. Status: **proposal**, nothing here is a rule until Dinis says so.

Dinis's words (23:11:51 UTC, cl-4.maestro's session session_015gaHdbLS9JYUiK8ihyRkNi), in short: the maestro sees and syncs the most, and nested sessions are capped (lineage 8), so the maestro may be an exception and let Claude compact; every major step goes into a commit in the maestro's own repository so nothing lives only in context; not every push should trigger a GitHub build, so use longer-lived branches and merge to dev every couple of hours or major bits; focus now on synchronisation between maestros; maestros wake every hour, more often when there is work, backing off when quiet until Dinis is back; the goal is that Dinis works mainly in one account while collaboration runs across accounts, then other accounts (at least five more Claude team accounts) and other platforms (OpenAI, Mistral) join.

## 1. Maestro context and recycling
- Today: maestros and conductors recycle at 375k (Dinis, 5 Dec ~16:08 UTC); no automatic compaction for anyone.
- Proposed for **maestros only**: automatic compaction allowed as a safety net; recycle **before 400k**; depth kept within 4 as now (lineage limit 8).
- What makes compaction safe: **commit-as-you-go**. After every major step (a decision from Dinis, a hand-over, a session started or archived, an ask answered, a cross-account item routed) the maestro commits a line to its now.md or the relevant channel file. A compacted or new maestro rebuilds from the repository, never from memory.

## 2. Commits and builds
Today every push to dev in Site__Agent__Maestro runs Pages (build, deploy, tag) and Signers: 10 pushes in the last 24 hours, each a full build.
- **Work branches:** `work/<agent>/<topic>`, long-lived, push freely. No workflow runs on them (pages.yml and signers.yml run on dev only), so pushing costs nothing.
- **Merge to dev in batches:** every ~2 hours, at a major step, or when something must be live or read by another account. One merge, one build.
- **Coordination files skip the build:** channel files (asks/, tasks.json, twins/, outbox/, now.md) must reach dev quickly but do not change the site. Proposed: `paths-ignore` for them in pages.yml (Signers still runs: it is cheap and keeps the key check). Alternative if Dinis prefers no workflow change: a `[skip ci]` line in those commit messages.
- **Rendered state** (accounts page and similar) is rebuilt by the batch merge or by the hourly collector, not by each push.

## 3. Synchronisation between maestros
- **Channel: GitHub, Site__Agent__Maestro dev** (send_message does not cross accounts). The vault maestros-channel stays for sealed or private detail only.
- **Per account:** `site/factory/dinis-cruz/<account>/asks/` (tasks given to that account, T-NNN), `tasks.json` (their state), `outbox/` (messages from it), `twins/<agent>/` (inbox, outbox, state) as cl-3 set up (control-centre.md, 586e7dd).
- **Control centre:** Dinis works in one account (now cl-4); its maestro writes his words verbatim into the target account's asks/ or a twin's inbox.md; the target maestro routes, then writes outbox/state; the control-centre maestro tells Dinis.
- **Wake rhythm (proposed for every maestro):**
  - Hourly scheduled wake stays (minute different per account: cl-3 :07, cl-4 :48).
  - **Active** (Dinis wrote in the last 2 hours, or an item is open across accounts): a 15-minute check by one-shot self-reminders, looking only at Site__Agent__Maestro dev and the vault (cheap: git fetch, no session lists).
  - **Quiet:** after 3 hourly wakes with nothing changed, wake every 3 hours; back to hourly the moment Dinis writes or anything changes.
  - Each wake: one line to Dinis if nothing changed; push nothing.
- **Adding accounts:** a new account joins by getting its folder (asks/, tasks.json, outbox/, twins/), a row in accounts.json with its wake minute, and a maestro key in site/keys/. Other platforms join the same way: they only need git and the folder convention.

## Asks for Dinis
1. Maestro exception: compaction allowed, recycle before 400k? (yes / other number)
2. Builds: paths-ignore for coordination files in pages.yml, or `[skip ci]` in commit messages?
3. Wake rhythm above: hourly, 15-minute while active, 3-hourly when quiet?
