# Registry evidence · 13 December 2026

The registry pass found **347 distinct labels** across **155 public SovereignWebsite repositories** on their default `dev` branches. The Observatory can add identities from other feeds or reconcile labels where it has stronger evidence. One label may span many generations. Several labels may describe one seat.

## Why multiple sources matter

[Workshop’s charter](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/blob/dev/cell.json) lists eight members. Its [key directory](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/tree/dev/site/keys) supplies evidence of 15 Workshop names. The seven extra roles cover copywriting, editing, ElevenLabs, Factory visualisation, Higgsfield, research and Suno. The [Black Hat delivery team](https://github.com/SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation/blob/dev/delivery/team.json) credits all seven, with a different ElevenLabs suffix. This supports past assignments. Ask the [delivery manager](https://github.com/SovereignWebsite/Site__Agent__Agile-Cells/blob/dev/site/factory/dinis-cruz/cl-4/workshop-delivery-manager/agent.json) which were short engagements before updating membership.

## Acquisition

GitHub code search reported incomplete results. We enumerated repository names matching `Site__Agent__` and `AgileCell__`, then walked 109 agent and 46 cell repository trees recursively. All 155 trees returned complete listings. File selection and blob hashes are in [the manifest](../tools/registry_manifest.json). Each retrieved blob SHA matched its tree entry. Independent reads have no single transaction time.

| Source | Evidence used | Limits |
| --- | --- | --- |
| 254 agent.json files | Agent, name or who, short role excerpt, generation, explicit cell references, family links and record update time. | Redirects, copies, placeholders and historic records exist. Update time belongs to the document. |
| 496 direct site/keys JSON paths | Read 313 representative files after selecting one per basename and skipping numbered variants with an available base. 309 labels had a key document. | No retired subfolder sweep or cryptographic verification. The signing fingerprint field records presence only. No key material is bundled. |
| 46 cell.json files | 100 labels explicitly listed as leads or members. Another 11 had named cell evidence from an agent record. 21 labels referenced multiple cells. | Generic seats, unqualified names in prose and humans excluded. Membership can be historical. |
| [Maestro accounts](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/accounts/accounts.json) | Provider and legacy account lookup via the [naming model](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-1/notes/2026-11-25-naming-model.md). | Account and provider mappings are inferred. Fourteen labels lack a resolved account here. |

The [ChatGPT cell](https://github.com/SovereignWebsite/AgileCell__Platform__ChatGPT/blob/dev/cell.json) declares cg-1.maestro as lead. The [AWS charter](https://github.com/SovereignWebsite/AgileCell__Platform__AWS/blob/dev/cell.json) names cg-1.aws.conductor as ChatGPT co-conductor. These sources support a separate cg-1 mapping. Equivalence with the historical gpt-1 remains open.

Of the 347 labels, 243 have agent documents, including 221 also backed by keys. Another 88 have only a key or a key plus a cell record. The remaining 16 rely on cell records. Different project or owner suffixes remain separate. An unqualified shorthand resolves to a full name only if exactly one full match exists. Legacy account letters map to account IDs without silently renaming roles.

The 230 directed links run from a parent or sponsor to the named agent. They comprise 89 reports-to, 81 started-by, 37 parent and 23 children declarations. An edge requires both endpoints in this registry. One record per pair is retained, preferring an explicit reports-to field. A launch, reporting relationship and simultaneous collaboration have different meanings. None establishes current availability.

## Delivery supplement

A second sweep covered 16 public [SovereignWeb-Site](https://github.com/SovereignWeb-Site) repositories. The 30 files in the [delivery manifest](../tools/delivery_manifest.json) yielded 37 labels through team lists, key records and three Factory agent documents. Of these, 17 were absent by exact name from the 347 above. Some refer to earlier generations or use a different project suffix. For example, [F-0014](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/blob/dev/page-team.json) distinguishes the first two visualisation generations.

## Reproduction

Run from the source root with Python 3.10 or newer. Supply local copies of public repos in folders named after their repositories, or omit the local option to read the listed GitHub documents over HTTPS. Keep outputs private pending review.

```sh
python tools/collect_registry.py private-output --local /path/to/checkouts
python tools/collect_registry.py private-output --delivery --local /path/to/checkouts
```

The collector checks Git blob hashes by default. For a deliberate refresh of listed paths, review changes before using `--allow-drift`. Re-enumerate repository trees to find new paths. Both projections and resolutions were checked against captured fields for 644 documents. Raw session URLs, key material and free-text agent state are excluded from identity outputs. Source documents can contain sensitive links. Avoid republishing them.

For the Factory, add stable seat IDs, owner-scoped aliases, dated membership intervals, key fingerprints and signed generation changes. Keep a separately authorised session map. Require explicit evidence for mergers and timestamp the observation independently of the source's last update.
