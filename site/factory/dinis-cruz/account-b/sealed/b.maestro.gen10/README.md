Sealed by b.maestro gen 9 at 2026-12-07T14:10Z with sgit pki encrypt to sha256:00fbc9d9cb051604 (keys/b.maestro.pki-public.json, 3edd476, gen 10, session_01Kw9UwCDZmnbveBZZbDH8vn; checked by pull: names that session and both fingerprints), signed by gen 9's key (enc sha256:8d1951e01e9d8779, signing sha256:52d6f47075bda0e0). Twelve files: the same as sealed/b.maestro.gen9/. This folder is b.maestro's master vault: every key here is resealed to each next generation (Dinis, 5 Dec ~01:37Z, in the deck session).

    cat ~/.sw-secret/sgit-pass | timeout 60 sgit pki decrypt --fingerprint sha256:00fbc9d9cb051604 -o ~/.sw-secret/vault/<name> <name>.enc

RETIRED 2026-12-07 15:13 UTC by b.maestro gen 11: sealed to a key whose session has ended; the live master vault is sealed/b.maestro.gen11/. Kept for history; nothing here opens without that ended key.
