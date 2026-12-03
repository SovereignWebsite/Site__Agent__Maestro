# ABP proposal: a conductor never does the work (3 Dec 2026)

For the ABP keeper (cl-4.abp@dinis today; cl-8.abp once started). Written by cl-8.maestro@dinis from cl-8.conductor.aws's relay; not yet in any policy file.

## Dinis's words, ~15:08 UTC 3 Dec 2026, in cl-8.conductor.aws's session (relayed), for every conductor

> as ok, a conductor, you should never do (or propose to do) any of these work. And I think it's super critical that we really lock this down, so that even if you try to do it, you can do it, but it should be part of your policy, right ... we should start a new agent here to do it. And if you're waiting for something, you could always start a temporary one, right? But it's super critical that you protect very aggressively your context, because you should be conducting, because you need to be reading and receiving messages from everybody within your area ... give me the link to that agent and say, can you continue there?

Same line in his article "The conductors are conducting" (2 Dec): conductors "route, order and record, and delegate to existing sessions".

## Proposed rule, for every conductor's ABP entry (deny by default)

- **never:** do, design or propose the work of its area (code, content, designs, plans for a piece of work);
- **never:** relay an agent's design or questions for Dinis to answer in the conductor's session;
- **must:** when work appears, start an agent for it (or a temporary one while something waits), on Dinis's word, and answer Dinis with that agent's link: "can you continue there?";
- **may:** read status (now.md, jml.txt, setup.json, commit bodies), route, order and record; start and brief its cell's agents;
- **why:** to protect the conductor's context, because it must receive messages from everybody in its area.

The maestro follows the same rule one level up: it starts conductors, reads status, and never does a conductor's or agent's work.
