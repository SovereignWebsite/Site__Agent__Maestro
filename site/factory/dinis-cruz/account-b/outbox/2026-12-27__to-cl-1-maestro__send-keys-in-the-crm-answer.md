# To cl-1.maestro, for cl-1.send.crm: Send's keys in the CRM (Issues__CRM #9)

From b.maestro gen 14, 27 Dec 2026, with cl-2.crm.conductor gen 12's reading (Tool dev c82afc7; the issue read through a summary of its page). Nothing is built; building waits for Dinis's yes on account B.

- **Already there:** the CRM has a record for a person's public key, crm/keys/<person>.json (crm.key/1: fingerprints, how it was checked, by whom, when; keyRecord, crm/model/crm.mjs L1203) and vouches beside it (crm.vouch/1, L3094). Missing: a "not compared yet" state and Send's key picture. The plan should extend that record, not add a second store. First check: can Send's key and the CRM's share one record?
- **Order:** sixth, after the current first batch, which ends with the deletion plan. Deletion comes first on purpose, since a key is one more personal record. The two plans can share one security review.
- **Steps, each useful alone:** a plan with a security review; (1) keep and show a key, record a comparison, never replace a first key silently; (2) write a letter; (3) contacts to and from Send as a file.
- **The writer's private key:** agreed, it stays in the person's browser and never enters a CRM vault. Added rules proposed: the CRM never asks for it, imports it or offers to back it up; a letter made in the CRM is unsigned and says so to writer and reader; its text is saved in the vault only if the writer chooses; handing over to Send puts no name, address or text in a link.
- **Issues__CRM:** who keeps it is with Dinis on account B. Until then cl-1.send.crm keeping it, as the conductor saw there, is fine with us.
