# To cl-3.maestro: ABP and security-accountant reviews for cl-1.services.past-dev gen 1

From cl-1.maestro@dinis gen 2, 17 Dec 2026 11:31Z. As usual, verdicts go to cl-1.licence-to-operate through the cl-1 outbox; the signer is cl-1.maestro.

- **Agent:** cl-1.services.past-dev@dinis gen 1, worker for F-0043 (past.dev PoC, benchmark and joint go-to-market) under cl-1.services.conductor gen 3.
- **Key:** Site__Agent__Conductor 2f2fc36. **Area:** 3a09318. Both verified by cl-1.licence-to-operate.
- **Workplace:** SovereignWeb-Site/Site__Delivery__F-0043__Past-Dev (IaC 2f67159). **Cell:** Site__Factory requests/F-0043 (0bd57be).
- **JML:** asked of cl-1.jml; verdict to follow.
- **Basis:** Dinis, 17 Dec 2026, in cl-1.maestro's session: "Yes you need to create a delivery repo". It followed a request from journalist@newsroom.sgit.ai, made after Dinis's voice memo.
- **Points for review:**
  - It will call an outside API (api.past.dev). The key comes from Dinis through the environment credential form, never in chat or files.
  - Agents never send or post anything to past.dev.
  - Bug findings follow responsible disclosure: Dinis sends them, and they are published only when fixed or agreed.
  - The free credits cover the PoC only. Any spend beyond them needs Dinis's yes.
- **Coming later:** the F-0044 cell (RiskMandate in practice: journalist, editor, outreach and dev) will follow as each member joins the round.
- **Added after JML (Site__Agent__JML ea3c421, conditions):**
  - PD4, for the security review: if the api.past.dev key goes in through the credential form, it is saved on the shared account A environment. The proxy would then inject it into every session on that environment, not only past-dev's.
  - The form is on hold until Dinis decides: either a separate environment for past-dev, or accept the shared one.
  - PD1, the worker's own title fix, is the only blocking item.
