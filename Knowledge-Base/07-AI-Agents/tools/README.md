# The `kb` tool

`node Knowledge-Base/07-AI-Agents/tools/kb.mjs help` lists the commands. It needs Node.js 20 or newer and installs nothing.

Settings are in [`../kb.config.json`](../kb.config.json):

| Setting | Meaning | Example |
|---|---|---|
| `timezone` | The time zone for every timestamp | `"Europe/Paris"` |
| `timezoneLabel` | The short name printed after the time | `"PHT"`. Use the zone name where clocks change in summer |
| `facts` | Project counts for the Facts sheet. `count: "lines"` counts the lines a command prints; `"text"` keeps its output. Commands run from the repository root on this computer, so add only commands you trust | `{ "name": "Test files", "command": "git ls-files \"*.test.*\"", "count": "lines" }` |
| `retired` | Words that must not appear as current any more. `pattern` is a regular expression | `{ "pattern": "email reset", "what": "Email reset, removed by ADR-007" }` |

## Reminders in Claude Code

`.claude/settings.json` runs this tool twice for each request. When a request arrives, it gives the agent the real time. When the agent is about to finish, it checks whether files changed since the request without a new session log and, if so, sends the agent back once to write it. This needs a Git repository. Other agents do not run these reminders, but `kb check` finds a missing log for any uncommitted change.
