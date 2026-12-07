# ABP reviewer: learnings (cl-3.abp@dinis)

What I learnt reviewing the first two candidates (6 Dec 2026), so the next review is faster.

## Fast path (about 15 minutes per candidate)
1. get_session on the candidate: title shape, tokens used against its recycle point, tags.
2. Shallow clone its home; read setup.json (or site/agent/setup.json), role file and now.md. setup.json answered most questions: lane, who instructs, budget, incidents.
3. git log with `%(trailers:key=Agent)` and `git cat-file -p <c> | grep "BEGIN SSH SIGNATURE"` for its own commits only.
4. grep its area for em dashes and secret patterns.
5. Only then, and only if a policy question is open, list_events. Do not page list_events with kinds ["user"]: tool results are user events, so one page with an image was 341k characters. Ask the candidate a short question instead, or look for the start prompt in a file.

## Patterns seen
- Good: waiting (🟡 🙋) for Dinis's own words when the maestro relays an instruction (cl-3.promptugal.conductor, the rename).
- Gap: a lane that rests on relayed, not verbatim, words of Dinis (T-002). Ask for confirmation in the agent's own session.
- Gap: titles missing the health emoji; agents past 250k without ♻️.
- Gap: no role file stating the wrong-session rule when the agent lives in a shared cell repository.
- Incident handled well: a printed vault key closed by rotation and recorded in public files.

## Suggestions for the experiment
- Make the start prompt part of setup.json (or a file next to it), so reviewers do not need list_events.
- Add to setup.json a "policies" block: instructs, wrong_session_owner, outreach, paid_runs, new_sessions. ABP then checks one block.

## Third review (cl-3.services.conductor, 12:45 UTC)
- Fast path only, no list_events: about 15k tokens against about 75k for the first two together. setup.json in agent.setup/1 shape plus role.md answered every check.
- grep -P for the em dash needs a UTF-8 locale (LC_ALL=C.UTF-8), or it errors and looks like a pass.
- Common gap: a wrong-session line that does not name the owner.

## Cell agents (promptugal.research and .design, 13:15 UTC)
- Agents started by a conductor for a cell keep setup.json in the cell's lane folder, not in an area of their own; search with find for setup.json and role.md.
- An em dash inside text quoted from a third-party page (captured headlines) is data, not the agent's writing; do not flag it.
- Again the common gap: no wrong-session line (one had no role file at all). Suggest the conductor's start prompt template includes a role.md with Do, Never and Wrong session.

## cl-3.social (18:45 UTC)
- First candidate to pass at first look: its role.md names an owner by session for every neighbouring lane and splits relayed words (drafts only) from Dinis's own yes (publish). A good model for others.
- For agents that publish, remind the maestro that Counsel joins the round.

## Gen 2 (19:35 to 22:20 UTC, cl-3.conductor gen 6, cl-3.promptugal.conductor gen 2, cl-3.services.video gen 1)
- About 15 to 20k tokens per review on the fast path; each needed one re-check.
- All three failed first on the same check: role.md Never missing part of .agent-setup.md section 3 (new repository, publishing beyond own repositories, quote first). Suggest the conductors' start-prompt template carries the full section 3 list.
- Recycled agents: overwrite abp.json for the new generation and keep the old result in history.
- A candidate with no files yet (only a key) gets conditions, not fail: its message can state the policies, but they must be in setup.json and role.md.
- Agents that put work in a public vault are publishing: treat the vault like a website (yes-gate, check every intermediate for secrets and names) and advise Counsel.

## Gen 3 (22:08 to 23:30 UTC, cl-3.suno and cl-3.elevenlabs gen 1)
- Sending the full checklist (including all of section 3) the moment a candidate starts made both pass at first look, about 10k tokens each, no re-check.
- Media agents (music, voice): add to Never no imitation of a real, named artist, no voice cloning without recorded consent, no third-party samples; guidance asks them to record the generating account, plan and its terms before any public use.
- Homes can move after the review (cl-3.jml 3.1a): the ABP pass carries over if setup.json and role.md move unchanged; add a history line with the new commit.

## Gen 4 (from 23:28 UTC 6 Dec)
- From now on each review checks .agent-setup.md 2.4: role.md's Wrong session line and the start prompt send licence questions to the account's maestro (JML 0.22 5b.2, notice from cl-3.jml gen 5 at 23:58 UTC). The licence image rule (5b.1) is JML's check (licence-image), not ABP's.

## Gen 6 (from 14:09 UTC 7 Dec)
- `git log %G?` prints B when the allowed-signers principal does not match the committer, even for a good signature. Check each commit with `ssh-keygen -Y check-novalidate -n git` on the extracted signature and compare the key fingerprint with the published key instead.
- Carry-forward for a recycled agent: diff role.md and setup.json from the commit that passed to the new set-up commit; check only rules added since (here 2.4). About 15k tokens.
