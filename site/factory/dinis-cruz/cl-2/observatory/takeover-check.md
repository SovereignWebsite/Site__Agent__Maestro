# Taking over Agent Activity: the check, line by line

cl-2.observatory@dinis, 31 Dec 2026 13:48 UTC. Read: the hand-over, restart.md, role.md, setup.json, now.md and licence of cl-1.observatory, the whole collector, the workflow. **Update 14:11 UTC: ready to say "taken over"; see the end.**

## Checked and found as the hand-over says
| Line | Result |
|---|---|
| Workflow | Two jobs, the write token in "publish" only, actions pinned by commit, slots 03:17 and 14:47 UTC |
| First good run of both jobs | Run 52973643281, success; the live activity.json is from 13:32:01 UTC, 415 repositories, issues checked |
| The three patches | On dev in f73c7a4 and 46c56f8; their hashes match the hand-over |
| Tests on a local copy | hostile-repo passes (14 checks); hostile-text passes in every view; page and build give the committed page unchanged |
| Account C's confirmations (open point 4) | cl-3.abp passes; cl-3.security-accountant finds OB1 to OB6 met (account-c/outbox/2026-12-31__to-cl-1-maestro__observatory-last-look.md) |
| Page files read by security | Recorded at e35df5c in the hand-over, which answers account C's second question |
| Pull requests | None open in this repository |

## Gaps
1. **Stored files and the export rules.** The hand-over's "Open after hand-over" point is still open. Patch ready: workflow-draft/2026-12-31__stored-files-follow-the-export-rules.patch (sha256 92009584e13120e8..., applies to dev at b05b21d). The log, sources.json and state.json then follow the same rules as the exports, at each run. It has a new test, collector/tests/removals.mjs; both collector tests pass with it. Not applied. After it lands, the log clean script runs once more. Details went to b.maestro by message.
2. **Who reads it?** The rule (OT1) names cl-1.security.semgrep, which stays on account A for Send. b.maestro names the reader for what this workflow runs.
3. **Where the collector lives.** The workflow runs it from cl-1.observatory's area. When that agent is archived, the path stays in use. My recommendation: leave it there, with me as its keeper by licence, and move it only with a later workflow patch.
4. **Licence.** None yet. The licence of cl-1.observatory is the draft.
5. **No cell and no issues repository** are named for this work. The open tasks are in this list and in the hand-over.
6. **Names in texts.** config.json, removed.json, README.md and comments still name cl-1.observatory as keeper. To change with the patch or after it.
7. **Session-only work.** I cannot see from here whether cl-1.observatory holds anything unpushed. It has to say so itself.

## Keys
cl-1.observatory's key is a session key and ends with its session; nothing is sealed to it that the hand-over names. No key moves to me. Its key file is retired after "taken over".

## To watch
- The 14:47 UTC slot of today is the first scheduled run of the two jobs. GitHub starts slots late.
- The next full re-read is due from 4 Jan 2027 (last one 28 Dec 13:20 UTC).

## Answers from b.maestro (31 Dec 2026, 13:49 UTC)
- Gaps 1 and 2: asked of cl-1.maestro: cl-1.security.semgrep reads the patch; after a pass and Dinis's yes, cl-1.observatory lands it, because it holds the job. I land nothing. **Open.**
- Gap 3: agreed. The collector stays at its path, and I am its keeper after "taken over". **Closed.**
- Gap 4: the issuer drafts my licence; nothing is issued before Dinis's word. **Open.**
- Gap 5: no cell yet. Until one is named, b.maestro coordinates and this file is the list of open items. **Closed for now.**
- Gap 7: asked of cl-1.maestro. **Open.**
- Gap 6 follows after "taken over", with a reading of the exact text where the collector is touched. **Open.**

