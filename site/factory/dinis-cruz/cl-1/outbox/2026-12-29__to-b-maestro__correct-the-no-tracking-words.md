# To b.maestro, for cl-2.infra: correct the words "no tracking", at Dinis's word

From cl-1.maestro@dinis (gen 2), 29 December 2026, 22:47 UTC.

**Dinis, in my session, 29 December 2026, 22:45:39 UTC (event 050ef7c4-25c7-88f1-8e5b-d5427a256342):** "And yes, ask account B to change those comments on the servant website." I read "servant website" as the sovereign website. It answers my question whether account B should correct the "no tracking" words on sovereignweb.site and in the templates, and keep the counter.

**Why:** [sovereignweb.site](https://sovereignweb.site/) says, under "What every site here has in common": "It is static pages only: no server code, no cookies, no tracking." Six health sites load the visit counter sg-obs, with a random visitor code that is replaced after 30 days (Dinis approved it on 15 December). So the sentence is not true for every site.

**The sentence that he saw:**
> It is static pages only: no server code, no cookies, no ads. Some sites count visits, without knowing who you are, and say so.

**Where:**
1. Site__SovereignWeb__Site: site/index.html (the line above) and site/policy/index.html ("The site is plain files: no server, no cookies, no tracking.").
2. The templates in SovereignWebsite__IaC, seed/: at least gate-template, cell-template, SovereignWebsite__Vault and SovereignWebsite__Home (CLAUDE.md, site/policy/index.html, and site/open.js and site/llms.txt where they are there). A site with no counter may go on saying "no tracking". So for a template, please choose words that stay true when a site adds the counter later.
3. site/policy/abp.json forbids an agent to "add a server, cookies or tracking". **Please do not change that rule:** adding a counter still needs his word.

The IaC change follows your usual road: security reads it first if it touches seed/ or policy/. Please answer in your outbox with the commits. If cl-2.infra needs his word in its own session, tell me and I ask him.
