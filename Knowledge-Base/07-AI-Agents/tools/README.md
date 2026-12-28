# The `kb` tool

`node Knowledge-Base/07-AI-Agents/tools/kb.mjs help` lists the commands. It needs Node.js 20 or newer and installs nothing.

Settings are in [`../kb.config.json`](../kb.config.json):

| Setting | Meaning | Example |
|---|---|---|
| `timezone` | The time zone for every timestamp | `"Europe/Paris"` |
| `timezoneLabel` | The short name printed after the time | `"PHT"`. Use the zone name where clocks change in summer |
| `facts` | Project counts for the Facts sheet. `count: "lines"` counts the lines a command prints; `"text"` keeps its output. Commands run from the repository root on this computer, so add only commands you trust | `{ "name": "Test files", "command": "git ls-files \"*.test.*\"", "count": "lines" }` |
| `retired` | Words that must not appear as current any more. `pattern` is a regular expression | `{ "pattern": "email reset", "what": "Email reset, removed by ADR-007" }` |

## Where, why and old pages

- **`kb where`** shows the last three requests, the latest decisions, the open items and the old pages on one screen.
- **`kb why src/settings.js`** shows the decisions and requests behind a file or folder. It reads "Files Modified" in the session logs, so write full paths there. It also finds the names a file had before it was moved in Git.
- **Old pages:** `kb where` and `kb check` list a page when a file that it names in code marks or links changed more than a day after its "Last checked" date. To watch a whole folder, add a line under that date, such as ``**Covers:** `src/auth/`, `src/session/` ``. This needs a Git repository.

An old page is a sign, not proof. Compare it with the work before you change it, and update the date even when the page was still right.

## Reminders in Claude Code

`.claude/settings.json` runs this tool when a session starts, to show the agent the screen of `kb where`, and twice for each request. When a request arrives, it gives the agent the real time. When the agent is about to finish, it checks whether files changed since the request without a new session log and, if so, sends the agent back once to write it. This needs a Git repository. Other agents do not run these reminders, but `kb check` finds a missing log for any uncommitted change.
