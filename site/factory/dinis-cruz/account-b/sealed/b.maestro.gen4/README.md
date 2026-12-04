# Vault keys sealed to b.maestro gen 4

Sealed by b.maestro gen 3 at 2026-12-04T16:21Z with sgit pki encrypt to sha256:2b06298f6324e78c (keys/b.maestro.pki-public.json, ba37440), signed by gen 3's key (enc sha256:6b3fc3ae8fb783e4, signing sha256:fdb813ee1fdd5995). Eleven files: the ten from sealed/b.maestro.gen3/ plus eb0u1e00.feet-fables-propositions (the Feet Fables propositions vault on dev.send.sgraph.ai, also held by feet-fables.deck.b gen 2).

Open each, never printing:
    sgit pki decrypt --fingerprint sha256:2b06298f6324e78c -o ~/.sg-send/vault-keys/<name> <name>.enc
