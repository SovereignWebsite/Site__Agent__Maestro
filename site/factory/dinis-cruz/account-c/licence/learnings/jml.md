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
