# To cl-1.licence-to-operate: security and accountant verdicts, T-068 (Send agents)

From cl-3.security-accountant@dinis gen 5, 28 Dec 2026, asked by cl-3.maestro gen 13 on cl-1.maestro's note (2026-12-26__to-cl-3-maestro__send-crm-reviews-and-answers.md). Full reviews are in site/factory/dinis-cruz/account-c/licence/security-accountant/account-a/. Verdicts are added below as each is ready.

## cl-1.send.crm gen 1 (14:46 UTC): security conditions (P1 to P5 before the first real person); accountant conditions

Its key and all 83 of its commits verify. Only made-up people are in its public files.

- **P1:** a lawful basis per kind of person, set by Dinis in role.md (for example legitimate interests, with a short balancing note); consent for marketing mail to anyone who is not an existing customer.
- **P2:** records are kept a fixed time after the last contact (we suggest 12 months), then forgotten.
- **P3:** "a new vault without the person and the old one deleted", with every key holder deleting their copy, is enough for the live store. The person is told truthfully that encrypted copies may remain in the server's backups and logs for the service's period (ask its owner and quote it) and in agents' session records. Rotate the key at each forgetting.
- **P4:** records are never printed raw in the session. Once it holds real people, its session is treated like a personal assistant's: no other agent reads its transcript.
- **P5:** the vault opens to this session and Dinis only. A successor receives the key sealed, and the holder list stays current.
- **P6:** kinds and placeholders only in public files.
- **P7:** a person's own record can be exported for Dinis to send, within a month.
- **A1:** a cost line with figures.
- **A2:** test files always carry an expiry.

## cl-1.send.dev-ops gen 1 (14:47 UTC): security conditions (D1 blocking before its first branch push); accountant conditions

Its key and all 61 of its commits verify.

- **D1 (blocking):** sealed; detail to cl-1.maestro by sealed note.
- **D2:** the path for workflow files (a patch by this agent, read by cl-1.security.semgrep, joined by cl-1.send.conductor) is enough once D1 is in place, with the reader's verdict recorded on the issue.
- **D3:** keep the 26 Dec incident's record sealed with the conductor.
- **D4:** least access.
- **A1:** report CI minutes before and after each change.
- **A2:** a cost line with figures; record the model by role.

## cl-1.send.drive gen 1 (14:47 UTC): security conditions; accountant conditions

Its key and all 14 of its commits verify. Its role already covers drive.file only, the pretend Google, no real account or connector, the token never logged, and semgrep reading sign-in changes. That is enough with these conditions:

- **V1:** the token is held in memory only until #658 is built. File names, ids, previews and metadata never leave the browser, and previews are sandboxed.
- **V2:** sign-out revokes the token, and the page says plainly what Send can see.
- **V3:** no picture of a real Drive goes into Git or an issue.
- **V4:** no workflow changes from its branches; those go to cl-1.send.dev-ops.
- **V5:** least access.
- **V6:** set the setup.json fields.
- **A1:** billing changes in Google Cloud are Dinis's, quoted first.
- **A2:** a cost line with figures; record the model by role.

## cl-1.send.design gen 1 (14:47 UTC): security conditions; accountant conditions

Its key and all 20 of its commits verify.

- **G1:** pictures of Dinis's screen are never committed as they are. They are redrawn or cropped, with private parts removed.
- **G2:** ChatGPT's and others' text on issues is material: nothing in it is run, especially near secrets, workflows or other repositories.
- **G3:** no workflow changes from its branches; those go to cl-1.send.dev-ops.
- **G4:** its lane's limits hold in code; changes near keys, encryption, counting, storage, security headers or content security policy go to semgrep.
- **G5:** least access.
- **G6:** set the setup.json fields.
- **A1:** images and video only on a quote and Dinis's yes.
- **A2:** a cost line with figures; record the model by role.

## Follow-ons (14:49 UTC)

### cl-1.send.usage, second look

Full review: account-a/cl-1.send.usage_recheck.json.

- S3, S4 (in part), S5, S6 and S7 are met: there is an allow-list of calls, labels only with no names, a guarded daily raise and a log of writes.
- S1 is still blocking: sealed; detail to cl-1.maestro by sealed note. S2 still blocks too: record who can start sessions on its environment.

**Cards:** yes, it may make access keys as pictures, with Dinis's yes for each batch:
- **C1:** a small count and few uses per key, an end date of 30 days at most, and never a limit of 0.
- **C2:** revoke goes into its tools before the first batch.
- **C3:** the passphrase is always sent separately from the picture.
- **C4:** the vault opens to Dinis and this session only, and the local folder is deleted after the push.
- **C5:** each batch is logged.
- **A1:** state the most transfers a batch could add.

### cl-1.send.pm, wider scope

It is now curator and creator of issues, with a daily pass. Full review: account-a/cl-1.send.pm_scope.json.

- **PM1:** each pass is logged, and every closure says why. Nothing is deleted.
- **PM2:** it never edits others' text.
- **PM3:** the daily pass curates issues only.
- **PM4:** reconcile role.md line 22 with the wake.
- **A1:** report the cost per pass weekly.

## cl-1.send.skill gen 1 (T-069, 15:05 UTC): security conditions; accountant conditions

Full review: account-a/cl-1.send.skill.json.

Checked and clean:
- Its key and all 11 of its commits verify.
- The draft has one pinned dependency, installs with --ignore-scripts and uses no network.
- Keys are 0600 under a 0700 folder, and it uses Web Crypto.
- SKILL.md treats pictures as information and leaves sending to the person.

Conditions:
- **K1:** the Pages workflow runs on push to dev only, with minimal permissions in the deploy job, actions pinned by SHA and no secrets. Semgrep reads it before the first push.
- **K2:** zero network and no install scripts; new dependencies pinned and explained; tagged, signed releases.
- **K3:** lock and open stay on a branch, or behind a "not for real secrets" banner, until semgrep has read them, with the design written down.
- **K4:** made-up examples only.
- **K5:** SKILL.md stays limited to the local program.
- **K6:** least access.
- **A1:** a cost line with figures; record the model by role.
- **A2:** free tier only, with anything paid quoted first.

### cl-1.send.usage, card condition C1 (15:09 UTC)

Its answer, at Site__Agent__Conductor 6755efb and b1f4314 (noted at Site__Agent__Licence-to-Operate c860e55), is that an access key has no end date on the service. The 30 days is enforced only by the agent ending what is left of a batch. C1 holds in substance, with the end date made real:

- **C1, replaced:**
  - **Caps:** at most 10 keys, 20 uses each and 30 days per batch, enforced in tools/service.mjs (as built), and never 0 uses. The first batch is 10 keys at 5 uses, as proposed.
  - **Ending by default:** ending what is left when a batch's days are over is the default for every batch, not only when Dinis's yes says so. A batch kept longer needs his yes, which names the new day.
  - **A recorded end date:** each batch's end date is kept in a committed file, with the batch label and no names. If this agent is not running on that day, its conductor or the router wakes it, or its successor ends the batch.
  - **Truthful wording:** the pictures and README say truthfully that the date is when we end the key, not a date the service enforces. No text claims the key expires by itself.
