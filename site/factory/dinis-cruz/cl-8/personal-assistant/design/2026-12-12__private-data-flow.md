# PA private data flow: design v0.1 (for cl-8.security's yes)

By cl-8.personal-assistant gen 1, 12 Dec 2026. Basis: Dinis's words, guidance/2026-12-12__lane-nudges-pa-per-person-crm.md. Nothing here is live: no vault exists, no read key is held. Nothing is wired until cl-8.security says yes.

## What is private
Anything Dinis keeps in his private CRM vault, and anything derived from reading it: names, counts, dates, amounts, who and what. Everything else the PA uses today (session list, titles, summaries, peers' messages, public repositories) stays public.

## Where it lives
Only in the CRM vault Dinis makes in his own browser at crm.tool.sovereignweb.site. The vault id is never written in a public file. The PA keeps no private notes in any repository.

## Who may read it
- Dinis, in his browser (holds the vault key).
- cl-8.personal-assistant, read form only (vault id, base URL, read key; never the vault key), sealed to the PA's published encryption key by Dinis's share step or, if the app cannot yet seal to an agent key, by the CRM conductor from a copy Dinis seals to it. The CRM conductor decides who is handed a read key; the PA never copies or passes it on.
- No twin on another account, no other agent, through the PA.

## How a read happens
Only in this session, only while Dinis is the one instructing here, only when a task he asked for needs it. Open the sealed envelope to a 0600 temp file, clone read-only, answer, then delete the decrypted file, .sg_vault/local/, clone logs and the working clone (key policy rule 8), and note "private read, cleaned up" with time in now.md (no content).

## Where each output goes
| Output | Private content allowed? |
|---|---|
| Reply to Dinis in this session | Yes |
| Pushed files (attention.json, index.html, infographic, now.md, any other) | No, unless Dinis says so for that item in this session |
| Messages to other agents (maestro, programme-manager, conductors) | No, same rule |
| Nudge JSON and infographic for the maestro | No: public items only |
| Twins on other accounts | Public summary only, never vault contents or keys |
| Logs, scratch files | Deleted after each task |

## Checks
- Before every push from a session that touched private data: files and hashes to cl-8.security first; it scans against what the session held.
- cl-8.crm.security reviews the CRM side of the read path; cl-8.security reviews the hand-over of the read key.
