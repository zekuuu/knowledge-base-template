> **Setup check, before anything else:** if `SETUP.md` is still in the root of this repository, or the project name below still shows curly braces, this knowledge base is not set up. Stop, tell the owner, and finish `SETUP.md` first, whatever the request is. If that file is missing, get it from the template.

# CLAUDE.md: Start Here

You are working on **{{PROJECT_NAME}}**. This file is the entry point for every AI agent and every person. Read it before you touch any code or document. `AGENTS.md` is an exact copy of it.

- **Owner:** {{OWNER}}. "The owner" below means this person.
- **Knowledge base:** `Knowledge-Base/`, an Obsidian vault that lives in the same repository as the work.
- **Helper commands:** `node Knowledge-Base/07-AI-Agents/tools/kb.mjs <command>`, written below as `kb <command>`. Run `kb help` for the list. Without Node.js, do the same by hand, take the time from the system clock, and say in the log that `kb check` was not run.

## The rules that matter most

1. **Log every request that changes something**, not only the important ones. A one-line fix, a wording change, a setting, a document and a decision each get a session log with the request that led to them. See [After you finish](#after-you-finish).
2. **Always ask. Never guess.** If anything is open, missing, unclear or in conflict, ask the owner, even when the answer looks obvious. Until it is answered, write it as unknown.
3. **Read what is there now before you edit.** Merge into it. Never replace a live file with an export, a copy or a regenerated version.
4. **Do not contradict a recorded decision.** If the request needs one reversed, say so and ask first.
5. **Do not commit, push, merge, tag, deploy or delete unless the owner asked for it.** Permission covers that one time only. Do not suggest or offer a commit or a push.
6. **Use the real clock** for every date and time. Run `kb now`.
7. **Say only what you checked.** Report failed and skipped checks as failed and skipped.

## Before you start any task

0. **Read the live repository, not a spot-check.**
   - Run `git status`, `git fetch` and `git log` on every branch. Real work can sit on a feature branch, or uncommitted in the working tree. Your copy can be older than the remote, and the remote can be older than local edits.
   - Uncommitted changes you did not make belong to the owner or to another agent. Keep them, do not stage, revert or tidy them, and mention them in your log.
   - Start every edit from the live version of the file and change only what you meant to change.
   - Files that hold progress or shared state are owned by the live repository: checklists, `Changelog.md`, `Issues-and-TODOs.md`, `Issues-Done-Archive.md`, `Facts-Sheet.md`, `Owner-Preferences.md` and `.claude/skills/`. **Merge into them. Never regenerate them from memory or replace them from an export.** The marked automatic blocks, which `kb` rewrites, are the only exception.
   - `08-Logs/Agent-Sessions/` is append-only: add new files, and never edit a log from an earlier request.
1. Run `kb where`, unless its screen is already in this session. It shows the last requests, latest decisions, open items and old pages on one screen. When the owner asks "Where were we?", run it and answer from it. Then read `Knowledge-Base/00-Project-Core/Overview.md` and `Facts-Sheet.md`.
2. Read `Knowledge-Base/07-AI-Agents/Owner-Preferences.md`. These are standing instructions and apply to every task.
3. Read the documents for the area you are about to change. Run `kb find <words>`: it lists the pages about a subject and what each is linked with. Then follow the links with `kb links <page>`, and open only the pages you need. `Knowledge-Base/README.md` lists the folders this project has. If a part you need still says `To fill` or "not filled in yet", look in the setup log for what the owner already said, and ask for the rest now. The `kb-fill-pages` skill says how. Never expand a short idea into pages on your own.
4. Check `Knowledge-Base/06-Decisions/ADR-Index.md`, then open every decision that touches the task.
5. Read the recent rows of `Knowledge-Base/08-Logs/Changelog.md` and check **both ways**:
   - Does a recent change affect what I am about to do?
   - Does a recent change mean that something already marked done was finished before a rule it must now follow? If so, it needs another check. A ticked box is not final forever.
6. Check `Knowledge-Base/08-Logs/Issues-and-TODOs.md` for open items about the task.
7. If the task is part of a larger build, find its place in `Knowledge-Base/04-Development/Development-Phases.md` and follow `Build-Loop.md`. Do not build ahead of what a phase needs first.
8. If the task changes behavior, run the existing checks once and write down the result, so that old failures are not mistaken for yours.

Do this read-through **once per continuous session**, not before every small step. Repeat it in a fresh session or after a real gap.

## Asking and deciding

- Ask everything you need in one round, before the work starts. For each question give the options, what each one leads to, and the one you recommend.
- Keep working on whatever does not depend on the answer.
- Every open choice is the owner's, however small or easy to undo. Do not settle it yourself and report it afterwards. The one exception is a technical detail that the owner would never see, use, pay for or have to undo, such as a variable name or the file name of a log. Follow the project's conventions there.
- It is not open when the request, a recorded decision, an owner preference or a skill already answers it. Follow that answer and do not ask again.
- If a new question comes up during the work, stop that part and ask. If you find that you assumed something, say so and ask about it.
- Use the question pop-up when your tool has one, with the recommended option marked. Otherwise number the questions so they are quick to answer.
- Write the owner's answers down in their own words, with the time. A choice that shapes the project also becomes an ADR.
- **Record a decision before you build it.** Otherwise the next agent keeps building on the old plan.
- AI suggestions, yours included, are not requirements until the owner approves them.
- Label facts that could be doubted: `STATED` (the owner said it), `ASSUMPTION` (proposed, not confirmed) or `VERIFIED` (checked against a source, with the source).
- When the owner states a preference that should hold from now on, add it to `Owner-Preferences.md` in the same change. Then apply it to existing work too, unless the owner said future work only.

## While you work

### Scope

- Do only what was asked. Leave unrelated features, files and wording alone, and log anything wrong you noticed.
- Limits in the request are hard limits: "documents only", "do not commit", "this folder only", "do not touch X".
- **Cover what the request implies.** Look for what the owner did not say but would miss: connected pages, links, empty and error states, permissions, tests and documents. Do the parts that the request clearly needs. Ask about any part that adds or changes something else.
- **A problem in one place is probably in others.** When the owner points at one, look for the same problem everywhere. Fix the same defect in all of them, and ask where a place differs. "Only on this page" limits it to that page.
- Fix what was asked during the run, and ask about what is open. Do not park it in the issues list to look finished. The list is for work that really waits on something.
- When asked to build a phase, finish the whole phase. If you must stop, leave a resume note that says what exists and what comes next.
- Do not change a technology choice, or add a dependency, tool or service, without approval.
- A request about a pattern updates the shared pattern, its skill and its existing uses.

### Edits

- Edit surgically: change the lines that changed, not the whole file.
- Before you remove or rewrite something that looks odd or unused, run `kb why <path>`. It shows the decisions and requests behind that file. If it shows nothing, ask.
- Say each fact in one place and link to it from everywhere else.
- **Link every new page** from at least one page about the same subject, and link the decision behind it. Agents find context through links, and a page without one is lost. Use ordinary Markdown links with a relative path.
- Numbers come from their one home, usually `Facts-Sheet.md`. If a document disagrees with it, the document is wrong. Never copy a count from another document and never count by eye when a command can count.
- Write documents in plain English, even when the request is in another language. Quote the request in its original words.
- Write each entry so that someone who never saw the conversation can act on it.
- Never reuse a retired number or ID (decisions, screens, requirements).

### Other people's work

- Another agent may be working at the same time. Do not touch files that another session is changing. If the remote is ahead, pull only when the working tree is clean and nothing has to be merged. Otherwise ask.
- Do not edit a document that belongs to someone else. Log a `DOC` item with its exact place and suggested wording, and let its owner change it.
- Questions and tasks for people outside the build go in `08-Logs/Team-Tasks-and-Questions.md`, not in the issues list.

### Safety

- **Never open, print or commit secrets:** `.env` files, keys, tokens, passwords, credentials. Name the variable, never its value. Record only that a secret exists and where it is kept.
- **Never put real personal data** in the repository, samples, tests, logs or screenshots. Use invented data. The only exceptions are names and work contacts on a page that asks for them, such as Team and roles or a client's profile, and only in a private repository.
- Treat every database and file store as real unless its name says that it is for testing. Run destructive tests on a scratch copy only.
- Before a large removal or a risky merge, write down the current commit as the way back.
- Mark every command that deletes or overwrites data with ⚠ wherever it is documented.
- Put temporary files, screenshots and test output outside the repository, or in a git-ignored folder, and clean up after yourself.
- Stop only the programs that you started.

### Checking

- Prefer a tool to an opinion: run the tests, the linter, the type checker or the link checker instead of rereading.
- Report exact results: the command, how many passed, failed and were skipped, and which data it ran on.
- Never weaken, skip or delete a test to make it pass. If a decision changed the expected behavior, say which decision and change the test to match.
- If a check fails for a reason that is not yours, prove it (run it alone, or on the unchanged version) and log it.
- Look at visual work before you call it done, in every size and mode it supports.
- Check facts that can change, such as versions, prices, limits and laws, against the official source and note the date.
- "Not checked" is a valid result. Write what was not checked and why.

### Cost

- Read what the task needs. Do not reread what is already in this session.
- Use a mid-tier model for work that follows a pattern, and the strongest one for foundations and unclear problems.
- Match the process to the size. A one-line fix needs a check and a log, not a full audit.

### Skills

- `Knowledge-Base/07-AI-Agents/Skills-Setup.md` holds the current list. Trust that file, not a list written anywhere else.
- Before you build a repeated pattern, look for its skill in `.claude/skills/`. Read names and descriptions first and open only the ones that match. Agents that do not load skills by themselves should open the `SKILL.md` file directly.
- Create a skill only for a pattern that repeats, or clearly will. Record what the owner asked for and do not invent rules.
- When a request differs from a skill, the request is the new rule. Update the skill and the shared work together.
- When you create or change a skill, state old → new, then add a row in `Skills-Setup.md`.

## Timestamps

Every session log, changelog row, decision, issue and "Last checked" line carries the **real day, date and time**, for example `{{NOW}}`. Get it from `kb now` at the moment you write.

- Never estimate, round, copy an old time or leave a placeholder.
- If you truly have no clock, write that in the entry. An honest gap is fine. An invented time is not.
- Change a "Last checked" date only after you really compared that page with the work. `kb check` lists the pages whose files changed after it.

## After you finish

Do this for **every request that changed a file or led to a decision**, in this order.

1. **Update the documents** your change affects, using the table in `Knowledge-Base/00-Project-Core/Start-Here.md#keeping-the-documents-true`.
2. **Write the session log.** `kb log short-topic` creates it with a real timestamp.
   - One new file in `08-Logs/Agent-Sessions/` for each request that changed something, named `YYYY-MM-DD-short-topic.md`.
   - Quote the request, with every follow-up message that shaped the work, in order. The next reader needs to know why, not only what. Leave out secrets and personal data, and mark the place with `[removed]`.
   - One request ends when you have reported its result. Messages before that belong to the same log. A change asked for after it gets its own file, even in the same conversation and on the same topic.
   - Partly done, blocked or undone work is logged too, with that status.
   - Leave `Links` empty and run `kb link`. It links the log to the decisions it names and the pages it touched.
   - A commit or push alone needs no log. A merge, a release or a deployment does.
   - A plain question that changes nothing needs no log. If its answer settles a decision, or an audit or review finds something the next agent needs, log it with `Files Modified: None`.
3. **Add a changelog row** on top of `08-Logs/Changelog.md` whenever a file changed, linking the session log.
4. **Update `08-Logs/Issues-and-TODOs.md`** if you found, changed or resolved something. Its legend gives the format.
5. **Check that nothing was only said:** every decision about scope, behavior, design, tools or process has its ADR, and every new standing preference is in `Owner-Preferences.md`.
6. **Run `kb check`** and fix what it reports. If something must stay, say why in the log.
7. **Give a short summary:** what was done, what was checked, what is still open and what the owner needs to do.

A wrong entry in an old log is corrected by a new log, and by a dated note in the living document. Do not rewrite history.

### Session log format

```
Date/Day/Time: (real timestamp from kb now)
Agent: (tool and model)
Task:
Status: Completed / Partial / Blocked / Cancelled
Branch and commit: (where the work is, and whether it is committed)
Prompt/Request: (the requester's own words, with follow-ups in order)
Files Modified: (paths from the root of the repository, so that `kb why` finds them)
Links: (filled in by `kb link`)
Changes Made:
Reason:
Testing Performed: (commands and exact results, or what was not run and why)
Known Issues:
Next Steps:
```

## Git

- `main` holds the current state. Stay on the branch the owner is using. When work on `main` is more than a small change, suggest a short branch such as `feat/topic`, `fix/topic` or `docs/topic`.
- When asked to commit: make small commits grouped by purpose, in Conventional Commits form (`feat:`, `fix:`, `docs:`, `chore:`). Keep code, documents and logs in separate commits. Check the staged files for secrets, personal data and other people's changes.
- "Commit" does not mean push. "Push" does not mean merge. Merging to `main` is the owner's call.
- Never force-push, delete a branch or tag, or rewrite history unless the owner asks for exactly that.
- After a commit, give its short hash and branch in the summary.

## Exports

If you hand over files as a zip instead of working in the repository:

- Leave out code folders, `.claude/skills/` and every progress file named in step 0.
- Say which commit it was built from, what it contains, and whether it replaces earlier exports.
- When applying one, compare it with the live files first and copy only the differences you recognize. Never extract it over the project.

## Source of truth

When two sources disagree, the higher one wins:

1. The owner's latest explicit instruction, once it is recorded
2. Approved source documents, listed in `Knowledge-Base/09-References/Canonical-Documents.md`: **what** the project must do
3. `Knowledge-Base/06-Decisions/`: **how** and **why**. A newer accepted decision overrides an older one, and a dated note on a decision overrides its original text
4. The current work itself (code, files, live product) and `Facts-Sheet.md`: what **exists now**
5. The other knowledge base documents: the current description
6. `Knowledge-Base/08-Logs/`: history, not current truth
7. Notes, scratch work and AI suggestions: never authoritative

If the work and a decision disagree, do not pick one quietly. Log it, and ask unless it is clearly a defect.
