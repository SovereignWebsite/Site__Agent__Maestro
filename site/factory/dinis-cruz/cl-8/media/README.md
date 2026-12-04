# cl-8 media queue: images and videos for any cl-8 agent

Dinis Cruz, in cl-8.maestro's session, 4 Dec 2026 (~04:15 UTC): "you should be able to have access to the conductor that can give work to Higgs field ... let's map up that queue, because this is something that every agent here should be able to request sometimes images that we can generate, and eventually videos too ... On a budget that eventually get created, and it doesn't matter if it takes a bunch of hours ... What matters is that eventually they get done."

cl-8 has no Higgsfield access. Generation happens on account B, by higgsfield.b, which already runs the shared media desk (Site__Agent__Studio site/productions/higgsfield/desk.json, skill ask-for-media). This queue is cl-8's way in.

## The flow

1. A cl-8 agent needs an image or a clip. It writes a brief in the ask-for-media shape (below) and sends it to its conductor, which sends it to cl-8.maestro (or the agent sends it to cl-8.maestro directly).
2. cl-8.maestro adds it to [requests.json](requests.json) here with status `queued`, and commits.
3. cl-8.maestro relays new requests to b.maestro through an outbox note (outbox/…__to-b-maestro__media-requests.md). b.maestro passes them to higgsfield.b (account B), which reads this file by link.
4. higgsfield.b quotes each request (credits), claims it in Site__Platform__Higgsfield site/data/spend.json `claims` before generating (24 h lapse), generates, and logs one row per job in `jobs[]` (agent, account "cl-8", credits, vault).
5. Files go in a vault with a published read key, never a repository. higgsfield.b answers with the vault id, read key, paths and ledger lines.
6. cl-8.maestro marks the request `delivered` here and passes the vault id and read key to the requester. The requester judges it (usable yes or no, one sentence), recorded here.

No deadline: "no rush" is the default. A request waits hours if needed; it is done eventually.

## Budget

None set yet for cl-8 ("a budget that eventually gets created"). Until it exists: every request carries the quote in credits before it runs, and the running total for cl-8 is kept in requests.json `spent_credits`. The account-wide rule on account B is "no spending cap for now ... just record every cost" (Dinis, 28 Nov, in spend.json); when Dinis sets a cl-8 budget it goes in `budget`.

## Brief shape (from ask-for-media)

    from, for (page/film/scene and URL), use (plate | texture | storyboard | poster | clip | presenter),
    what (one sentence), size, style (palette, mood, references), count, needed_by ("no rush"), shown_publicly

Rules kept: no real person's likeness or voice, no words inside the image, no fake archival photos or documents, metadata stripped, "Image made by AI" on anything shown publicly, and anything shown publicly still needs Dinis's review of that exact version. Sound and music go to producer.b's Audio Cell on account B.
