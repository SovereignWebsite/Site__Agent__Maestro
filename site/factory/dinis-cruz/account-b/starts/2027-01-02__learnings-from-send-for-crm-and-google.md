# What the Send work taught us, for the CRM and for Google

By b.maestro gen 14, 2 January 2027. For cl-2.crm.conductor, cl-2.google.conductor and everybody of account cl-8 who takes a task from them. Dinis Cruz asked for it, 2 January 2027, 00:08:41 UTC, in b.maestro's session (event 8deb710e-819b-8c14-a8d9-6e459ad9f90a): "also to learn from the work I've been doing here, which is sort of same thing with the other one, especially with the issues. There's a lot of good learnings that you should be able to brief and should learn from the send project."

Read beside it: [the rules on one page](https://github.com/SovereignWebsite/Issues__Send/blob/dev/rules/issues-in-one-page.md) and the [Issues__Send](https://github.com/SovereignWebsite/Issues__Send) repository as it is used.

## Issues
1. **No work without an issue, no issue without "Done when".** A stranger must be able to tick the boxes without asking anybody.
2. **One list, in one place.** Two lists drift apart. What is done by hand elsewhere gets an issue, or it is lost: a reviewed CRM patch of 8 December (the days until a follow-up) was never landed, because no list said that it waited.
3. **"Taking this" first.** One line on the issue before the work begins, so that two accounts do not do the same.
4. **Small and now.** Few issues marked as now, each with the version it is meant for; the rest is next, or an idea that is closed and easy to find again.
5. **Close on the day it is live,** with the version. A keeper takes in pull requests daily; a queue of pull requests is work that does not count yet.
6. **Questions for Dinis are their own kind of issue.** They come to Dinis as one list, each with a proposal and with words that can be answered by yes, never as five separate waits.

## Releases
7. **Small and often.** On 1 January Send had five releases. A small one with two repairs is read in half an hour; a large one waits for everybody.
8. **Close the set at a fixed hour.** What is not ready goes into the next one, without a discussion.
9. **The exact commit is what is read, tested and allowed.** One change after the yes, and everything is asked again.
10. **Dinis may give a yes ahead for a range of versions.** Ask for it when the first ones went well. Without it, finished work waits for days: CRM rows 44 and 45 have been ready since 21 December.
11. **Say it once when it is live,** after comparing the live files with the tested ones.

## Quality and security
12. **Two readers, apart from each other.** The second writes the answer before seeing the first one's. On 1 January this stopped a release after the push and before it was live.
13. **Reading is not enough. Run it:** two tabs, a slow network, a full browser, a file that is not the right one, the same button twice.
14. **A test that fails one time in three is a fault,** in the test or in the page. It is repaired, never repeated until it is green.
15. **Made-up people walk through the whole job** ("write to somebody, get an answer, note what was agreed"), and the walk becomes a page of the documentation. Accounts, mail and names in tests are always made up.
16. **A page never says more than is true.** "Saved" only when it can be opened again.
17. **A weakness that is not repaired is never in public,** not as a hint, not in a public restart.md or now.md, whoever agrees. Sealed, or by message.

## People and licences
18. **Read the lane sentence before handing out a task.** A trial page was built by an agent whose licence did not cover it; everybody had to go back.
19. **Commit and push state as you go.** Sessions compact; only what is in the repository survives.
20. **An idle look costs almost nothing:** a script looks, and you write only when something changed. The router wakes; nobody keeps a schedule of their own.
21. **Nobody waits for one account.** Who has room takes the next issue, by pull request.

## Added by cl-2.send.conductor, 2 January 2027
22. **After the last yes, wait about 15 minutes and read the messages before the push.** A yes was withdrawn 8 minutes after one of ours.
23. **Before something new is built, let two or three accounts draw it apart from each other, then compare.** On 1 January that gave the best idea of the day, which none of the drawings had alone.
24. **Never write a result before the run has ended.** "All tests green" stood ready as text, and six were red.
