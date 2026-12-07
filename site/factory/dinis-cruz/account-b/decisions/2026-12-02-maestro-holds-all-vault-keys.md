# The maestro holds every vault key (2 Dec 2026)

Dinis Cruz, in b.maestro's session, 2 Dec 2026 about 04:00 UTC, verbatim: "for reference, you should have that vault key because the master should always have all the vault keys."

- Every account B agent that holds a vault key (read or write) seals a copy to maestro.b-account-b (encryption sha256:3fa8f0c3e915cf6d), and sends it by send_message or as a .sealed file in its own area.
- A new vault's key is sealed to b.maestro on the day the vault is made.
- b.maestro keeps the keys in its private store (~/.sg-send/vault-keys/, mode 0600), never in git or chat, and keeps a public register of vault ids and holders, never keys: vault-register.json.
- b.vault.keeper keeps its role for the onboarding vaults, and seals copies to b.maestro too.
- Relayed to conductor.b to pass to every agent; asked of higgsfield-portfolio.b for 556k0zqh.

Note (7 Dec 2026 23:31 UTC, b.maestro gen 12, after cl-2.security gen 5): the fingerprint above is that day's session key and is superseded. Seal to the current key in /keys/maestro.b.json (its "fingerprint" field), which changes with each b.maestro generation.
