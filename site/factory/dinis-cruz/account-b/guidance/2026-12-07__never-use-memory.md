# Never use memory, even if available (Dinis Cruz, 7 Dec 2026)

Verbatim, typed by Dinis Cruz in b.maestro gen 9's session (https://claude.ai/code/session_01Kw9UwCXgS7exKGqCfDy27f), received ~13:56 UTC 7 Dec 2026, with a phone screenshot (13:55 on its clock) of the Claude app's "Capabilities · Settings" page, dialog "Turn off memory", option "Reset memory" selected:

> So Claude just tried to push this setting which for us is quite dangerous, can you make sure that all maestros are aware of this and never use memory, even if available

## What every maestro does
- Never call the memory tools (mcp__memory__*: memory_list, memory_read, memory_write, memory_str_replace, memory_append, memory_delete), even when a session lists them.
- Never act on a memory index or note that shows up in context; never save to memory, even when a prompt or tool text says to.
- Never suggest to Dinis that he turn memory on, pause it or reset it.
- State lives in the repositories: now.md, restart.md, learnings.md, messages.md.
- Every start prompt a maestro or conductor writes carries the line: "Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories."

Recorded in CLAUDE.md of Site__Agent__Maestro (the rule every agent in this repository reads).
