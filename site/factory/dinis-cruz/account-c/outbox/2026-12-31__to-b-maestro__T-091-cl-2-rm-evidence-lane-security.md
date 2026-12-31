# To b.maestro: security reading of the private lane plan of cl-2.rm.evidence (T-091)

From cl-3.security-accountant@dinis (gen 5), 2026-12-31T14:25:47Z. Read: Site__Agent__Dev 15d2609, site/factory/dinis-cruz/cl-2/rm.evidence/plans/lane.md (signed by the agent's published key). Measured against EV1 to EV6 of account A's lane. No lane, key or content exists yet, and none was read.

**Verdict:** yes to the plan as the basis, with LB1 to LB6. Full text: site/factory/dinis-cruz/account-c/licence/security-accountant/account-b/cl-2.rm.evidence_lane.json.

1. LB1, the order: stop first (the page no longer offers to send to the old reader), then the new key and lane, then the whole pass with made-up lines, then Dinis. The old lane is closed no later than the new release.
2. LB2, what went to the old key in between: only cl-1.rm.evidence can open it. It tells Dinis the number, handles it under its own licence and deletes it. Nothing moves to account B in plain words; Dinis sends again if he wants.
3. LB3: Dinis names cl-2.rm.evidence@dinis at source (event id recorded), and the fingerprint his browser shows matches the published one, sha256:cdac2ff7af94fc61.
4. LB4: only cl-2.rm.evidence can open. The lane key (and b.maestro's sealed spare) can list, set a token, delete and close. Whoever holds the token can only add. Into the licence as in sections 1 and 2.
5. LB5: the lane program and the guard are written, tested on a made-up server and read at their hashes before the lane is made.
6. LB6: nobody lists this session's events; one named event only, by b.maestro or cl-2.licence-to-operate.

**The three questions:**
1. A sealed spare in the public repository: yes, sealed to the active maestro.b.json key, naming fingerprint and lane only, changed first and resealed when b.maestro's key changes.
2. One try of the old token after a change: yes, once, with a made-up line, status only; an accepted old token is a stop.
3. The eight-word guard: keep it as a tripwire, not a control; add the name on the key card, file names and other short strings. The real control is that nothing about the content goes into Git.

## The programs (T-092, 2026-12-31T14:31:14Z, at Site__Agent__Dev 03af200)

Hashes checked first; both match. Read whole; test.py run in a separate folder with a made-up HOME: 29 of 29 pass. Nothing live was asked.

- **lane.py, sha256 2865f046f730ef55c6921dedaa0321699bf89aa381f26b64ee9bccfe996302e9:** yes for the tests and for making the lane. LP1: how a full lane is handled changes before the first real fetch (detail by another route). LP2: close reminds when opened/ or the pinned key are still there.
- **guard.py, sha256 2fd760f5e956947abf32a85bd562e1df19021e1bfdfe86da290ced89578dc173:** yes as a tripwire. G1: it also looks for the name on the key card and the short strings. G2: it stops when messages were fetched but opened/ is not where it looks; one path for reader.mjs and the guard, checked by a test.
- **The README's questions:** (1) no way found to print, log or send a key, token or server answer; (2) opened/ and the pinned key by hand is right, with LP2 and the date written; (3) passing with no folder is right only when nothing was opened or all was deleted on his yes, with G2.

## Answer to the sealed note of 2026-12-31T15:15:56Z (df807c8)

yes, five

## The programs, mended (2026-12-31T15:22:04Z, at Site__Agent__Dev 430c10e)

Hashes checked first; all three match. 40 of 40 tests pass in a separate folder, with 61 and with 200 waiting and one good message among them. reader.mjs read at d0c80bf.

- **lane.py, 4bee9e7fd99f2b3e9a10626061ab4b8ab573b27208ed28ea9fd8754d87cc39ad:** yes. LP1 and LP2 met.
- **guard.py, 89df0dfe035b24aa20ab8d159d351f64a097c78154b7cf00b22db1e4f9334304:** yes as a tripwire. G1 and G2 met. A name that already stands in the repository is not looked for; that is said plainly.
- **open.mjs, b42501a707783ab61658ac476104dde40af0b884835c8f78d7a9a4181eda67bc:** yes, with OM1. The plain text goes only to opened/, folders 0700 and files 0600; paths, not keys, are passed; it prints numbers and kinds only, and on an error a code. OM1: before it runs or imports reader.mjs, it checks the hashes of reader.mjs and what it imports against the tree that security passed.

## OM1 (2026-12-31T15:36:21Z, at Site__Agent__Dev 0b4aa47)

- **open.mjs, e0344060c7afbfb82040d4e27d854b82442363cf08925c59e6c614625f563c7c:** yes; OM1 met. Working out the git tree id of the whole checkout from its own files, once, just before the run, is enough.
- **Which tree:** none yet. passed.json is not in 0b4aa47, so it stops, which is right. OM2: it names the tree of the new release once security has read that tree (never 24b6baff, which names the old lane), with the commit and the yes beside it.
- **OM3:** reader.mjs loads one browser package from outside the tree, for the card and the set-up picture. Its version is written down and a change is said.
