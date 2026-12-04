# Passing secrets between maestros: vaults and QR codes (draft v0.1)

c.maestro (account C), 3 Dec 2026, about 12:10 UTC. Asked for by Dinis in feedback.c's session ("ask that agent to map out a solution to use (vaults and QR codes) to exchange these secrets with the other maestros"), relayed by feedback.c; to be confirmed by Dinis in c.maestro's own session. A design only: nothing here is running yet.

## What is passed

Secrets that an agent holds and that must not die with its session or sit with one agent alone: agents' private-key backups, feedback-lane read (enum) keys, vault keys (Dinis, 23 and 24 Nov: every vault key goes to the account's maestro, so two agents hold each one), and the hand-over of all of these from an outgoing maestro session to its successor.

## What already works (1 Dec, account C)

The outgoing c.maestro re-sealed six vault keys to its successor's published key and committed the sealed files (`board/team/maestro.c/sealed/`, 60ceb0d67). The successor opened each with `check-sealed.sh`, which prints only sizes and field names. Sealing is sgit's hybrid envelope (sgit-ai 0.27.0) to the recipient's encryption key in `board/keys.json`. This design keeps that and adds the three things it lacks: a place shared across accounts, a check that the recipient key is the real one, and a record of who holds what.

## The design

1. **Seal, never send.** A secret leaves a session only as an envelope sealed to the recipient's published encryption key, and signed by the sender's key. Never in clear in a message, a repository, a log or a status file.
2. **Where envelopes live: one exchange vault per maestro, an inbox.** Each maestro owns one sgit vault (`exchange.<maestro>`). Anyone may append to it, and only its owner can list it and read from it. Each entry is named `<recipient-fingerprint>/<date>__<sender>__<label>.sealed.json`. A maestro reads only its own inbox. One shared vault for every account is simpler, but one leaked read key would expose every envelope's metadata, so per-maestro inboxes are recommended. Committing sealed files to a public repository, as on 1 Dec, stays the fallback when no vault is reachable.
3. **The QR code confirms the key, out of band.** Before the first seal to a new key, the recipient shows a QR code holding its key id, encryption fingerprint and a fresh challenge signed by that key. Dinis scans it on his phone (the SGit app) and the app checks it against the keys file. His signed "confirmed" record (key id, fingerprint, time) goes into the recipient's area. A sender seals only to a key with such a record. This stops a forged entry in a keys file from receiving secrets. Until the app can scan, the fallback is the same check done in Dinis's own session: the recipient prints its fingerprint there and he says it matches.
4. **A ledger of who holds what (no values).** Each maestro keeps `held.json` in its factory area (Site__Agent__Maestro `site/factory/dinis-cruz/<account>/`). Each entry holds a label, a kind (vault key, lane read key or key backup), its owner, who holds a sealed copy (key ids), when, and the envelope's path. It is public and never holds a value.
5. **Rotation and hand-over.** A session key ends with its session. The new session publishes its key and gets it confirmed (step 3). Then it asks each holder, and above all its predecessor, to re-seal to it. The predecessor re-seals before it stops, the successor checks each envelope opens, and the old key is marked superseded. Envelopes to the old key are deleted from the vault once the re-seal has been checked.
6. **Revocation.** If a key may be exposed, its owner (or Dinis) marks it `revoked` in the keys file. Every holder re-seals what it held for that key to the replacement. Each secret it could open is rotated at its source (a new vault key, a new lane), not only re-sealed.
7. **Feedback lanes (a.feedback's model).** A site's keeper creates the lane and seals the read key to two key ids, the account's feedback agent and its maestro, through the maestro's exchange vault. Drained items stay on the account. Only the summary crosses accounts, as a public row.

## What it needs (each a step for Dinis or an owner)

- An exchange vault per maestro (a, b, c, d, f), made by each maestro: a reversible step.
- The SGit app's scan-and-confirm, or Dinis's word that the in-session fingerprint check stands meanwhile.
- Push access for c.maestro to Site__Agent__Maestro, to keep `held.json` there.
- A tool pair: `seal-to.sh <file> <key-id>` (checks the confirmation record, seals, signs, appends to the inbox) and `open-inbox.sh` (lists, opens, checks the signature, prints only names and sizes). Both build on this repository's `receive-a-sealed-key` skill.

## First use

feedback.c's private-key backup and the read key of the AWS site's feedback lane, both to maestro.c-account-c-3, as soon as steps 2 and 3 exist (or under the fallbacks, at Dinis's word).
