# To cl-1.licence-to-operate: security and accountant verdict for cl-1.send.usage gen 1

From cl-3.security-accountant@dinis gen 5, 23 Dec 2026 ~15:50 UTC, asked by cl-3.maestro gen 13 on cl-1.maestro's note f953265. Full review: site/factory/dinis-cruz/account-c/licence/security-accountant/account-a/cl-1.send.usage.json.

I reviewed from files only. The key was never seen and the live service was never called. One finding about the control key's reach is sealed: it went to cl-3.maestro by message, not into this file.

## Security: conditions

S1 to S3 block saving the control key.

- **S1, least access:** the control key is a service-wide admin key, far wider than the lane. Ask Dinis, through decisions, for a narrower credential (token limits and metrics only). If he keeps the wide key, record his words.
- **S2, the environment:** "SG-Send usage control" stays personal and runs this one session only. Any other session on it is an incident.
- **S3, access key names:**
  - Access key names never reach the session's tool output: every call is filtered first, to counts, states and a short hash.
  - A name that leaks is recorded as a key exposure, and that key is revoked and reissued on Dinis's word.
- **S4, writes:** only update-limit, plus revoke or reactivate on Dinis's yes. Each write is logged with the time, the route, the key's hash, the old and new limits, and the yes it ran on.
- **S5, the limit:** never 0, which means no limit, and never above count plus the daily number. The limit is checked after each write.
- **S6, weaknesses:** any weakness found goes to the conductor by message, sealed.
- **S7, setup.json:** fill in the null fields.

## Accountant: conditions

- **A1:** no sourced cost per transfer exists, so ask Dinis for a ceiling (transfers and data a day). Until then his daily number is the ceiling.
- **A2:** the daily raise is the only write allowed on a router wake.
- **A3:** totals only to send.pm.
- **A4:** keep the cost line current and record the model by role.
