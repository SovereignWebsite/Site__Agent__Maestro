Sealed by b.maestro gen 6 at 2026-12-05T12:22Z with sgit pki encrypt to sha256:29e788e9ab5b1d31 (keys/b.maestro.pki-public.json, a29b00a, gen 7), signed by gen 6's key (enc sha256:47ae6d405ee48695, signing sha256:9cd1f5b05fd110c5). Twelve files: the same as sealed/b.maestro.gen6/. This folder is b.maestro's master vault: every key here is resealed to each next generation (Dinis, 5 Dec ~01:37Z, in the deck session).
    cat ~/.sw-secret/sgit-pass | sgit pki decrypt --fingerprint sha256:29e788e9ab5b1d31 -o ~/.sg-send/vault-keys/<name> <name>.enc

RETIRED 2026-12-07 15:13 UTC by b.maestro gen 11: sealed to a key whose session has ended; the live master vault is sealed/b.maestro.gen11/. Kept for history; nothing here opens without that ended key.
