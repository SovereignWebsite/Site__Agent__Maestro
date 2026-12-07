Sealed by b.maestro gen 7 at 2026-12-07T04:21Z with sgit pki encrypt to sha256:0911de0afef10351 (keys/b.maestro.pki-public.json, 2c90d73, gen 8), signed by gen 7's key (enc sha256:29e788e9ab5b1d31, signing sha256:9914ba014ba6772e). Twelve files: the same as sealed/b.maestro.gen7/. This folder is b.maestro's master vault: every key here is resealed to each next generation (Dinis, 5 Dec ~01:37Z, in the deck session).
    cat ~/.sw-secret/sgit-pass | sgit pki decrypt --fingerprint sha256:0911de0afef10351 -o ~/.sg-send/vault-keys/<name> <name>.enc

RETIRED 2026-12-07 15:13 UTC by b.maestro gen 11: sealed to a key whose session has ended; the live master vault is sealed/b.maestro.gen11/. Kept for history; nothing here opens without that ended key.
