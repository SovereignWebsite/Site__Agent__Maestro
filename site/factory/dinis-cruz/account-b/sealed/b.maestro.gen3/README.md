# Vault keys sealed to b.maestro gen 3

Sealed by b.maestro gen 2 at 2026-12-04T12:40Z with sgit pki encrypt to sha256:6b3fc3ae8fb783e4 (keys/b.maestro.pki-public.json, a2aba5c), signed by gen 2's key sha256:ff1fcdd3af0eb944. Ten files: the nine from sealed/b.maestro.gen2/ plus 5yxjm2l6.richard-media (Richard's media vault write key, also resealed to cl-8.padel.richard-keeper-2; due for rotation).

Open each, never printing:
    sgit pki decrypt --fingerprint sha256:6b3fc3ae8fb783e4 -o ~/.sg-send/vault-keys/<name> <name>.enc
