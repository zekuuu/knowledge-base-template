# Knowledge Base Template

A ready-made project knowledge base for Obsidian and AI agents. Start a project from it, let your agent do the setup, and never explain the same rules again.

## Start a project

**A new project**

1. Click **Use this template**, then **Create a new repository**.
2. Clone the new repository and open it in your AI agent.
3. Say:

   > Read SETUP.md and do it from start to end. My project: (one sentence, a long description, pasted notes, or attach a file)

**A project you already have:** open it in your agent and say:

> Add the knowledge base from (this repository's address) to this project. Read its SETUP.md and follow it from start to end. Do not overwrite my files.

Setup takes one message and a few taps. The agent reads what you gave it and recommends the folders that fit. It fills in pages only from a complete source, such as a brief, a specification or existing code. From a short idea it writes nothing: the pages stay marked `To fill` until you have more. Then give your agent the document and say "fill in the pages from this".

`SETUP.md` holds the complete instructions and deletes itself at the end. You can also follow it by hand. The `kb` tool needs [Node.js](https://nodejs.org) 20 or newer and installs nothing.

## What a project gets

| Part | What it does |
|---|---|
| `AGENTS.md`, `CLAUDE.md` | The rules for every agent: what to read first, when to ask, how to work safely, and what to record |
| `<Project>-Knowledge-Base/` | The Obsidian vault: project pages, decisions, preferences, logs, issues, references |
| `.claude/skills/` | Six procedures: fill in pages, record a decision, sync the docs, audit the issues, sort feedback, hand off work |
| `.claude/settings.json` | Stops Claude Code from reading common secret files, and sends Claude Code back once if it changed something without logging it |
| `kb` tool | Real timestamps, new logs and decisions, indexes, counts, and `kb check` |

## The folders

`Knowledge-Base/` starts with the 10 required folders. Another 16 wait in `optional-folders/`. During setup your agent recommends the ones that fit your project. You accept them in one tap, or tick your own. Setup numbers the chosen ones from 10, and the rest are deleted.

| | Folders |
|---|---|
| **Required** | Project Core, Requirements, Architecture, Design, Development, Testing, Decisions, AI Agents, Logs, References |
| **Optional: building** | Security and Privacy, Deployment |
| **Optional: business** | Brand, Products and Pricing, Clients, Operations, Marketing, Legal and Compliance, Finance |
| **Optional: knowledge** | Project Documents, Planning, Research, Meetings, Content, User Guides and Support, Data and Analytics |

## The main ideas

- **Every change is logged**, however small, with the request that led to it in the requester's own words.
- **Agents always ask and never guess.** Unknowns stay marked as unknown.
- **Decisions come before building**, keep their history, and are never quietly contradicted.
- **Preferences are remembered.** Something the owner says once is written down and applies to all later work.
- **One place for each fact.** Other pages link to it.
- **A command checks it.** `kb check` finds missing logs, invented times, broken links, wrong counts and pages that describe removed things.

## Make it yours

To change the template itself, tell your agent so: "This is the template. Do not set it up."

- **Defaults** are Philippine time, in `Knowledge-Base/07-AI-Agents/kb.config.json`, and no Microsoft Edge, in `Owner-Preferences.md`. Setup asks about both.
- Keep the template free of any one project's names and rules.
- `{{PROJECT_NAME}}`, `{{OWNER}}` and `{{NOW}}` are filled in by setup. When a folder is not added, setup removes every table row that links to it, so link to optional folders from tables only, through `optional-folders/`. Setup corrects those links.
- After editing `AGENTS.md`, run `node Knowledge-Base/07-AI-Agents/tools/kb.mjs sync-agents`.

Projects made from the template do not change when it does.

## License

[MIT No Attribution](LICENSE). Use it for anything, public or private, with no credit needed. Setup deletes this license, and your project gets its own.
