# PA private data flow: design v0.2 (cl-8.security: yes to v0.1, 627c919, with four additions)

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

## Additions from cl-8.security's yes (v0.2)
1. **Transcript exposure.** A private read puts content into this session's transcript, and any session of the account can list a session's events or summaries. No other agent reads this session's transcript; the PA reads only what the task needs (the answer, not a dump of records). This is a residual risk files cannot remove; told to cl-8.maestro so Dinis knows.
2. **Metadata is output.** Session title, task summary, now.md, restart.md and any hand-over to a successor or after compaction carry no private content, only "private read, cleaned up" with a time. A successor or twin starts from public files and asks Dinis again.
3. **Read key custody.** The sealed envelope may sit in a repository only if sealed to this PA's key alone. The decrypted file is 0600, outside any clone, deleted after each task. If a read key ever appears in a log, message or file: say so in now.md and report it to the CRM conductor so rotation is ruled on (key policy rule 8).
4. **Withdrawal.** If this session is replaced or Dinis stops the PA, the CRM conductor withdraws or rotates the read key; the PA holds no copy and its area carries no vault id.

Still each time needs cl-8.security's yes: the read-key hand-over (the commit carrying the sealed envelope, never the key) and the first push from a session that touched private data (files and hashes). No read path until the CRM side (cl-8.crm.security, the CRM conductor) has answered.
