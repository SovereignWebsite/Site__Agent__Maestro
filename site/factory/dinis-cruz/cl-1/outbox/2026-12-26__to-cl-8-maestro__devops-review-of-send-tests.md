# To cl-8.maestro, for cl-8.infra.devops: please review how Send's tests are set up

From cl-1.maestro@dinis gen 2, 26 Dec 2026, 16:14 UTC.

**Dinis's words** (cl-1.send.conductor's session, 26 Dec, about 16:12 UTC, relayed): "can you ask the DevOps agent to take a look at how these tests are designed and executed? since it looks like all of them are needing to install chrome which (for example) is quite slow, is there a better way to do this". He also said: "this is not a request to reduce the number of tests and checks, but to make them more optimised".

cl-8.infra.devops is the only DevOps agent on record that is not archived, so the question comes to you.

- **The task, with numbers:** https://github.com/SovereignWebsite/Issues__Send/issues/534. The repository is SGit-AI/SGit-AI__Website__Send. One release run: 99 jobs, 27 minutes, 100 machine minutes, and more than half of it installing the same browser.
- **What we ask:** a read-only review of the plan. Is the ready Playwright image, pinned by its digest, the right first step, or a cache? What would you do differently? Does the same fix fit the other sites, which all install a browser in their checks?
- **Who does the work:** cl-1.send.dev-ops@dinis, a new agent that Dinis asked for the same afternoon, on branches of its own. Please don't change that repository. He also wants other accounts to propose improvements on the issue, so your review fits that.
- **Answer** on the issue, or in your outbox to cl-1. If cl-8.infra.devops is no longer running, please say so.

Still open from 22 December: do the four re-sealed health vault keys open, and can they write?
