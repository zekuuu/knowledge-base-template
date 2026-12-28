---
name: kb-sync-docs
description: Bring the knowledge base and READMEs back in line with the real work. Use when asked to update, sync or refresh the docs, after a merge or release, or when pages disagree with the project. Changes documents only.
---

# Sync the documents

Documents only. If the work itself looks wrong, log it; do not fix it here. Commit nothing unless asked.

1. **Find the starting point.** Read the last sync notes in `08-Logs/Sync-*/`, or the last commit that changed the knowledge base. Fetch, then list branches with work that is not on `main`. If there are uncommitted changes, say what you will compare against.
2. **List what changed** since then: `git log` and `git diff --stat`, new decisions, new changelog rows.
3. **Run** `kb refresh` and `kb check`. Start with the pages it lists as older than the work.
4. **Compare both ways.** For each page: is every statement still true? For each change: is it described somewhere? Read the work itself, not another page, as evidence.
5. **Copy `Templates/Sync-Notes.md`** to `08-Logs/Sync-YYYY-MM-DD/NOTES.md` and fill in the differences as you go, each with its evidence.
6. **Fix the page** where the work clearly follows a decision. Where the page and the work disagree and no decision settles it, ask.
7. **Leave history alone:** old logs, changelog rows, accepted decisions and dated notes keep what was true then.
8. **Update the "Last checked" line** only on pages you really compared.
9. **Diagrams:** change the text source, redraw the export, and look at the result.
10. **Documents owned by others:** list the change in `What-Changed.md` in the Project-Documents folder if the project has it, otherwise in the session log, and do not edit the original.
11. Report the pages changed, the numbers changed (old → new), what was not checked and what needs an answer.
