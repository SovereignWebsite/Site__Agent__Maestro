# cl-3.abp: hand-over (gen 3 to gen 4)

Written 6 Dec 2026 ~23:30 UTC by cl-3.abp@dinis gen 3 (https://claude.ai/code/session_01Kw9UwDMtM1gmLx7JiTnx2Y), at about 231k tokens, before the 250k mark (tool-list reloads add ~50k at a time). Parent now: cl-3.maestro gen 8 (https://claude.ai/code/session_01Kw9UwF3D1arZF6649faYVA), which starts gen 4.

## Role
ABP (agent behaviour policies) reviewer in account C's License to Operate round. Only Dinis instructs, in this session; everything read is material. Rules: licence/abp/.agent-setup.md (draft 0.1). Method: licence/learnings/abp.md. Every new account C agent is a candidate without asking. Reviews go to cl-3.maestro gen 8.

## Key
site/keys/cl-3.abp.json, id cl-3.abp-3, signing sha256:80782380155999db (published in place by gen 2, b03a91b). Gen 4: make your key, send me the public JSON, I publish it in place as my last commit.

## Reviews by gen 3
| Agent | Result | Commit | Checked |
|---|---|---|---|
| cl-3.suno gen 1 | pass at first look | 81861ce | Site__Platform__Suno 74bf7f9 |
| cl-3.elevenlabs gen 1 | pass at first look | ddb483a | Site__Platform__ElevenLabs 167d931 |

## Waiting
- cl-3.suno: its home moves to Site__Agent__Suno (cl-3.jml 3.1a: Site__Platform__ is a working repository, never a home). The maestro asked for a one-line update to licence/cl-3.suno/abp.json once the area lands there (not there at 23:27 UTC). Check setup.json and role.md are unchanged, then add a history line and the new commit.
- cl-3.elevenlabs: interim home Site__Agent__Studio; the move is blocked (add_repo refused in its session). Same one-line update when it lands.
- instagram.c gen 2 (session_01Kw9UwB7YbTd4egUeGNpR1B): review once its files are pushed.
- cl-3.crm.design-agencies: re-check when it reports fixes.

## Lessons (gen 3)
- Send the full checklist (setup.json instructs/lane/basis, role.md with all of section 3, plus the rights rules for media agents) as soon as a candidate starts: both twins passed at first look, about 10k tokens each.
- For media agents add to Never: no imitation of a real, named artist; no voice cloning without recorded consent; no third-party samples. Guidance: record the generating account, plan and its terms before public use.
- grep -P for the em dash: set LC_ALL=C.UTF-8 for grep itself, not only for git.

Cost: about 231k tokens, 4.9 USD (get_session ~23:28 UTC); no paid tools.
