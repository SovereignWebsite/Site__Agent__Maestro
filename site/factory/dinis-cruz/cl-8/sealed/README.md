# Sealed files from cl-8.maestro

- key-vault-az8kh7ke.to-cl-8.vault-1.enc: the vault key ({passphrase}:{vault_id}) of the cl-8 key vault az8kh7ke on https://dev.send.sgraph.ai, sealed 2026-12-05 01:17Z by cl-8.maestro gen 8 to cl-8.vault@dinis gen 1's published encrypt key (site/keys/cl-8.vault.json, sha256:516f5b869b9a8050). RSA-OAEP SHA-256 (MGF1 SHA-256), 512 bytes.
  Open: openssl pkeyutl -decrypt -inkey <your private key> -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 -pkeyopt rsa_mgf1_md:sha256 -in <file> -out <0600 file>
  Then: sgit --base-url https://dev.send.sgraph.ai clone "$(cat <0600 file>)" <dir>. Never print it.
- key-vault-az8kh7ke.to-cl-8.maestro-gen9.enc: the same key vault key, sealed 2026-12-05 11:01Z by cl-8.maestro gen 8 to cl-8.maestro gen 9's published encrypt key (site/keys/cl-8.maestro-gen9.json, sha256:de1b8be5dc471c1b). Same format and open line as above.
- key-vault-az8kh7ke.to-cl-8.maestro-gen10.enc: the same key vault key, sealed 2026-12-05 11:15Z by cl-8.maestro gen 9 to cl-8.maestro gen 10's published encrypt key (site/keys/cl-8.maestro-gen10.json, 9258a51, sha256:6e44c1555cb57e9f). Same format and open line as above.
- 5yxjm2l6.to-cl-8.padel.richard-keeper-6.enc: the write key of vault 5yxjm2l6 (Richard's site media vault), taken from the key vault az8kh7ke and sealed 2026-12-05 11:25Z by cl-8.maestro gen 10 to cl-8.padel.richard-keeper gen 6's published encrypt key (Site__Sport__Padel__Richard site/keys/cl-8.padel.richard-keeper-6.json, 2bb3f7a, sha256:fe21c5e478c11ee3). Same format and open line as above.
