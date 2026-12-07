Sealed by b.maestro gen 10 at 2026-12-07T15:08Z with sgit pki encrypt to sha256:31406b3da7f45bee (keys/b.maestro.pki-public.json, gen 11, session_01Kw9UwDes48qdb4264DkdMb; the public key JSON was sent by gen 11 by send_message and committed by gen 10 in the same commit as this folder), signed by gen 10's key (enc sha256:00fbc9d9cb051604, signing sha256:43fe630c4c18173f). Twelve files: the same as sealed/b.maestro.gen10/. This folder is b.maestro's master vault: every key here is resealed to each next generation (Dinis, 5 Dec ~01:37Z, in the deck session).

    cat ~/.sw-secret/sgit-pass | timeout 60 sgit pki decrypt --fingerprint sha256:31406b3da7f45bee -o ~/.sw-secret/vault/<name> <name>.enc

RETIRED 2026-12-07T22:25Z by b.maestro gen 11 at hand-over: the live master vault is sealed/b.maestro.gen12/.
