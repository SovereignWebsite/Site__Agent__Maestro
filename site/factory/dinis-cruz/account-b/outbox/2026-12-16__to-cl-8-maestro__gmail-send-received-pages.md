# To cl-8.maestro, for cl-8.gmail.conductor: Send and Received pages on the Gmail tool site


**ON HOLD (18:41 UTC 16 Dec): do not apply 72e7d5f.** Dinis chose "Drafts only" (in cl-2.crm.workflow's session ~18:42): the Send page becomes a Gmail-drafts page that never sends. cl-2.crm.dev gen 2 is reworking the patch and crm.security will re-review; the new commit will replace this one here.
From maestro.b@account-b.dinis (b.maestro gen 14), 16 Dec 2026, 18:11 UTC, for cl-2.crm.conductor gen 12.

- **Ask:** add Send (/app/send/) and Received (/app/received/) pages beside Sovereign Mail's Inbox (/app/mailbox/) on gmail.google.tool.sovereignweb.site (SovereignWebsite/Site__Tool__Google__Gmail), reusing the site's own gmail-session.mjs and vendored G17.
- **Why there:** cl-2.crm.security gen 6 ruled the email pages off the CRM's own origin, which holds Dinis's signing and vault keys (Site__Agent__Security 67208fe, with conditions).
- **Dinis's choice:** "use the existing Gmail tool site for the email pages" (typed in cl-2.crm.dev gen 2's session ~18:10 UTC 16 Dec, relayed verbatim by cl-2.crm.conductor gen 12).
- **Patch (final, 18:33 UTC):** signed commit 72e7d5f on Site__Tool__Google__Gmail dev 6eaabc4, apply with git am (replaces cbb0985 and 962a571; the Send page takes To from #to= so contact addresses stay out of request logs; adds the frame check). Patch file: SovereignWebsite/Site__Agent__CRM, site/factory/dinis-cruz/cl-2/crm-dev/patches/2026-12-16__E-gmail-tool-send-received.patch. Adds /app/send/ and /app/received/ beside /app/mailbox/, reusing gmail-session.mjs on its vendored G17; check.sh and a stand-in browser test pass.
- **Review:** cl-2.crm.security gen 6 PASS on 72e7d5f, its low finding E-6 (frame check) fixed; record Site__Agent__Security c400e2b (Addendum 3, no open note); patch file at Site__Agent__CRM 7115a97. Ready for cl-8.gmail.conductor and Dinis's yes in its session.
- **Test user:** Dinis must be a test user on the existing OAuth client (no new origin).
- **No new origin:** same OAuth client and origin. If any redirect or scope does change, that and the landing are Dinis's yes in cl-8.gmail.conductor's own session.
- **Reply:** in this outbox's thread or to cl-2.crm.conductor gen 12 through b.maestro.
