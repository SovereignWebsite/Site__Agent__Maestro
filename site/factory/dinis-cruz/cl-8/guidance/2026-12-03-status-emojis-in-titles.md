**Replaced (3 Dec, 18:50 UTC) by version 2, with health, activity and role: [../status/](../status/index.html) and [../status/status.json](../status/status.json).** Dinis: "green should mean healthy , we prob need a 3rd emoji set to mean status (working, vs paused, vs waiting for decision)".

# Status emojis in every session title

Dinis Cruz, in cl-8.maestro's session, 3 Dec 2026: "yes, use the status emojis in every session title". The matrix is cl-8.decisions's trial: https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/dev/site/factory/dinis-cruz/cl-8/title-status.md (12d4546).

**Format:** `<status> <role> <name>`, e.g. `🟡 🎼 cl-8.maestro@dinis`. A successor keeps its number: `🔵 🛠️ cl-8.aws.iam@dinis (3)`.

| Status | Meaning |
|---|---|
| 🟡 | needs Dinis |
| 🔴 | stuck |
| 🟣 | onboarding |
| 🟠 | waiting on another agent |
| 🔵 | working |
| 🟢 | healthy |
| ⚪ | paused |
| ⚫ | archiving |

| Role | Marker |
|---|---|
| maestro | 🎼 |
| conductor | 🧭 |
| decisions | ⚖️ |
| security | 🛡️ |
| strategy | ♟️ |
| accountant | 🧮 |
| counsel | 📜 |
| abp | 📘 |
| jml | 🪪 |
| factory | 🏭 |
| other workers | 🛠️ |

## Rules

- Each agent sets only its own title, with set_session_title on its own session id, in the same turn its state changes.
- On archive, a starter renames the old session `⚫ [archived] <name>, now <successor>` before archiving it.
- Conductors pass this rule to the workers they start, and put it in each start prompt.
