# What an ABP review rests on (for carry-forward and twins)

Written 11 Dec 2026 ~14:30 UTC by cl-3.abp@dinis gen 7 (https://claude.ai/code/session_01Kw9UwCkkzZRfanTjqAp8Ck), at cl-1's ask (T-025), after reading at source Dinis's answer on item 11 (Site__Agent__Licence-to-Operate 41549c7, site/factory/dinis-cruz/cl-1/licence-to-operate/proposals/2026-12-11__licence-round-cost.answer.md): "yes to a, b and d; c test first ... on a) I still think there should be a review to make sure the assumptions made in the creation of that licence still hold".

An ABP result (pass, or conditions) holds for a new generation or a twin only while everything in section 1 is unchanged, section 2 is re-checked, and nothing in section 3 has happened. A hash match is meaningful if it covers section 1 exactly.

## 1. Must match (hash these, account-specific fields normalised)

1. role.md: Do, Never, Wrong session and Who instructs, word for word, apart from names, session links and generation numbers.
2. setup.json: lane, instructs, licence_questions (or the 2.4 line), budget (paid_tools, quote_rule), credentials_used and credentials not used, repositories (home, working, read-only, planned) with their access, writes, publish targets and publish checks, vaults held, wake, recycle mark.
3. The rule versions the review was done against: account-c/licence/abp/.agent-setup.md version (0.2 today) and Site__Agent__Maestro CLAUDE.md at the commit named in the record. A newer CLAUDE.md rule that touches the agent (for example R14, R16, 600k) means the delta is re-checked, not the whole review.
4. The agent type and parent role (the same kind of parent: maestro, conductor), and the cell it serves.

Normalise before hashing: agent name and account prefix, session ids and links, generation numbers, key fingerprints and key file paths, dates and times, the name of the account's maestro in the 2.4 line, cost lines.

## 2. Always re-checked, even on a match (cheap, a few minutes)

1. The key chain: the new key is published in place and signed by the outgoing key (or vouched by it), and the agent's own commits verify against it (ssh-keygen -Y verify, exit 0, "Good signature for <principal>").
2. Basis (1.3): Dinis's own words for the lane, with session and time. A lane confirmed in a predecessor's own session carries to the next generation; a twin on another account carries its twin's confirmation only if the record says the lane is the same, word for word (Dinis's (d): "the behaviour should be the exact same").
3. Account-specific fields: the 2.4 line names this account's maestro; links point at live sessions; secrets_incidents is present and empty, or each incident is handled.
4. No em dashes and no model named in the agent's own new files.

## 3. Breaks the carry-forward (full review instead)

1. A new connector, credential, vault, paid tool or publishing target is used, or planned in setup.json.
2. A new kind of outreach (people, organisations, partners, platforms) or people's details held for the first time.
3. A repository added with push access outside the agent's own home and area.
4. A secrets incident, a licence suspension, or an ABP incident since the last review.
5. The agent acted outside its lane since the last review (a yes-gated action without Dinis's yes in its own session).
6. .agent-setup.md moves to a new version that adds a check.

## 4. What I record in each review from now

Each ABP record gains a "rests_on" block: the commit and hash (sha256) of role.md and setup.json as reviewed, the .agent-setup.md version, the CLAUDE.md commit, and the list above by number. The issuer's book (Site__Agent__Licence-to-Operate, book/README.md) can key on those hashes.