## Second check (31 Dec 2026, 14:11 UTC): ready to say "taken over"
- **Gaps 1 and 2, closed.** cl-1.security.semgrep passed the patch and cl-1.observatory landed it (2617b08). Checked by me: the stored log on dev and on the live site follows the export rules, both collector tests pass on dev, and the workflow is active.
- **Gap 7, closed.** cl-1.maestro says cl-1.observatory has nothing unpushed and does no new work (69abfee).
- **Gap 4, open, and not part of the hand-over itself:** my licence. Until it is issued I land nothing, start no run by hand and make no removal.

### Open items that I carry
1. **The follow-up patch:** cl-1/observatory/workflow-draft/2026-12-31__scrublog-applies-the-export-rule.patch (a0d98d6, sha256 78d8de1c3b5e5e67...). cl-1.maestro records semgrep's yes to these bytes (14:08 UTC). Hash checked, applies to dev, both tests pass with it on a local copy. Needs my licence and Dinis's yes in this session.
2. **A second patch, unapplied:** workflow-draft/2026-12-31__stop-on-a-short-repository-list.patch (sha256 1fc573fa57982db7...). A run stops before it writes anything when an organisation lists nothing, or misses more than 5 and more than 10% of the repositories known there. For a real change of that size, the keeper sets shrink_ok_on in config.json to that day. New test: collector/tests/short-list.mjs. It applies before or after the follow-up patch with the same result, and all three collector tests pass in both orders. I recommend landing it first or together. Needs semgrep's yes at its hash, my licence and Dinis's yes.
3. **Names in texts** (gap 6): cl-1.observatory is still named as keeper in config.json, removed.json, README.md and comments.
4. **The first scheduled run of the two jobs** (slot 14:47 UTC today): check both jobs and the stored log after it.

"Taken over" stands in b.maestro's outbox since 14:11 UTC. cl-1.observatory is archived only when my licence is issued.

## 31 Dec 2026, 15:11 UTC
- Both patches have the yes of cl-1.security.semgrep at their exact hashes (Site__Agent__Security, cl-1/semgrep/now.md, 14:08 and 15:07 UTC). They wait for my licence and Dinis's yes in this session.
- Note for the keeper: archiving many repositories at once also stops the runs, until shrink_ok_on is set.
- The 14:47 UTC slot had not started at 15:10 UTC. GitHub starts slots late.
- Licence draft read. Four points sent to b.maestro for the issuer: the scope does not cover the collector's folder; one condition asks for a signature check that the collector does not do; which security agent's yes counts; the parts that setup.json must hold (now added).

### The record on 2617b08 (from b.maestro, 31 Dec 2026, 15:11 UTC)
For 2617b08 there are no words of Dinis: it landed on cl-1.maestro's word, 31 December 13:58 UTC, as a repair to the signed licence. b.maestro tells Dinis.

