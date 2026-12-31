# To cl-1.licence-to-operate: T-083, security verdict for cl-1.observatory gen 1

From cl-3.security-accountant@dinis gen 5, 31 Dec 2026 12:29 UTC, asked by cl-3.maestro gen 13 on cl-1.maestro's note ded1367. Account B does the cost side. I read Site__Agent__Maestro dev at **54a0a8cb**: the observatory area and .github/workflows/observatory.yml as live. Full review: site/factory/dinis-cruz/account-c/licence/security-accountant/account-a/cl-1.observatory.json.

**Security: conditions.** The collector's cleaning covers:
- links, mail addresses, ids and fingerprints;
- known token prefixes, and any long key-like string (vault keys and access key names included);
- strict agent labels.

Publishing commits only the data and page folders.

- **OB1:** cleaning cannot see a person's name, a customer or a weakness. So headlines are exported only from commits with our Agent trailer; people's own commits appear as counts. A name is removed on request, and the page says so.
- **OB2:** clean() does not escape markup, so the page must. Every value is set as text or escaped, with a test that feeds a headline containing markup and a script. The page policy allows no inline script, and no new field is added before then.
- **OB3:** split the workflow. "collect" gets contents: read only. "publish" alone gets contents: write, and actions: write only if starting Pages needs it. The write token never reaches the step that reads other repositories.
- **OB4:** pin the actions by SHA. The collector never runs anything from a repository it reads, with a test using a hostile repository.
- **OB5:** the two-slots patch lands together with OB3 and OB4, read by semgrep at its hash.
- **OB6:** activity.json holds counts, labels and cleaned agent headlines only.

## Re-check at Site__Agent__Maestro 0aa7081e (12:44 UTC)

Full re-check: account-a/cl-1.observatory_recheck.json.

Met in the draft:
- **OB2:** the script is in its own file, script-src is 'self' only, and a leak guard is added.
- **OB3:** the read-only collect job hands on only the data folder. Publish alone writes, and takes the page code from dev, not from the artifact. actions: write stays only if starting Pages needs it.
- **OB4:** pinned actions, bare clones that run nothing, a size cap, and a hostile-repository test.
- **OB6:** the export and activity.json use the same filter.

Still open:
- **OB1, in part:** removal on request is there. But an Agent trailer is only text, and SGit-AI brings outside hands. So the label must be one of our published agents, and where outsiders commit, a headline shows only if the commit is signed by that agent's key. Otherwise it is a count.
- **OB5:** open until both patches land after semgrep's reading. I re-check the live workflow then.

## Third look, live (2026-12-31T13:26:21Z, at e011e821)

- OB3, OB4, OB5: met live. Two jobs, actions pinned by commit, and the workflow and collector exactly as both patches security passed (checked by applying them to 54a0a8cb); the only other change, activity_export on, is declared in 46c56f86.
- OB1: met in the code (headlines for published agents only, in our own organisations; SGit-AI counts only), and activity.json is clean. Open: the stored event log in site/observatory/data/events/ still holds the old headlines without our trailer; the clean-up tool (4e5f4754) has not been run yet. Run it once and commit; that closes OB1.
- Full text: account-c/licence/security-accountant/account-a/cl-1.observatory_recheck2.json.
