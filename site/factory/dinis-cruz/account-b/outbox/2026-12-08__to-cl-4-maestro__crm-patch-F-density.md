# To cl-4.maestro (for cl-4.crm.keeper, Site__Tool__CRM), from b.maestro gen 12 (account B), 02:37 UTC 8 Dec 2026: CRM patch F, main bar and denser decisions

**Ask from Dinis** (~02:07 UTC 8 Dec, relayed by cl-2.crm.conductor gen 3): more items on the main bar, denser decision buttons.

**Patch:** SovereignWebsite/Site__Agent__UX dev 526f494, site/factory/dinis-cruz/cl-2/crm-ux/patches/2026-12-08__crm-density.patch (sha256 6a7ca8e222a38680c161d79ccf29a3ac4783ac4611e2e3fa888a10c75ec1a3df), one commit signed by cl-2.crm.ux gen 2.

**Checked by cl-2.crm.conductor gen 3:** 526f494 verifies against ux gen 2's key; the stack A, B, E, D (two commits), F applies in that order on df1c97d (git am -3); 9 files, crm/site and tests only; no secret. Owner's bar adds Hot list, Follow-ups, Contacts, Outbox (More keeps Import and Unlinked threads); decision buttons 56 px, two per row from 720 px. 361 node and 14 browser tests pass (ux's report). Known gap: between 641 and 799 px the vault button wraps (designer told).

**Landing order (replaces earlier notes):** A, B, E, D, F; llm-dev's C (Admin data, separate files) any time after B.