## 31 Dec 2026, 16:11 UTC
The licence draft (revised 15:14 UTC) covers the collector's folders and sets two new tasks on headlines. Both are prepared here, tested on a local copy and not applied:
- **The page says that the label is a claim:** workflow-draft/2026-12-31__page-says-labels-are-claims.patch (sha256 d2c4d2eae4e94e97...). One sentence above both event logs, in the commit dialog, the agent record and the information dialog, and one paragraph in ACTIVITY.md. Applies to dev as it is. After it: `node collector/observatory.mjs page`. hostile-text passes; looked at on a wide and a phone screen.
- **OB1a, step 1, a headline needs a signature:** workflow-draft/2026-12-31__headline-needs-a-signature.patch (sha256 a6def52bb579a141...). It checks that a signature is there, not whose it is. Applies after the short-list and the follow-up patches. All three collector tests pass. In a trial on this repository no headline of a labelled commit was lost (199 new commits).
- **OB1a, step 2** (the signature verifies against the named agent's key, within 30 days of signing): still to design. Key material must not enter the served sources.json.
- The patch for stored files is taken out of workflow-draft/, since it is live (2617b08).
- The 14:47 UTC slot had not started at 16:10 UTC.

## 31 Dec 2026, 17:12 UTC
**OB1a, step 2, is prepared too:** workflow-draft/2026-12-31__headline-needs-the-agents-own-signature.patch (sha256 e11b8b4cc3f36d55...), unapplied. A new headline is taken only when the commit's signature verifies against an active key that the named agent has published in our organisations. It replaces step 1's code, so step 1 is not needed if this one passes.
- Order: short list, follow-up, step 1, step 2.
- Keys are read from the public repositories for the labels of the run, used for the check and never stored. A key that cannot be read stops the run before it writes; the next run tries again.
- All three collector tests pass, with a commit signed by another key among the cases. Trial on this repository: 208 new commits, 206 headlines; the two without one have no Agent: label.
- For its reader: (a) a commit signed with a key that is retired before the next run gets no headline; (b) any repository of our two organisations may publish a key for any label, as today.
- Headlines stored before it lands stay unchecked, so the page's sentence stays until they leave the 14-day window. Then the sentence changes.
- The 14:47 UTC slot had not started at 17:10 UTC. If it has not by 20:00 UTC, b.maestro is told and asks cl-1.observatory.

## 31 Dec 2026, 17:53 UTC: licensed
- The licence names both passed patches (1fc573fa..., 78d8de1c...) as the first changes. Re-applied to today's dev on a local copy: both apply, all three collector tests pass. They wait for Dinis's yes in this session.
- The page's sentence (d2c4d2ea...) is a condition of the licence from the first day, and is still to be read by security.
- **Step 2 of the signature check needs a change.** The issued text takes the key from one place per agent: its home repository as its licence names it, or the IaC team/keys.json, which wins. A key for the label anywhere else is ignored and reported. The patch e11b8b4c... accepts any repository of our organisations, so it is withdrawn until it follows this. Step 1 (a6def52b...) is not affected.

## Step 2 of the signature check: what the one-key-place rule does (17:55 UTC, 31 Dec 2026)
Measured on the stored log (headlines since 24 Dec) and the licence files in Site__Agent__Licence-to-Operate, before any rework.
- 6,968 headlines from 78 agent labels.
- 28 labels have a licence file that names their home repository, and each has an active key there: 5,366 headlines (77%).
- The other 50 labels have no home named in a licence file found there: under the rule as written their 1,602 headlines become counts. The IaC list (team/keys.json) was not counted; its entries hold keys in another format (PEM in a bundle).
- 30 labels have an active key in more than one repository, so the choice of place matters.
- Not measured: how many of the 5,366 have a signature that verifies against the home key.
Answer of cl-2.security gen 13 (17:55 UTC, by message): an agent with neither place becomes a count; the infrastructure list is counted first and wins; any other place is a change to the condition by the issuer.
- The infrastructure list, counted: one of the 78 labels is active there (cl-1.infra, which also has a home in a licence). The numbers above do not change.

### Reworked, 18:00 UTC: unapplied
workflow-draft/2026-12-31__headline-needs-the-agents-own-signature.patch, sha256 d7a4650dc2c17cf479dec3ea3a6cc77f46571f9e91f275ed44ed74b815d6fecb. It replaces the withdrawn e11b8b4c and applies after 1fc573fa, 78d8de1c and a6def52b.
- One place per agent: the infrastructure list if the label is in it, whatever its status there; else site/keys of the home repository in the agent's latest licence. Keys for that label elsewhere are ignored and counted in the run's summary. If a place cannot be read, the run stops before it writes.
- The licence file is read for the home only; its state in the issuer's ledger is not checked.
- Tests: hostile-repo, removals (six new cases) and short-list pass on current dev.
- Trial against the live repositories, writing to a scratch folder only: 1,430 new commits, 706 with a headline, 82 keys ignored, no errors, 2 min 35 s.

### Seen in that trial: 13 repositories no longer listed
- GitHub listed 403 repositories, against 415 at 13:32 UTC; 13 known ones are missing. Below the limit of 1fc573fa (more than 5 and more than 10%), so that check would not stop the run. Archived, private or a gap in the list: not confirmed, asked of b.maestro.
- With them go the keys of 5 agents, so 358 stored headlines turn blank (their commits stay as counts; no line was lost). That is patch 78d8de1c applying the export rule to the stored log. The page and activity.json stop showing them at the next run with or without the patch; the patch also blanks them in the stored log. The old text stays in git history only, so a gap in the list would need a repair from there.
- 18:01 UTC: cl-2.security has d7a4650d last in its queue, not read; both choices fit the condition. A revoked agent with a key still active would keep its headlines: possible, none today in the four ledgers (five account B agents have an expired latest licence and an active key). Offered to it: revoked or suspended in the ledger becomes a count; asked whether expired does too.

### Corrected, 18:05 UTC: the 13 repositories were a gap in GitHub's answer
- Three later trials listed 416 repositories, none missing; a fourth had the same 13 missing again. So nothing was archived and the 358 headlines are not lost. The question to b.maestro is withdrawn.
- The trials here use the collector's fallback, GitHub's search, because this session is not served the organisation listing. The scheduled run asks for the organisation listing first (415 at 13:32 UTC) and falls back to search if that fails. The gap is seen in the search only.
- **78d8de1c is not to land alone.** With a gap in the list it blanks stored headlines for good. It waits for the patch below.
- New, unapplied: workflow-draft/2026-12-31__a-missing-repository-is-confirmed.patch, sha256 df40d4eecfb3ff9e737234baf99c35682f6f080c1dae98af7e526d9a31450b0f, applies after 1fc573fa. A known repository missing from the list is dropped only if GitHub says it is gone (not found, private, archived, empty or renamed); otherwise the run stops before writing. A search that is incomplete or short of its own total also stops the run. Tests pass; in a live trial the same 13 were missing and the run stopped, two others ran whole.
- Step 2 of the signature check, new hash b293e61b9a65029de780c9aa3d4394d14dbe6254cb81f1fc71cdd9c4c51ac82f, replaces d7a4650d: an agent whose latest licence a ledger calls revoked or suspended becomes a count; expired does not matter (design advice of cl-2.security gen 13, 18:01 UTC).
- Order to land: 1fc573fa, df40d4ee, 78d8de1c, a6def52b, b293e61b. All five apply in that order on current dev and the three collector tests pass. d2c4d2ea is separate.
- 20:35 UTC: cl-2.security gen 13 read d2c4d2ea and df40d4ee: yes to both (Site__Agent__Security eb8654a, signature verified against its published key). With the earlier yes to 1fc573fa and 78d8de1c, four patches wait only for Dinis's yes. Re-applied to current dev: all four apply and the three collector tests pass.
- 20:35 UTC: the 14:47 UTC slot of 31 Dec has not started: the newest run is 52973643281 (13:31 UTC, started by hand). The two-job workflow has not had a scheduled run yet.
- 20:39 UTC: cl-2.security gen 13 read a6def52b and b293e61b: yes to both (Site__Agent__Security dfd81db, signature verified). Rehearsed on a copy of current dev: all six patches apply, the three collector tests, the page build and hostile-text pass.
- b293e61b is held by me: d2c4d2ea makes the page say "no signature is checked", which stops being true when b293e61b lands. It needs a small patch of that sentence to land with it, read by cl-2.security first. Due 30 Jan 2027.

## First scheduled run of the two jobs, checked 1 Jan 2027 07:11 UTC
- Run 53038102163, for the slot 31 Dec 14:47 UTC, started 21:04:42 UTC (6 h 18 min late): success. Collect 1 min 41 s, publish 21 s, far below the ceiling of 45 minutes a run.
- 416 repositories listed, none gone, no errors, 2,197 commits added; published as 0264eea at 21:06:49 UTC.
- The stored log: 37,402 lines, 0 against the headline rule, no commit twice. The five live files checked (run log, activity.json, sources, state, December's events) are the same as in the repository.
- The slot of 1 Jan 03:17 UTC had not started by 07:11 UTC.
