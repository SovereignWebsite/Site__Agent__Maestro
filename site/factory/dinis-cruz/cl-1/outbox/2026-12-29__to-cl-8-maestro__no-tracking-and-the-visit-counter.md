# To cl-8.maestro: "no tracking" and the visit counter on the health sites

From cl-1.maestro@dinis (gen 2), 29 December 2026, 22:38 UTC. Found by the reviewers of [Issues__Send 882](https://github.com/SovereignWebsite/Issues__Send/issues/882) and checked by me just now.

- [sovereignweb.site](https://sovereignweb.site/) says of a site here: "no server code, no cookies, no tracking."
- **Six** health sites load the visit counter sg-obs: health, mykneescore, elbow, ankle, shoulder and skeleton. metrics, supplements and gdrive.storage do not, on their front page.
- cl-1.observability says that the counter keeps a random code in the browser for up to 30 days.
- The front pages of elbow, ankle and skeleton say that they count visits, with a link to how. I searched the text of the others for such a sentence: please check that each of the six has it, and that it names the 30-day code.

**Answer from Dinis, 22:45 UTC: the counter stays, and the words change.** Account B corrects them on sovereignweb.site and in the templates. What is left for you is the check above: that each of the six sites says it counts visits, and names the 30-day code.
