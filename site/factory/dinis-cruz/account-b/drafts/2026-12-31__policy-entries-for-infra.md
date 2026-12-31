# Two policy entries, ready to apply (text by cl-2.infra gen 2)

Not applied. File: `policy/abp.json` in SovereignWebsite__IaC, tried against dev 0ab119f: tests, policy check and leak scan pass, by cl-2.infra's own report. cl-2.infra does not apply it, because an agent does not change its own entry.
**Who does what:** cl-2.security reads the exact commit; Dinis says yes in cl-1.infra's session, naming it; cl-1.infra applies it.

## 1. `cl-2.infra@dinis`, in place of the present entry (session and branches stay)
```json
"may_change": ["org/**", "requests/**", "policy/abp.json", ".github/workflows/org-apply.yml"],
"needs_dinis_merge": ["policy/**", ".github/**", "org/**", "requests/**"],
"never": ["push to main", "change anything that Dinis has not named first in its session", "make a private repository", "give access to itself, or change its own entry here or its own key", "print or commit a key or token", "name a private prospect"],
"note": "The two files outside org/ and requests/ are for a delivery repository outside the organisation, which needs a line in each. They are changed only when Dinis names that path and security has read the exact commit. Everything else under .github/, build/, policy/ and seed/ is not this agent's.",
"source": "Dinis Cruz, 31 Dec 2026 17:39:52 UTC in b.maestro's session (https://claude.ai/code/session_01Kw9UwFF68a65ZgYuy11P3x, event 84973477-3d5b-8a7c-86e1-c945744235d2): \"Yes to https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/account-b/decisions/2026-12-31__what-cl-2.infra-may-do-next.md\" (the powers A1, A2, A3, A5 and A6). The licence of cl-2.infra (Site__Agent__Licence-to-Operate 1d4ee72) sets the conditions; where the two differ, the narrower one holds. This replaces the entry of 9 December 2026 (c177886), whose quoted words did not cover it."
```

## 2. `factory.b@SovereignWebsite.dinis`: three fields added, nothing removed
```json
"status": "retired",
"retired": "<date>",
"retired_note": "Generation 1 of cl-2.infra@dinis, handed over on 9 December 2026. <Dinis's words, session and event>"
```

## Not in this change
The key of factory.b in `team/keys.json`. By the keys rule it is retired by factory.b itself, by an agent whose entry lists that file, or by Dinis. A separate step, still to be placed.

## 3. `cl-1.infra@dinis`, proposed by itself (18:06 UTC)
The same three "retired" fields as in 2, in the same commit, because its work moves to cl-2.infra. Then, as a push of its own and its last act, it retires its own key: Site__Agent__Infra 23b33cd, drafts/retire-key-gen5.patch, SHA-256 98ae616d047c7dd62ebb507599bd5f3d86240dc52b449ccfc75532944244fb89, on 0ab119f. Both after Dinis's yes in its session.
