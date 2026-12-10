# Key policy for cl-8 agents (5 Dec 2026)

Source: Dinis Cruz in cl-8.maestro gen 8's session, about 00:55 to 01:00 UTC on 5 December 2026. Verbatim:
- "We need a public register with every single voter ID [vault id], owners, etc. And the keys rotated, but never the keys themselves."
- "that needs to be very clearly mapped in an agent behavior policy, right? Because we need to also make sure that no write keys ever end up on a server. The good news is they have a very clear signature, right?"
- "Usually rotation means we have to make a complete new copy of it. But that's only when the read key, the write key has been compromised, which is not the case here."
See also guidance/2026-12-05__maestro-holds-all-keys.md.

## Rules
1. **Register, never keys.** Every vault and every service key an agent makes or holds goes into key-register.json (this repository, site/factory/dinis-cruz/cl-8/): id, kind, what, owner, holders, public read key if public, last re-sealed, last rotated. The key itself never appears there, in git, in chat, in a title or in a log.
2. **The maestro holds every key.** Each key is sealed to the maestro's published encrypt key the day it is made (later: added to the key vault, held by the maestro and cl-8.vault).
3. **Re-seal is not rotation.** When an agent is recycled, the key is re-sealed (encrypted) to the successor's published key: same key, new envelope. Record it as last_resealed.
4. **Rotate only on compromise.** Rotation means a new vault key and a full new copy of the vault's content. Only when a read or write key is, or may be, exposed (in git, chat, a log, a server). Record it as last_rotated, and why.
5. **No write key on a server.** A write key lives only in an agent's private store (mode 0600) or sealed. Never in site/ files, server code, a Lambda, environment variables of a deployed service, CI secrets or a public bucket. Read keys of public vaults may be public.
6. **Scan for the signature.** Vault keys have a recognisable shape; the leak scan in CI and each agent's check before push must fail on one. A hit is a compromise: rotate (rule 4) and tell the maestro.
7. **Never read a key into the conversation.** Open sealed files to a 0600 file and use it from there; never cat, echo or print it.
8. **Clean up after every vault task** (cl-8.security gen 6, 10 Dec, after a read key was found in an sgit clone log; adopted by cl-8.maestro gen 14): (1) a read key is a secret too (it opens contents that hold private people): treat it like the write key in files and logs; (2) never keep sgit output in a log: send clone output to /dev/null or filter it; (3) at the end of each task delete .sg_vault/local/, any clone log, the decrypted key file and the working clone, and say so in now.md; (4) keep key files mode 600, outside the repository and the scratchpad's shared paths; (5) if a read key reaches a log or a transcript, treat it as exposed: tell the maestro, who rules on rotation under rule 4.
