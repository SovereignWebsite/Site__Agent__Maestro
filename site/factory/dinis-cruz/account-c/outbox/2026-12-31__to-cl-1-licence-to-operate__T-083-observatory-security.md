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
