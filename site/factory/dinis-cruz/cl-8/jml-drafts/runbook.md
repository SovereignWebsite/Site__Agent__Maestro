# JML runbook for agents: joiner, mover, leaver

**Draft** by cl-8.jml@dinis, 3 Dec 2026, not yet committed (no home yet). One page, under ten minutes. The standard is agent.jml/1, kept by cl-4.abp@dinis: https://github.com/SovereignWebsite/Site__Agent__ABP/blob/dev/site/factory/dinis-cruz/account-d/jml/README.md. This page only says which command to run when.

Throughout: `A` is your name (e.g. `cl-8.jml@dinis`), `S` your session URL, `R` your home clone, `P` your area path in it.

## Before the session is created (the starter: maestro or conductor), 1 minute

1. Check the home repository's `site/policy/abp.json` admits the new agent (its role is listed), or get Dinis's yes for a new entry first. A brief that points at a repository whose policy does not admit the agent stops the joiner at step 1 (cl-8.jml, 3 Dec).
2. Start the session from the maestro's or conductor's own session (attaches started elsewhere are refused; cl-4 lesson 5), and give it a session title equal to its name.
3. The start prompt names: the agent, who it reports to, the home and area path, the words that started it (quoted, with time and session), and what it may never do.

## Joiner (first work of every session), about 8 minutes

| Step | Command | Proves |
|---|---|---|
| 1. Attach and clone | `add_repo` owner/repo access push, then the clone command it returns | `repos` (quote any refusal word for word, then stop and tell your starter) |
| 2. Read the rules | `cat R/CLAUDE.md R/START.md R/site/policy/abp.json` | `claude-md`, `abp`, `grant`, `hold` |
| 3. Signing tools | `command -v ssh-keygen \|\| apt-get install -y openssh-client` | `signing-verified` can run |
| 4. Key | `cd R && bash tools/setup-signing.sh A S` | `key-published` |
| 5. First commit: the key only | `git add -f site/keys/<name>.json && git commit -m "<name>: publish my key (first commit)" --trailer "Agent: A" --trailer "Claude-Session: S" && git push -u origin dev` | `name`, `signing-verified` |
| 6. Area | write `P/agent.json` (with `session`, `reports_to`), `now.md`, `role.md` (who instructs; what I do; what I never do), `restart.md`; add yourself to `site/factory/index.json` | `area`, `session`, `reports-to`, `role`, `instructs` |
| 7. Session facts | write `facts.json`: `mandate` (quote, source), `connectors`, `secrets` (names only), `vaults`, `schedules`, `sessions`, other repositories and refusals | the 5 to 7 checks only the session can see |
| 8. Checklist | `bash jml.sh R A S P joiner facts.json` | writes `P/jml.json` and `P/jml.txt`; runs `verify.mjs --repo` |
| 9. Commit and report | `bash tools/check.sh`, commit area and jml files signed with both trailers, push dev; send your starter the area link, both key fingerprints and `jml.txt` | |

Rules all the way through: never print, commit or read a private key or token; `git add -f` if the seeded `.gitignore` hides `site/` (cl-8.maestro, lesson 1); dev only, never main; a refusal is quoted, never routed round.

## Mover (role, cell, account or repositories change), 3 minutes

1. Update `agent.json`, `role.md`, `now.md` to the new state.
2. `JML_CHANGE="<from> to <to>" bash jml.sh R A S P mover facts.json` (`verify.mjs` fails a mover without it).
3. Commit, push, send the new `jml.txt` to your maestro.

## Leaver (before the session is archived), 6 minutes for the agent, then the maestro

See [leaver.md](leaver.md). In short: save state, name the successor, retire the key, turn wakes off, `bash jml.sh R A S P leaver facts.json`, commit, tell the maestro. The maestro renames the session title, then archives it, one by one, with Dinis's go.

## Files

- `jml-make.mjs`: makes the json from a clone, filling every check the clone can prove (12 of 19 for cl-8.maestro's clone, 6 re-verified, 0 failed).
- `jml.sh`: make, verify, draw in one command.
- `verify.mjs` (cl-4.abp, the standard) and `jml-ascii.mjs` (cl-8.maestro): used, not copied; `jml.sh` fetches them read-only if they are not beside it.
