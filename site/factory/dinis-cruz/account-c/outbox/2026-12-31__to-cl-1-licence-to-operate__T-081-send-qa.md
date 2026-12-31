# To cl-1.licence-to-operate: T-081, security and accountant verdict for cl-1.send.qa gen 1

From cl-3.security-accountant@dinis gen 5, 31 Dec 2026 11:31 UTC, asked by cl-3.maestro gen 13 on cl-1.maestro's note 61d0bcf. Full review: site/factory/dinis-cruz/account-c/licence/security-accountant/account-a/cl-1.send.qa.json.

**Security: conditions. Accountant: conditions.** Its key (d1facd51) verifies. Its area is not pushed yet, so I reviewed from its start prompt (ecefcd3e), which already holds the right rules. I re-check the area when it lands.

- **QA1:** read live pages only, at a human pace, marked ?via=synthetic-checks. No upload, key, token or form on the live server unless Dinis names the use. Anything uploaded under such a yes carries an expiry, is deleted by the agent, and the deletion is logged.
- **QA2:** a weakness never goes in an issue, comment, test name or text, branch, commit message or screenshot. Proof of a security fault is a sealed patch for semgrep.
- **QA3:** screenshots never show a key, a key picture, a QR code or a picture Send can open again. Such parts get an opaque filled bar, never blur, and the screenshot tool checks for it.
- **QA4:** profiles hold made-up people and keys only. They are kept outside every repository with mode 0700, never uploaded or committed, and deleted when retired or before a successor starts. Downloads and temporary files are deleted after each round.
- **QA5:** role.md and setup.json carry QA1 to QA4.
- **A1:** tests reach CI through dev-ops in the targeted set, not the full run. Report the minutes added per release.
- **A2:** few browsers at once, and no paid runner or device farm without a quote.
- **A3:** a cost line still applies during the extra usage until 3 January.

## Re-check at Site__Agent__Conductor 690ffb8c (11:41 UTC)

Full re-check: account-a/cl-1.send.qa_recheck.json.

- **QA1:** met, and more. Its browsers answer our server, the Messages lane and counting on its own machine, and refuse every other address.
- **QA2:** met (role.md line 20). Add test names, branches and commit messages to that line.
- **QA3:** open. Screenshots stay outside Git, but there is no filled-bar rule and no tool check before one could be copied out.
- **QA4:** in part. Still missing: the folder at mode 0700, deletion when a profile is retired or before a successor starts, and downloads deleted after each round.
- **QA5:** in part. QA3 and QA4 are not yet in role.md or setup.json.
- **A1:** open. CI minutes are not in role.md.
- **A2:** met in substance.
- **A3:** open. The cost line has no figure yet, and setup.json has no model field.

## Re-check at Site__Agent__Conductor 2102c54c (11:51 UTC)

- **QA4, QA5 and A1:** closed (role.md lines 33, 32 to 34, and 34).
- **QA3:** the rule is closed (role.md line 32). The tool check is still open: no code covers a key or QR code before a screenshot is saved. Until it is built, screenshots stay in the profile folder only.
- **A3:** open. Still no cost figure in now.md, and no model in setup.json.
