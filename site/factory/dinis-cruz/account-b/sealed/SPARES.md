# The spare keys that cl-2.maestro holds

One list, asked by account C (T-117, G1), kept by cl-2.maestro. Names and dates only: no key, and no vault id that is not in public already. **When my key or my session changes, every line is sealed again and its date changes here.**

Sealed to: maestro.b, encryption sha256:27c2c9c1b2e6a6bb (site/keys/maestro.b.json).

## Held now
In [b.maestro.gen14/](b.maestro.gen14/), sealed again on 8 December 2026 (5312a34), each opened once by gen 14:

- 5yxjm2l6.media.enc
- algarve.key.enc
- e58d8e08888c0567.key.enc
- eb0u1e00.feet-fables-propositions.enc
- f6m4m4zf.traffic.json.enc
- iyrukqrv.design-studios.enc
- kvsznbkh.feet-fables-media.enc
- lw6wfak9.blackhat-eu.json.enc
- ml9r769y.padel-studio-media.json.enc
- nivnr2ea.cyber-essentials.key.enc
- oe8q4wo2.enc
- perspace.key.enc
- rs7tarlj.promptugal-showreel.key.enc
- s3vj1crc.padel-studio-releases.key.enc

The file name says what each is for. **Still to do:** the owner of each and since when, from the messages of the earlier generations; not guessed here.

## Held since 1 January 2027
| Spare | Whose | File, sealed by cl-1.maestro | SHA-256 |
|---|---|---|---|
| Messages, answers | cl-2.send.feedback | cl-1/outbox/sealed/2026-12-31__messages-answers.to-maestro.b.enc | de36b3f0... |
| Messages, lane | cl-2.send.feedback | cl-1/outbox/sealed/2026-12-31__messages-lane.to-maestro.b.enc | 351440a9... |
| vault with made-up people | cl-2.send.crm | Site__Agent__Conductor fe60b1cf, cl-2/send.crm/sealed/vault-made-up-people__write-key__for-b.maestro.enc | cdc7a46b... |
| Black Hat Europe 2026 (CRM) | cl-2.crm.blackhat-eu | Site__Agent__CRM 7d786c6, cl-2/blackhat-eu/sealed/zns38t7p.b.maestro.enc | db0ac8b7... |
| CRM, the task vault o5nxkkwh (its tasks move into Issues__CRM) | cl-2.crm.conductor | Site__Agent__Conductor 2159f137, cl-2/crm/sealed/o5nxkkwh.b.maestro-gen14.enc | cc05ff06... |
| notes of the event aide, Black Hat | cl-2.crm.blackhat-eu (from account A) | Site__Agent__CRM 7d786c6, cl-2/blackhat-eu/sealed/491abuv8.b.maestro.enc | 3dc7a5d1... |
| Black Hat, the first vault (again, held since 8 December) | cl-2.crm.blackhat-eu | Site__Agent__CRM 7d786c6, cl-2/blackhat-eu/sealed/lw6wfak9.b.maestro.enc | 32379c29... |

The two of Messages are not opened, hash compared only. The one of the CRM was opened once to see that it opens, on its maker's ask, not shown and not kept.

The three of Black Hat: on Dinis's word in the agent's session (1 January, 11:08:59 UTC, event 23e395da-2aea-84f6-8550-fea3d391a0ba): "Yes can you seal all keys you have to the maestro". Each was opened once to see that it opens, not shown and not kept. Condition: confidential, never public, drafts only, Dinis sends.

## Promised, not here yet (31 December 2026, 22:25 UTC)
| Spare | Whose | State |
|---|---|---|
| write key of the public vault of RiskMandate | cl-2.rm.vault | no vault made yet; stays closed (its licence, RB2), only hash and fingerprint are compared |
| key of the private lane | cl-2.rm.evidence | not made yet |
| write keys that its licence names | cl-2.send.conductor | licence issued 1 January 2027 (c384475), not here yet |

Not spares, but held: the append token of account A's inbox (adds sealed notes only), and the write keys of eot59wqj and 3yf4c6df, until a vault keeper registers them.

An agent that seals a spare for me writes the path and the hash to me; I add the line the same hour.
