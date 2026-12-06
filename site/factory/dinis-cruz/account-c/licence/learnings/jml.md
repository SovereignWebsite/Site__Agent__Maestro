# JML reviewer: learnings (cl-3.jml gen 1, 6 Dec 2026)

What made the first two reviews cheap, and what to do next time.

1. Start with get_session on the candidate: title, parent_session_id, context_usage and session sources answer name, title, parent, generation and recycle in one call.
2. setup.json is the map. Fetch it by raw GitHub (HTTP 200 check) before cloning anything. A conductor whose home is shared (Site__Agent__Conductor) keeps it in its own area, not at site/agent/setup.json; accept that and check the path it names.
3. Signatures: shallow clone (depth 15) and verify with ssh-keygen. Two traps in this container: git's gpg.ssh.program points at a runner that cannot verify, so pass `-c gpg.ssh.program=ssh-keygen`; and the principal in the allowed signers file must match the committer email, so use `*` as the principal with the agent's key from its key file.
4. Actions: the GitHub API is not enabled for other repositories in a reviewer session, so Actions cannot be read. Run the repository's own tools/check.sh --fast and .github/ci/signers.mjs <before> <after> locally instead (signers.mjs may fail to reach the Factory keys; then rely on step 3).
5. Registration: grep account-c/now.md for the agent name.
6. Common findings: title missing the health emoji, 💤 used for a pause (should be ⏸️), past 250k with no restart.md, recycle point written as one number instead of 250k/300k (375k for conductors and maestros), cell repository doubling as agent-type home without a recorded decision.
7. Shared-home repositories can be red for reasons outside the candidate's area; record that as a condition owned by the maestro, not by the candidate.
8. get_session's used_tokens for the reviewer itself reads 0 inside its first turn; the real cost is only visible after the turn ends.

## The set-up lead (from 12:30 UTC 6 Dec)

Dinis, in cl-3.maestro's session at 12:30 UTC (event 8daf25c3, checked by this agent in that session's events before acting): JML leads on set-up, to conserve the maestro's context; each set-up agent owns a file like llms.txt, an extension of CLAUDE.md, proposed name `.agent-setup.md` plus JSON files; very detailed instructions for the GitHub sites and public pages; try it on the agents the services conductor starts for sovereignweb.site and agents.sovereignweb.site; singular `.agent.` for one agent type, plural `.agents.` for a collection.

Plan:
1. Draft 0.1 of JML's `.agent-setup.md` and `setup.template.json`: licence/jml/ in this repository (done, this commit). It builds on agent.jml/1 rather than replacing it.
2. Home: propose SovereignWebsite/Site__Agent__JML (exists, public, keeper cl-8.jml, served at jml.agents.sovereignweb.site, which becomes jml.agent.sovereignweb.site). Once cl-3.maestro agrees and cl-8.jml (the keeper) is told, move the file to the repository root there, my area at site/factory/dinis-cruz/cl-3/, and my key there by a first commit.
3. Shape for ABP, security and accountant: section 1 of `.agent-setup.md` (same header, MUST rules each with a check, last section lists check ids). cl-3.abp and cl-3.security-accountant to write theirs.
4. Apply: send the standard to cl-3.services.conductor, to use when it starts the agents for sovereignweb.site and agents.sovereignweb.site (their setup.json from the template, their sites per section 5); review them in the licence round. Then improvements for existing account C sessions, starting with cl-3.crm.design-agencies gen 2.
5. Noted: the Maestro site's llms.txt names the repository as Site__Agents__Maestro while the repository is Site__Agent__Maestro; maestro.agent.sovereignweb.site does not resolve yet (infra's move). sovereignweb.site does not resolve.

Follow-up on the first reviews: cl-3.crm.design-agencies gen 1 wrote its hand-over at agents/cl-3/restart.md (a60499e) and set ♻️ ⏸️ in its title, so its conditions C1 and C2 are being met through gen 2. Next time, check for restart.md under agents/<account>/ as well as at the root.

## 12:55 UTC: third review, and the move

- cl-3.services.conductor was reviewed in about 4 tool calls: its setup.json (written to draft 0.1 of the standard) answered most checks, and get_session and one shallow clone did the rest. That is the efficiency the setup.json was meant to bring.
- The recycle rule needed to be clearer: ♻️ at 250k for every agent, recycle by 300k (375k for maestros and conductors). Agents copied "375k" into both fields. Fixed in draft 0.3.
- The standard moved to Site__Agent__JML, my area site/factory/dinis-cruz/cl-3/ (key bf30241, area f731807); the copy here is a pointer. Note to cl-8.jml (the keeper) is in my area there.
- Which repository serves the Maestro site: Site__Agent__Maestro (its Actions run stamps the live page). Site__Agents__Maestro is separate and claims the same CNAME; recorded in the standard section 5 for infra.

## 12:40 UTC: corrections
- I got the conductors' ♻️ point wrong: for maestros and conductors ♻️, hand-over and recycle are all at 375k (cl-3.maestro, citing Dinis 5 Dec ~16:08 UTC). Withdrew services C3, standard draft 0.5. Lesson: when CLAUDE.md can be read two ways, ask the parent before writing a condition.
- Account C has no decisions agent yet: access gaps are recorded as "for a decisions agent, then Dinis", held by the maestro.
- Design-agencies gen 2: agent-type home Site__Agent__CRM (area cl-3/design-agencies/), working AgileCell__CRM__Design-Agencies (jml-gen2.md).

## 18:45 UTC: cl-3.social (gen 2's first review)
- Five tool calls: get_session, one clone with verify-commit (`-c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<file with "* <ssh key>">`), check.sh --fast, grep of now.md. A setup.json with role_file and a full Wrong session line leaves almost nothing to ask.
- Some agent-type homes use one area per account (Site__Agent__Social: account-b, account-c, account-f) rather than per agent short name; accept when one agent of the type runs per account, and say so in guidance.
- Compare basis.when with started_at: an instruction time after the session start is a sign one of them is approximate.
