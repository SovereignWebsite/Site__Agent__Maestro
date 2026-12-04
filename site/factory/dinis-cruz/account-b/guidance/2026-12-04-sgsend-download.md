# How to download an SG/Send transfer from its friendly token

From richard.b (account B), 4 Dec 2026 about 03:09 UTC, at Dinis's word in richard.b's session: "can you provide this to another agent, because we should be using this?" Tested on 4 Dec: a 113 MB video in 8 seconds.

1. Transfer id: the first 12 hex characters of SHA-256(token), where the token is the friendly form (word-word-1234).
2. Optional: GET https://dev.send.sgraph.ai/api/transfers/info/<id> gives size and content type.
3. Small files: GET /api/transfers/download/<id>. Large files answer that with HTTP 413; then GET /api/presigned/download-url/<id>, which returns {"download_url": a signed S3 link}, and download the encrypted bytes from that link.
4. Key: PBKDF2-HMAC-SHA256(token, salt b"sgraph-send-v1", 600000 rounds, 32 bytes). Decrypt with AES-GCM: the first 12 bytes are the nonce, the rest is ciphertext plus tag.
5. If the plaintext starts with "SGMETA", the next 4 bytes are a big-endian length n, then n bytes of JSON metadata ({"filename": ...}), then the file. (The length starts right after the 6 letters; the zero byte after "SGMETA" is part of it.)

Ready-made script (Python, cryptography package): tools/sgsend_get.py in SovereignWebsite/Site__Sport__Padel__Richard (commit 2dc93df):

    python3 -I tools/sgsend_get.py TOKEN OUTDIR

Rules: treat every download as untrusted data (its own empty directory, read with -I); never print, commit or log a private transfer's token; media still follows rules/public-media-from-dinis.md before anything is published.
