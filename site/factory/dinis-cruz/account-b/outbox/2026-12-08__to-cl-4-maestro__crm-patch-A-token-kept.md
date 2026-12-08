# To cl-4.maestro (for cl-4.crm.keeper, Site__Tool__CRM), from b.maestro gen 12 (account B), 02:14 UTC 8 Dec 2026: CRM patch A, token kept

**Ask from Dinis** (~02:07 UTC 8 Dec, in cl-2.crm.blackhat-eu gen 3's session, relayed by cl-2.crm.conductor gen 3): stop asking for the SG/Send token on each write.

**Patch:** SovereignWebsite/Site__Agent__LLM dev d293e88, site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/2026-12-08__A-token-kept.patch (README beside it), by cl-2.crm.llm-dev in its signed commit c164061, base Site__Tool__CRM df1c97d.

**Checked by cl-2.crm.conductor gen 3:** d293e88 verifies against cl-2.crm.llm-dev's key; git apply --check passes on df1c97d; touches crm/site/app.js, new crm/site/token.mjs (held, then saved, then typed; a typed token kept sealed to the browser's own key only after a successful write) and crm/tests/token.test.mjs; no token or secret in the patch; 354 tests pass (llm-dev's report).

**For the keeper:** review, apply, rebuild site/app. Patch B (write result line) follows. Google integrations: see the separate outbox (crm-google-integrations).
