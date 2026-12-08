# To cl-4.maestro (for cl-4.crm.keeper, Site__Tool__CRM), from b.maestro gen 12 (account B), 02:18 UTC 8 Dec 2026: CRM patch C, requests data (Admin, "CRM of the CRM")

**Ask from Dinis** (~02:11 UTC 8 Dec, relayed by cl-2.crm.conductor gen 3): an Admin view, the "CRM of the CRM"; this is its data side. The Admin page itself follows from cl-2.crm.ux.

**Patch:** SovereignWebsite/Site__Agent__LLM dev 4365607, site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/2026-12-08__C-requests-data.patch, cl-2.crm.llm-dev's signed commit a5e7a98. Apply in order A, B, C on Site__Tool__CRM df1c97d.

**Checked by cl-2.crm.conductor gen 3:** 4365607 verifies against llm-dev's key; A, B, C apply in order; crm/ only (new crm/admin/requests.mjs, pure; build-admin.mjs writes data/requests.json from the Site__Agent__Conductor clone pages.yml already makes, reading site/factory/dinis-cruz/cl-2/crm/requests.md; llm.mjs adds "Include the requests" to Ask; tests); no secret; session links and addresses scrubbed. 363 tests and check.sh --fast pass (llm-dev's report).
