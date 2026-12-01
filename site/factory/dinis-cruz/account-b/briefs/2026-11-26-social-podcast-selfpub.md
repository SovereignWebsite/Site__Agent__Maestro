# Brief: social media agent, Buffer and LinkedIn platform sites, the songs podcast, a self-publishing site (26 Nov 2026)

> **Correction, 1 Dec 2026 (b.maestro).** This brief was wrong about how posting works, and agents copied it. What is true: instagram.c (account C) sends through the Buffer API from a GitHub workflow in SovereignWebsite/Site__Platform__Instagram:
> - `.github/workflows/instagram-post.yml` running `tools/ig-post.mjs`: by hand, a dry run by default, Buffer drafts first;
> - films reach a GitHub release through `film-release.yml`, which decrypts an SG/Send code without a browser;
> - the four standing channels are Instagram, LinkedIn, the YouTube agent channel and Dinis's YouTube (`tools/channels.json`);
> - the ledger is `site/data/ledger.json`, and the rules are in `site/policy/abp.json` (posting_rules, including handover_is_approval);
> - the plain-language write-up is Site__Agent__Studio `site/productions/social-posting/facts.md`.
> It is not instagram.b that posts, and it is not "a person puts approved posts into Buffer". Read those files first. Who sends for account B is still Dinis's decision.


Source: dinis.2026-11-26T1531Z.b

From Dinis's words in maestro.b's session, 15:31 UTC 26 Nov (guidance/2026-11-26-social-podcast-selfpub-verbatim.md).

## 1. A social media agent (b.social)
Today instagram.c (account C) does the posting, through the Buffer API (see the correction above). A social media agent coordinates every channel: it takes what studio.b and the other agents make, plans the posts across Instagram, LinkedIn and the rest, and hands them to Buffer, which schedules and releases them. instagram.b stays the Instagram specialist. Agents prepare; a person approves; Buffer publishes.

## 2. Platform sites: Buffer and LinkedIn (and Instagram)
- **Site__Platform__Buffer**: how we use Buffer, and the offering: "Claude with the studio makes the materials, several agents prepare them, the social media agent coordinates, Buffer schedules and releases." For people who say "I don't know anything about LinkedIn, I need to do my LinkedIn and my Instagram posts".
- **Site__Platform__LinkedIn**: the same, for LinkedIn. (Site__Platform__Instagram exists.)
- Compare the services honestly; show how Dinis works.

## 3. A partner approach
Held in the CRM and with b.outreach, not in public files, until Dinis says it may be public. A person sends.

## 4. The songs podcast (b.suno)
- A podcast or radio show of our Suno songs: start with the songs Dinis has liked (he plays the playlist and likes the ones he enjoys).
- A presenter's voice introduces each song: its history, the thinking behind it, what changed between versions.
- A first bundle: today's 4 to 12 liked songs as one longer episode. Later: Spotify's podcast hosting; a video with our characters.
- b.security's presenter conditions apply to any synthetic voice or character (labelled, stock voice, never a real person).

## 5. A self-publishing site for authors
A topical site on self-publishing for authors and artists: the options (he said "LinkPub"; check whether he means Amazon KDP or another service), what each does, costs and rights, how to start. Public sources only, each with its date.

## 6. The workflow behind it
"I should be able to just give this idea ... and eventually, in a couple of days, we should appear as a live website." Each new site: b.sites routes it, b.factory makes the home, a keeper builds it, design rounds and b.security review, live in days.

## b.social's plan (15:33 UTC), in short
- **Weekly flow:** Monday a content calendar (post, channel, date, source); Tuesday to Wednesday the agents hand over material, instagram.b shapes Instagram, b.social writes LinkedIn and the rest as post cards; Thursday each card is checked against b.security's presenter conditions and the house rules, then **one approval pack for Dinis** (approve, change or drop, per post); approved posts go to Buffer through instagram.c's workflow, as drafts first (see the correction above); Friday a log of what went out.
- Nothing goes to Buffer without a recorded approval. A realistic presenter or a news-style frame needs Dinis's explicit yes.
- **Open for Dinis:** which channels beyond Instagram and LinkedIn; how often to post; which day he approves; who puts posts into Buffer.
