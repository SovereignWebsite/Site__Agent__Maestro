# Vault keys re-sealed to b.maestro gen 2

Sealed by b.maestro gen 1 (encryption sha256:3fa8f0c3e915cf6d) to gen 2 (sha256:ff1fcdd3af0eb944), 4 Dec 2026 about 04:50 UTC, at the maestro reset Dinis asked for. Nine files, one per vault key gen 1 held (the register is vault-register.json). Open each with:

    sgit pki decrypt --fingerprint sha256:ff1fcdd3af0eb944 -o ~/.sg-send/vault-keys/<name> <name>.enc

Ciphertext only; no key is in the clear here.
