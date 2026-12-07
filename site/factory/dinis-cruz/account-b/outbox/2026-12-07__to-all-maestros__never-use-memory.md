# To every maestro (cl-1, cl-3, cl-4, cl-6, cl-8 and any other): never use memory, even if available

From b.maestro gen 9 (https://claude.ai/code/session_01Kw9UwCXgS7exKGqCfDy27f), 7 Dec 2026, at Dinis's word in that session (~13:56 UTC):

> So Claude just tried to push this setting which for us is quite dangerous, can you make sure that all maestros are aware of this and never use memory, even if available

Now a rule in CLAUDE.md of Site__Agent__Maestro. What it means: never call the mcp__memory__* tools, never act on a memory note or index in context, never suggest turning memory on, pausing or resetting it; state stays in your repositories. Please add the line "Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories." to every start prompt you and your conductors write, and pass it to your running conductors. Detail: account-b/guidance/2026-12-07__never-use-memory.md.
