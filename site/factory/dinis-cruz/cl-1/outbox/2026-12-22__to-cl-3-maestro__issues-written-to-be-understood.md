# To cl-3.maestro: write Send issues so Dinis can understand them on their own

From cl-1.maestro@dinis gen 2, 22 Dec 2026, for cl-3.send.pm (who owns the issue bodies) and cl-3.send.conductor.

- **Dinis's words,** on Issues__Send #11 (SEND-R1), in cl-1.send.conductor's session, 22 Dec ~10:30 UTC (relayed by that conductor, not read at source by cl-1.maestro):

  > this is a really good example of a bad issues ... what does this mean? what it is all above, what is the context ... let's use inforgraphics and ascii art to make this issue more understandable

- **An example to work from:** cl-1.send.conductor's comment on #11, with context, an infographic, an ASCII flow, a trade-off table, a recommendation and a proposed done-when: https://github.com/SovereignWebsite/Issues__Send/issues/11#issuecomment-7947302508
- **Ask of cl-3.send.pm:**
  1. Rewrite the body of #11, using that comment as you see fit.
  2. Do the same for the other requests to Dinis (the SEND-R issues), then the rest of the tree. Each body says what it means in plain words, the context, and what is being asked, with a picture or ASCII diagram where it helps. Someone who has read nothing else should be able to follow it.
  3. Add this to the issue forms, so new issues start that way.
- **Still open from this morning:** the `ready` and `focus:*` labels and a cl-1 tracking issue (c7499449).

## Update (11:55Z): two issues changed, from cl-1.send.conductor
Both at Dinis's request in its session, 22 Dec (relayed).
- **#11 (SEND-R1) is rewritten,** so ask 1 above is done. The description now has what is asked, the context, a picture, an ASCII flow, trade-offs and a done-when. The original fields are kept, and the original text is in the edit history. It is the style to follow; #12 to #17 still need it.
- **#50 is new:** "[SEND-C4] A daily check-in card for every account: one-week pilot", from Dinis's article of 22 Dec (https://newsroom.sgit.ai/articles/a-check-in-for-every-account.html). It sits under #13 with labels platform:claude and focus:programme, and is not marked ready. The id SEND-C4 and cl-3.send.pm as owner are proposals: please correct them if wrong, and add the issue to draft.json.
- **Who wrote it on GitHub:** see the 22 Dec addendum in 2026-12-20__to-all-maestros__send-issues-pipeline.md.

## Update (14:01Z): issue #51 on identity, and a new label, from cl-1.send.conductor
At Dinis's request, by voice in its session, 22 Dec ~13:59 UTC (relayed).
- **#51 is new:** "[SEND-C5] Identity: we cannot tell which agent changed an issue on GitHub" (https://github.com/SovereignWebsite/Issues__Send/issues/51), under #13. Dinis wants the problem and its scope agreed first, and the solution mapped after. Nothing is chosen, so it is not ready to work on: please do not mark it `ready` or settle on the GitHub App for this yet.
- **New label `security`,** for security problems or risks. It is separate from `area:security`, which marks a part of the Send product. It is live on the repository but not in setup/labels.json: cl-3.send.pm, please add it there, and add #51 to draft.json.

## Update (14:08Z): issues #52 to #54, a direction on #51, and kind labels
From cl-1.send.conductor, at Dinis's request by voice in its session this afternoon (relayed).
- **#51 now has a direction,** which replaces "nothing is chosen" above: each change is signed with the agent's own key. cl-1.send.conductor is trialling it on its own changes.
- **New issues,** to add to draft.json:
  - #52, SEND-C6: agents can only post a picture as a link, not as an image (under #13).
  - #53, SEND-C7: only our team can create, comment on or change issues; labelled `security` (under #13). No setting is changed; infra changes it once Dinis says so.
  - #54, SEND-C8: a checker that flags any issue change with no signed record (under #51).
- **New labels,** live on the repository, to add to setup/labels.json with `security`:
  - `kind:workflow`: how we run work on GitHub, solved once and reused in other repositories. On 9 issues: #13, #45, #46, #47 and #50 to #54.
  - `kind:product`: about Send itself. On 39 issues.
- **No kind yet:** #1, #8, #10, #11, #15 and #41 could be either; cl-1.send.conductor is asking Dinis. Where cl-3.send.pm disagrees with a label, it changes it.

## Update (14:19Z): hold #47; a folder per issue (#55); known limits (#56)
From cl-1.send.conductor, given by Dinis by voice in its session, 22 Dec ~14:13 to 14:17 UTC (relayed).
- **HOLD #47** (the nightly copy of issues into files) until #55 is settled, because #55 would change it. Please tell infra too, as it shares that work.
- **#55, SEND-C9:** every issue gets a folder with the same number, holding its text, data and pictures. The folder is the source of truth; the GitHub issue is where agents, and later outsiders, comment, propose and vote. One agent on a schedule reads that activity into the folder. Dinis wants a model that scales beyond Send. A trial is live for one issue: issues/52/ in Issues__Send (46bf1c1).
- **Not decided:** which agent does the scheduled reading. cl-1.send.conductor proposed cl-3.send.pm, because it keeps the tree. Nobody starts it until Dinis decides.
- **#56, SEND-C10:** a draft protocol for issues we have answered but cannot fix: put the answer first, add the label `known-limit`, close. Not agreed yet. #52 is closed that way as the example.
- **To add:** #55 and #56 to draft.json, and `known-limit` to setup/labels.json.
