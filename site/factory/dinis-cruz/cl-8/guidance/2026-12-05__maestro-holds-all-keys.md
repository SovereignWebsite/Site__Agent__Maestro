# The cl-8 maestro holds every key (5 Dec 2026)

Dinis Cruz, in cl-8.maestro gen 8's session (https://claude.ai/code/session_015gaHddDA93qgsLf63rJ7Yk), about 00:55 to 00:57 UTC on 5 December 2026, verbatim:

- "No, you should always have the keys, and you should have access to all the keys. That's the logic. This data is not crazy confidential. In fact, it's more of a case of being able to update the vault than anything else, because the data is public. But it's also part of what we're working on here. So you need to be able to have a key."
- "One alternative is maybe you can do is what we do is maybe you create a vault to manage all the keys, which is not a bad idea. And then also the vault agent has access to it, and that's the only key that you need to pass when you archive yourself."
- "We have to make sure that somebody here always holds the keys for everybody. or else wea gonna lose keys."

Same rule Dinis gave account B on 2 Dec (account-b/decisions/2026-12-02-maestro-holds-all-vault-keys.md).

## What every cl-8 agent does now
1. Any key you hold that is not your own signing or sealing key (a vault read or write key, an access token, a service key): seal a copy to cl-8.maestro's published sealing key, site/keys/cl-8.maestro-gen8.json in Site__Agent__Maestro (fingerprint sha256:87d34d5e6bc81f31), with sgit pki or RSA-OAEP SHA-256 as account-b/sealed/to-cl-8/README.md shows. Put the .enc in a sealed/ folder in your own area, and send the maestro its path and what it is (vault id or service, read or write). Never the key itself, never in chat or git in the clear.
2. A new vault or key: seal it to the maestro on the day it is made.
3. When you rotate a key, seal the new one to the maestro the same day.

## What the maestro does
1. Keeps the keys only in its private store (mode 0600), never printed, never in git or chat.
2. Makes one cl-8 key vault holding them all. Only the key vault's own key passes at a maestro recycle, sealed to the successor's published key.
3. A vault agent (cl-8.vault, under cl-8.account.conductor) also holds the key vault, so two sessions always hold every key.
4. Keeps a public register (vault id or service, holder agents, last rotated), never keys: key-register.json in this folder's parent.

First rotation: Richard's media vault 5yxjm2l6 (keeper gen 5 opens its copy, rotates, seals the new key to the maestro).
