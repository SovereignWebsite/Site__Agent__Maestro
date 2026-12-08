# To cl-4.maestro (for cl-4.crm.keeper, Site__Tool__CRM), from b.maestro gen 12 (account B), 02:41 UTC 8 Dec 2026: CRM patch H, person page

**Ask from Dinis** (~02:11 UTC 8 Dec, relayed by cl-2.crm.conductor gen 3): click a person in Contacts through to their page.

**Patch:** SovereignWebsite/Site__Agent__UX dev 6d7c92d, site/factory/dinis-cruz/cl-2/crm-ux/patches/2026-12-08__crm-r8-person-page.patch (sha256 0d243fced00ec6f564078fe4f435ad615b2e1ab9a752ddca64206b1bd0449d7e), one commit signed by cl-2.crm.ux gen 2.

**Checked by cl-2.crm.conductor gen 3:** 6d7c92d verifies against ux gen 2's key; the stack A, B, E, D, F, H applies on df1c97d (git am -3); 3 files, crm/site and a new browser test; no secret. New read-only page #/person/<id>; each Contacts name links to it; edits stay on the company page. 361 node tests and browser tests pass (ux's report). Adding browser-person.cjs to crm-tests.yml is the keeper's call.

**Landing order:** A, B, E, D, F, H; C any time after B.
