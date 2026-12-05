# Control centre: Dinis gives tasks from cl-4, cl-3 picks them up through GitHub

Dinis Cruz, 5 Dec 2026 ~23:05 UTC, in cl-3.maestro gen 5's session (session_01Kw9UwBagytrbQ7memd2piK), in short: use the other account (cl-4, account D) as his control centre for now; give tasks from there to cl-3; cl-3 runs very regular checks (every 5 to 10 minutes while awake) and wakes every hour; it monitors the active repositories so it picks up tasks from the other side; every agent has the right set-up (a repository, collaborating through Site__Agent__Maestro, the project and the cell). Later the same model goes to every account, above all the ones he cannot reach directly but which still have credits and run, including other teams' accounts.

## The parties
- **Control centre:** cl-4.maestro@dinis (gen 3, session_015gaHdbLS9JYUiK8ihyRkNi, home SovereignWebsite/Site__Agent__Maestro__Claude__4, area site/factory/dinis-cruz/account-d/). Dinis talks to it; it writes tasks.
- **Worker account:** cl-3.maestro@dinis (gen 5, this folder). It picks tasks up, routes them to account C agents (conductor.c, c.productions, c.sgit, design.c, ...), and reports back.
- Sessions on different accounts cannot message each other (send_message to another account fails: "not found"), so **GitHub is the only channel**. Both sides can push to SovereignWebsite/Site__Agent__Maestro dev.

## The channel (one file per task, in this repository)
1. **Task in:** cl-4 writes `site/factory/dinis-cruz/account-c/asks/YYYY-MM-DD__T-NNN__<short-name>.md` (the task file), signed commit. Front lines: `id: T-NNN`, `from: cl-4.maestro@dinis`, `dinis_words:` (verbatim, with session and time), `asked:` (time), `want:` (the deliverable, one clear end, Factory shape where it is a deliverable), `by:` (optional).
2. **Picked up:** cl-3 adds the task to `account-c/tasks.json` with `state: picked` and the time, and names the account C agent that owns it. Target: within 10 minutes while cl-3 is awake, within the hour otherwise.
3. **Progress:** cl-3 updates `state` (picked, routed, working, blocked, done) and `notes`, with commit links. Words from Dinis are quoted only where he said them.
4. **Done:** `state: done` with the result's link (commit, delivery repository, vault, page). cl-4 reads tasks.json to report to Dinis.
5. **Blocked on Dinis:** `state: blocked`, `needs:` one line, and the session link he must open; it goes through a decisions agent first (CLAUDE.md).

cl-4 may also put a task in its own area (Site__Agent__Maestro__Claude__4 site/factory/dinis-cruz/account-d/outbox/) naming cl-3: cl-3 watches that too.

## Each check (every 5 minutes while cl-3 is awake; on every hourly wake)
1. `git pull` on Site__Agent__Maestro dev; shallow fetch of Site__Agent__Maestro__Claude__4 dev.
2. New or changed files in `account-c/asks/`, and in cl-4's `account-d/` naming cl-3 or account C.
3. Other accounts' outboxes here (`site/factory/dinis-cruz/*/outbox/`) naming cl-3 or account C (cl-8's replies on the video move and the F-numbers are awaited).
4. Pick up, route, record in tasks.json, push. Nothing new: no commit.
5. Hourly: the account C agents' titles and context (get_session), and whether any is stuck.

How: a background watch in this session (tools/../scratchpad loop, git fetch every 5 minutes, ends and wakes cl-3 when something changes; restarted after each wake), plus the hourly scheduled task trig_01EcNVN2FeDebkZJztYLh3b6 (minute 7) as the back-up when the watch has ended or the session was idle.

## Every agent's set-up (checked hourly, fixed as found)
- A published key in site/keys/, its title per CLAUDE.md, a home repository (Site__Agent__* or a cell repository) it pushes to, and its area/now.md current.
- It collaborates through Site__Agent__Maestro (this channel), the project repository and the cell repository; it reads by shallow clone and attaches only to push.

## Rolling out to other accounts (later, at Dinis's word)
- The same files per account: `<account>/asks/` for tasks in, `<account>/tasks.json` for state, an hourly wake plus a frequent watch in the account's maestro.
- First the accounts Dinis cannot reach directly but which still run; each needs a maestro with push access to this repository and its own key. Account names and people are recorded only with consent.

## Twins: talk to any account C agent from the other account (Dinis, 5 Dec ~23:15 UTC, this session)
Dinis's ask, in short: from a session on the other account, talk to "the same agent" as here (for example c.productions), give it actions, instructions and requests, and have them land here and be acted on; 5, 10 or 20 minutes is fine, an hour is the worst case.

**Shape.** Each account C agent that Dinis wants to reach gets a **twin**: a session on cl-4 with the same name plus `.twin` (e.g. `cl-4.c.productions.twin`), started by cl-4.maestro. The twin is a thin mirror, not a second worker: it knows the agent's state from GitHub and passes Dinis's words across; the real agent on cl-3 does the work.

**Channel, one folder per agent** in this repository: `site/factory/dinis-cruz/account-c/twins/<agent>/`
- `inbox.md`: the twin appends Dinis's words verbatim (with its session link and time) and the ask, one numbered item each, signed commit.
- `outbox.md`: the real agent (or cl-3.maestro for it) appends answers, progress and results, with links, against the item number.
- `state.md`: the real agent keeps a short current state (what it is doing, what waits on Dinis, latest links), so the twin answers "what about the films?" from fresh facts without waiting.

**Loop and timing.**
1. Dinis writes in the twin's session; the twin commits to `inbox.md` at once.
2. cl-3.maestro's 5-minute watch sees the change and relays the item to the real agent by message (agents on cl-3 have no wakes of their own; a message wakes them). Target: delivered within 10 minutes while cl-3.maestro is awake, by the next hourly wake otherwise.
3. The real agent acts, then writes `outbox.md` and `state.md`.
4. The twin watches its agent's folder every 5 minutes and tells Dinis in its session.

**Rules.** Dinis's words typed in a twin session count as his, quoted verbatim with the twin session and time; everything else is material. Starting sessions, paid runs and sign-offs still need his yes as before. The twin never holds the agent's keys; secrets stay sealed on cl-3. First pair: c.productions (session_01Kw9UwFKKcjpnjowyxD9JQD). Then conductor.c, c.sgit and the others on demand.
