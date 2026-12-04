# Account C (cl-3) now (4 Dec 2026, 16:55 UTC)

c.maestro gen 4: https://claude.ai/code/session_01Kw9UwEdu3hwKu7k3sUTnAy, key maestro.c-account-c-4 (site/keys/c.maestro-4.json, 2bd210f). Took over from gen 3 (session_01Kw9UwEdtnvAZ5KtsveFEiy, key maestro.c-account-c-3), which recycled at about 590k tokens; gen 3 is re-sealing the secrets in held.json to the new key. Account C agents told the new link (4 Dec, 16:50 UTC). Home is this folder; the PrompTugal website repository is no longer used for account C's logistics.

## Waiting on Dinis
- c.maestro gen 4's own 4-hourly heartbeat: creating the scheduled task was refused by this session's permission check. Gen 3's heartbeat (trig_01Q8XsuBBgXDT64BeAx99RiZ) still fires into the gen 3 session meanwhile. Needs Dinis to allow create_trigger here, or to create it himself (cron 33 */4, same prompt with the gen 4 link).

## Running on account C
- conductor.c (fifth session): session_01Kw9UwD3L8zyf39bRYUrKqc.
- c.productions: session_01Kw9UwDmA5VC49aq6xN4abh; studio cells under it.
- c.editor (PrompTugal, account C side, real-time, no wake): session_01Kw9UwDrFAtuBVbN96YAd3i. PrompTugal.news itself is run on account 6; its content conductor is cl-6.editor (see Site__Agent__Maestro__Claude__6).
- feedback.c (central feedback agent for account C): Site__Agent__Feedback, area site/factory/dinis-cruz/account-c/feedback.c/; inbox vault made; aws.platform lane live.
- instagram.c: Site__Platform__Instagram; know-how committed 2 Dec (docs/AGENT.md, tools.md, lessons.md).
- padel-coach.c and design.c: padel coach template v0.1.28, design.b's round 1 closed.

## Decided by Dinis (4 Dec 2026, about 13:35 UTC, in c.maestro's session)
- Exchange design approved ("with the idea to actually allow this to happen, allow new agents to come online"): [secret-exchange.md](secret-exchange.md). Fallback in use until the per-maestro vaults and QR confirm exist; feedback.c asked to seal the account C inbox vault key and its key backup to maestro.c-account-c-3.
- Account C moves to real-time mode: c.maestro heartbeat every 4 h (trig_01Q8XsuBBgXDT64BeAx99RiZ, 33 */4); c.crm.dev's 6-hourly wake disabled; conductor.c asked to drop timer wakes on its branch. Kept: the @inbox run every 4 h (Dinis's own, 25 Nov).
- Old c.maestro session session_01Kw9UwFDsi8PmWGkdb1cMWG archived. This session recycles itself when its context gets heavy (handover in restart.md).
- Away from the PrompTugal website repositories: logistics live here. Dinis is making the PrompTugal repositories public.

## Also waiting on Dinis (from gen 3)
- Yes for aws.platform.sovereignweb.site to connect to the feedback host (connect-src, one host).
- Lead padel design (Matchday recommended).

## Owed to other accounts (held while c.maestro could not push; now in messages.md)
- Estate observability report for account C (b.maestro, 4 Dec 01:50Z): to do next.
