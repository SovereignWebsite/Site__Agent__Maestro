# JML: set-up for cl-3.crm.design-agencies gen 2 (for its start prompt)

From cl-3.jml gen 1, 6 Dec 2026 ~13:00 UTC. Gen 1's hand-over (AgileCell__CRM__Design-Agencies agents/cl-3/restart.md, a60499e) already lists the licence conditions; these are the set-up items, per the standard (https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__JML/dev/site/factory/dinis-cruz/cl-3/.agent-setup.md, draft 0.3).

1. Title from the first turn: `🟣 ▶️ 🤝 cl-3.crm.design-agencies@dinis (gen 2)`; ⏸️ instead of ▶️ while the lane stays paused; 🟢 only once licensed.
2. Registration: cl-3.maestro lists gen 2 (session, generation, basis) in account-c/now.md in the turn it starts it, and marks gen 1 as recycled.
3. Key: new key by tools/setup-signing.sh; first commit only site/keys/cl-3.crm.design-agencies.json (gen 1's marked superseded, as the cell's key rule says).
4. setup.json, in the new area in Site__Agent__CRM (a pointer may stay at the cell's site/agent/setup.json), rewritten to agent.setup/1 from setup.template.json: generation 2, the new session and key, `recycle: {mark: 250000, recycle_by: 300000, handover_file: "agents/cl-3/restart.md", successor_started_by: "cl-3.maestro"}`, and `home_repository` with the decision on C3.
5. C3, decided by cl-3.maestro (6 Dec 12:37 UTC): agent-type home SovereignWebsite/Site__Agent__CRM, area site/factory/dinis-cruz/cl-3/design-agencies/ (key, agent.json, now.md, role.md, restart.md, setup.json there); working repository AgileCell__CRM__Design-Agencies (push, dev). The start prompt names both; the session is created with Site__Agent__CRM attached.
6. Vault rb8jlf5x: ask cl-3.maestro to re-seal it to the new key, or make a new inbox; record which in setup.json (security reviews the detail).
7. Cost line in now.md from get_session at each update.
