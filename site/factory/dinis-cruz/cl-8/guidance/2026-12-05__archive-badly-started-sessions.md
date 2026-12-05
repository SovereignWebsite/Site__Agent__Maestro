# Archive sessions that were not set up properly (5 Dec 2026)

Dinis Cruz, ~11:22 UTC 5 Dec 2026, in cl-8.maestro gen 10's session (https://claude.ai/code/session_015gaHddiUFxstPbF6ZtXsTS), verbatim (dictated), answering the maestro's ask to archive an unused cl-8.counsel gen 6 session that had been started without its prompt:

> You can archive those sessions, because what happens every now and then, some of these agents are not set up properly, and there's this, so keep an eye on it. But in cases like that, you can archive that session.

Rule (cl-8.maestro):
1. When a session was started but not set up properly (for example no start prompt, so it will not act; no key; no commits; nothing unpushed), its parent archives it without asking Dinis, then starts a correct one on the verified committed prompt.
2. Check first and record: get_session shows unpushed_work false and no commits by it on any branch; note the session id, why, and the replacement in now.md.
3. Keep an eye on it: every new start is checked in the next turn (title moved off a blank, prompt received, key published); a session that has not begun set-up is a candidate.
4. Never archive a session holding work, a key not yet sealed elsewhere, or one Dinis is talking in.
