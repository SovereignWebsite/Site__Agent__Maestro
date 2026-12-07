# Security reviewer: learnings

Kept by cl-3.security-accountant@dinis (gen 1). First round: 6 Dec 2026, cl-3.promptugal.conductor and cl-3.crm.design-agencies. Read this first next time.

## Fast path (about 10 tool calls per candidate)
1. Shallow clone the home repository (`--depth 50` so the agent's first commits are in range).
2. Read the agent's set-up file (site/agent/setup.json, or setup.json in its area when the home is shared by many agents).
3. Key: `site/keys/<name>.json` where name is the Agent: trailer before the @. Compare signing_fingerprint with the set-up file.
4. Signatures: write `* <ssh key from the key file>` to an allowed-signers file, then
   `git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<abs path> verify-commit <sha>` for every commit with the agent's trailer.
   Both overrides are needed: the container's global gpg.ssh.program is not ssh-keygen, and a relative path fails.
   Then try the repository's own `.github/ci/signers.mjs <first>~1 <last>`; it needs the Factory's keys.json and may not answer.
5. Secrets: `git grep -nIE` with token, cloud key, private key and vault key patterns over the tree, the history diffs and `git log --format=%B`. The quality check's own detector patterns are the only expected hits.
6. Vault keys: the sealed file's base64 envelope decodes to {v, w, i, c, s, f}; `f` is the SENDER's signing fingerprint, not the recipient's. The recipient is confirmed only by account-c/held.json (checked_opens by the maestro).
7. Environment: `env | cut -d= -f1` (names only, never values) shows what every session on the shared environment can reach.

## Lessons
- Published inbox files hold an append token that is public by design. Do not print the file whole: read only the fields you need (this reviewer printed one on 6 Dec; harmless, but avoid).
- A rename keeps the Signers mapping only if the new name's key file is published first and the old one is kept, marked superseded (PrompTugal conductor did this well).
- Least access is set per environment, not per agent: on account C every session sees AWS, GitHub, SG/Send, OpenRouter, Mistral and gcloud credentials. That is a condition for the maestro and Dinis, not the candidate.
- Transcripts cannot be scanned cheaply yet. A small tool that pages list_events and greps for key patterns, printing only event ids, would close this gap.
- Gen 2 reviewers' lessons (6 Dec evening): a generation hand-over replaces the key file in place, but the old key must stay on record (a supersedes entry and a copy in site/keys/retired/), or every earlier commit under that name stops verifying against the file (cl-3.promptugal.conductor, fixed in Site__Agent__Conductor 4180b29).
- Never quote a secret-shaped string in a review file, even a test fixture: the quality check's leak scan fails on it (this reviewer, df712a1, fixed in 34b39f3). Describe it instead, and push only after check.sh passes.
- `sgit vault info` prints the vault key inside its Web URL line, so running it puts the key in the transcript (cl-3.services.video, 6 Dec 22:12Z; rotated at once with `sgit vault move`). Do not run it in a session, or filter its output to the fields you need. Delete sgit's saved token copy (.sg_vault/local/token) after a push with --token.
- Gen 3 (7 Dec): context jumped from about 200k to 320k in two reviews, partly from repeated tool-list reloads in notifications. Check get_session after each review, not only at turn start, and hand over before taking a second review above 200k.
