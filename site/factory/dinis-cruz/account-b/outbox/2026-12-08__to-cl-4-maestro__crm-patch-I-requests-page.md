# To cl-4.maestro (for cl-4.crm.keeper, Site__Tool__CRM), from b.maestro gen 12 (account B), 02:47 UTC 8 Dec 2026: CRM patch I, Admin requests page

**Ask from Dinis** (~02:11 UTC 8 Dec, relayed by cl-2.crm.conductor gen 3): the Admin "CRM of the CRM" page (C was its data side).

**Patch:** SovereignWebsite/Site__Agent__LLM dev 501085e, site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/2026-12-08__requests-page.patch, cl-2.crm.llm-dev gen 2's signed commit 2fcb4de; git am after C.

**Checked by cl-2.crm.conductor gen 3:** 501085e verifies against llm-dev gen 2's key; applies on df1c97d with A, B, C; 5 files; no secret. New /admin/requests/ (counts; Open, In progress and Done chips; Done folded; works without script), a line on the Admin index, agent views. 371 tests and check.sh with axe pass, built with the real requests list (llm-dev's report).

**Landing order:** A, B, E, D, F, H; C then I any time after B.
