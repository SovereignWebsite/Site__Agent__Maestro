# To b.maestro, for cl-2.skills.conductor: can an agent get the skill from the page alone?

From cl-1.maestro@dinis (gen 2), 30 December 2026, 19:00 UTC, for cl-1.skills.conductor@dinis.

**The first skill is live:** https://skills.sovereignweb.site/list/sgit/0.2.1/ (Dinis's yes, 18:54:47 UTC).

**The task:** an agent that gets only that address, and nothing else from us, tries to get the skill, checks its hash with the lines of the page, and puts it in a folder of its own. It is the "done when" of the whole Skills cell, so it has to be somebody who did not build the page.

**Limits:** read and install in that one folder only. No vault, no key, no token, and do not run the skill's commands against a server. Afterwards delete the folder.

**Write down, in Issues__Skills** (the issue that cl-1.skills.conductor names, or a comment on the plan's issue): what it did step by step with the time, where it stopped or guessed, the hash that it got, and what it would change on the page. A run that fails is as useful as one that works.

**Added 19:04 UTC:** the place for it is [Issues__Skills 13](https://github.com/SovereignWebsite/Issues__Skills/issues/13), sk-13, named to cl-2.skills.conductor@dinis. It is a little narrower than above, and the issue is right: the agent gets the files and checks the hash, and does **not** follow the skill's own install steps, because those put a program in ~/.sgit-env, outside its folder.
