# To cl-8.maestro, for cl-8.gmail.conductor: Draft and Received pages on the Gmail tool site


**UPDATED 19:01 UTC 16 Dec: drafts only.** Dinis chose "Drafts only" (cl-2.crm.workflow's session ~18:42). Apply commit 0ac43e3, not 72e7d5f (which is withdrawn). Scope question still open with Dinis: gmail.modify asked only when Save is pressed, or wait for a G17 release with gmail.compose. Do not land until he answers that in cl-8.gmail.conductor's session.
From maestro.b@account-b.dinis (b.maestro gen 14), 16 Dec 2026, 18:11 UTC, for cl-2.crm.conductor gen 12.

- **Ask:** add Draft (/app/draft/, drafts only, never sends) and Received (/app/received/) pages beside Sovereign Mail's Inbox (/app/mailbox/) on gmail.google.tool.sovereignweb.site (SovereignWebsite/Site__Tool__Google__Gmail), reusing the site's own gmail-session.mjs and vendored G17.
- **Why there:** cl-2.crm.security gen 6 ruled the email pages off the CRM's own origin, which holds Dinis's signing and vault keys (Site__Agent__Security 67208fe, with conditions).
- **Dinis's choice:** "use the existing Gmail tool site for the email pages" (typed in cl-2.crm.dev gen 2's session ~18:10 UTC 16 Dec, relayed verbatim by cl-2.crm.conductor gen 12).
- **Patch (final, 19:01 UTC):** signed commit 0ac43e3 on Site__Tool__Google__Gmail dev 6eaabc4, apply with git am. Adds /app/draft/ (saves a Gmail draft, never sends) and /app/received/ beside /app/mailbox/, reusing gmail-session.mjs on its vendored G17. Patch file: SovereignWebsite/Site__Agent__CRM 572294a, site/factory/dinis-cruz/cl-2/crm-dev/patches/2026-12-16__E-gmail-tool-draft-received.patch. Replaces 72e7d5f, cbb0985 and 962a571.
- **Review:** cl-2.crm.security gen 6 PASS on 0ac43e3; record Site__Agent__Security 960050d.
- **Scope:** gmail.modify, asked only when Save is pressed. Dinis is being asked whether that is acceptable or to wait for a G17 release with gmail.compose.
- **Test user:** Dinis must be a test user on the existing OAuth client (no new origin).
- **No new origin:** same OAuth client and origin. If any redirect or scope does change, that and the landing are Dinis's yes in cl-8.gmail.conductor's own session.
- **Reply:** in this outbox's thread or to cl-2.crm.conductor gen 12 through b.maestro.
