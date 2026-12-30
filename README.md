<div align="center">

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="template-assets/brain.png">
  <img alt="Pixel art. Loose stars above a campfire link up into a graph shaped like a brain. Then a gold path runs through it: Start here, Decisions, No dark mode, The reason. Around the fire sit four robots with the names and logos of Claude, Codex, Grok Build and Copilot." src="template-assets/brain.gif">
</picture>

<br><br>

<img src="template-assets/logo/logo.svg" width="96" height="96" alt="Logo: a W made of linked stars. The last star is white.">

# Where Were We

### Your AI agents have memory. Your project doesn't.

Claude Code remembers in one place. Codex remembers in another. Neither can tell the other why you dropped dark mode.<br>
<b>Where Were We</b> gives your repo one memory for all of them: an Obsidian vault of linked pages.<br>
Your agents follow the links to the context they need. You can open the same memory and see it as a graph.

<img src="template-assets/logos/claude-code.svg" width="20" height="20" alt=""> Claude Code &nbsp;&nbsp; <img src="template-assets/logos/codex.svg" width="20" height="20" alt=""> Codex &nbsp;&nbsp; <picture><source media="(prefers-color-scheme: dark)" srcset="template-assets/logos/cursor-dark.svg"><img src="template-assets/logos/cursor-light.svg" width="20" height="20" alt=""></picture> Grok Build, was Cursor &nbsp;&nbsp; <picture><source media="(prefers-color-scheme: dark)" srcset="template-assets/logos/copilot-dark.svg"><img src="template-assets/logos/copilot-light.svg" width="20" height="20" alt=""></picture> GitHub Copilot &nbsp;&nbsp; <img src="template-assets/logos/obsidian.svg" width="20" height="20" alt=""> Obsidian, optional

[![Release](https://img.shields.io/github/v/release/zekuuu/where-were-we?include_prereleases&label=release&color=0F766E)](https://github.com/zekuuu/where-were-we/releases)
[![Template license: MIT-0](https://img.shields.io/badge/template-MIT--0-blue)](LICENSE)
[![Node.js 20 or newer](https://img.shields.io/badge/node-%E2%89%A5%2020-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Dependencies: none](https://img.shields.io/badge/dependencies-none-2ea44f)](Knowledge-Base/07-AI-Agents/tools/kb.mjs)
[![Obsidian vault](https://img.shields.io/badge/Obsidian-vault-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)

</div>

## Quick start

**Open your project in your AI agent, new or existing, and paste this:**

```text
Set up https://github.com/zekuuu/where-were-we here. Follow its SETUP.md, keep my files.
```

There is nothing to download first, and an empty folder is fine. Your agent gets the template, reads the files you already have, and asks what the project is if it can't tell. [See what happens next](#what-happens-during-setup).

- **You need** [Git](https://git-scm.com), [Node.js](https://nodejs.org) 20 or newer, and an agent that can run commands, such as Claude Code, Codex or Grok Build. Obsidian is [optional](#obsidian-is-optional).
- **Keep the repository private,** because the logs quote your prompts word for word.

<details>
<summary><b>I'd rather start from a new GitHub repository</b></summary>

[Create a repository from this template](https://github.com/new?template_name=where-were-we&template_owner=zekuuu) and choose **Private**, or use a terminal:

```sh
gh repo create my-project --template zekuuu/where-were-we --private --clone
```

Then open it in your agent and say:

```text
Read SETUP.md and do it from start to end.
```

</details>

---

**More:** [The linked memory](#a-linked-memory-your-agents-can-follow) · [Obsidian](#obsidian-is-optional) · [Your agents](#one-memory-for-all-your-agents) · [Where and why](#ask-where-ask-why) · [What you get](#what-you-get) · [The kb tool](#the-kb-tool) · [Questions](#questions) · [Changelog](CHANGELOG.md)

<picture>
  <source media="(max-width: 640px)" srcset="template-assets/compare-narrow.png">
  <img alt="An invented example with the same request in two sessions. Without the template, the agent adds dark mode that was dropped last week and a library nobody asked for, and nothing is written down. With it, the agent reads the decision against dark mode first, asks one question, does the work and logs it." src="template-assets/compare.png">
</picture>

## Sound familiar?

- You start every session by explaining the same project.
- You hit the limit in one agent, opened another, and had to explain everything from zero.
- It says "You're absolutely right!", fixes it, and does the same thing again tomorrow.
- It removed the odd-looking line you kept on purpose. The reason was in a chat you closed.
- You asked for one change. It made eleven, and told you about three.
- Your best decisions are buried in old chats that nobody will ever read again.
- You come back after a month, and you can't remember why you built it that way either.

You are not bad at prompting. The reasons were never written down where the next session could find them. This template gives them a place in your repo, and makes writing them down part of the work.

## What changes

| Without it | With it |
|---|---|
| A new session starts without yesterday's conversation | The agent reads your rules, decisions and recent changes first |
| It guesses, and you find out later | It asks first, with options and a recommendation. What nobody knows stays marked as unknown |
| Another agent means starting over | Every agent reads the same files, so the next one goes on from there |
| An old decision gets undone by accident | Decisions have a record with the reason, and the agent checks it before it touches anything |
| "Why did we do it this way?" | The agent logs every change, with your request in your own words |
| "I already told you, no dark mode" | Say a preference once. It is written down and applies from then on |
| The agent searches the whole repo for context | It finds one page, and the links lead to the rest |
| You reread old chats to find where you stopped | `kb where` shows it on one screen |
| The docs were true in March | `kb check` lists pages older than the code they describe, and finds missing logs and broken links |

### Who it is for

- **Solo developers** with several projects, who come back to one after a month and need to know where it stood.
- **Freelancers and small teams**, where the next person, or the next agent, has to pick up without a call.
- **Students** with a thesis or capstone, who have to explain every decision to a panel.
- **Anyone who runs work with AI agents**, also when it is not code: a shop, a service, research, content.

## A linked memory your agents can follow

A decision links to the page it changed. A log links to the decision behind it. So one page is enough to find the others, for you and for your agent.

You ask for a settings page. Before it starts, your agent looks up what the project already knows. This is real output from an invented to-do app:

```text
$ kb find dark mode
"dark mode": 9 page(s)

ADR-004 No dark mode
  To-Do-App-Knowledge-Base/06-Decisions/ADR-004-No-dark-mode.md
  "One light theme. Dark mode doubled the design work and two people used it."
  Linked with: Theme | 2026-12-13 Icon set | 2026-12-01 Button states | 2026-10-23 New colors | 2026-10-04 Drop dark mode

2026-10-04 Drop dark mode
  To-Do-App-Knowledge-Base/08-Logs/Agent-Sessions/2026-10-04-drop-dark-mode.md
  "Task: Drop dark mode"
  Linked with: ADR-004 No dark mode | Theme
...
```

The decision, the reason, the design page it changed and the day you asked for it, without opening every file. That project's memory holds about 11,000 words, and the full answer is 140.

- **`kb find`** lists the pages about a subject, with what each one is linked to. **`kb links`** shows every page that a page links to, and every page that links back.
- **The links get made.** `kb link` connects each new log to the decisions it names and the pages it changed, and `kb check` fails when a new log has no links. It also lists pages that nothing links to.
- **They are ordinary Markdown links,** so they work in Obsidian, on GitHub and in any editor.

Agents don't look at the graph picture. They read the links in the files, and Obsidian draws its graph from those same links.

## Obsidian is optional

Your agents never need it, and you can read every page on GitHub or in an editor. With [Obsidian](https://obsidian.md) installed, which is free, you also get this:

<img alt="The graph view in Obsidian. Dots in different colors, one for each page, joined by lines. The decision ADR-004 No dark mode is highlighted, with purple lines to the seven pages it is linked with." src="template-assets/obsidian-graph.png" width="820">

<sub>A real screenshot of the same invented to-do app. Pointing at a decision lights up everything it is linked with.</sub>

| With Obsidian you can | How |
|---|---|
| See your whole project at once | Open the graph view. The colors for each folder are already set up |
| Spot what was forgotten | A dot with no lines is a page that nothing links to |
| See what a decision touched | Open it and look at its backlinks |
| Read and correct what your agents wrote | It is a normal page, so edit it like one |
| Jump to any page | Press `Ctrl+O` or `Cmd+O` and type a few letters of its name |
| Rename a page without breaking links | Obsidian updates the links to it |

To start, choose **Open folder as vault** and pick your `<Project>-Knowledge-Base` folder. There are no plugins to install. If you want your agent to use Obsidian itself, there is an official [command line tool](https://obsidian.md/help/cli) and a set of [agent skills](https://github.com/obsidianmd/obsidian-skills). This template needs neither.

## One memory for all your agents

Start in Claude Code, go on in Codex, finish in Grok Build. Hit your limit halfway? Open the next agent and ask: **"Where were we?"**

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#283257', 'primaryTextColor': '#ffffff', 'primaryBorderColor': '#7f8bbd', 'lineColor': '#7f8bbd', 'edgeLabelBackground': '#283257', 'tertiaryTextColor': '#ffffff'}}}%%
flowchart LR
    A[Claude Code] <--> K[("Your repo:<br>rules, decisions,<br>logs, open issues")]
    B[Codex] <--> K
    K <--> C["Grok Build<br>(was Cursor)"]
    K <--> D[Copilot<br>and others]
```

- **Switch any time.** The memory is plain Markdown in your repo, not inside one tool or one account.
- **See who did what.** Every log names the agent, your request, and what it checked.
- **Use more than one at once.** Each session writes its own log, and the rules tell agents to leave alone the files another session is changing.
- **Nothing to move if you leave.** Cancel one agent, and your project's memory stays where it is.

| Agent | Reads the rules | Uses the skills | Automatic reminders |
|---|---|---|---|
| <img src="template-assets/logos/claude-code.svg" width="20" height="20" alt=""> **Claude Code** | By itself | By itself | Yes |
| <picture><source media="(prefers-color-scheme: dark)" srcset="template-assets/logos/copilot-dark.svg"><img src="template-assets/logos/copilot-light.svg" width="20" height="20" alt=""></picture> **GitHub Copilot** | By itself | By itself | No |
| <img src="template-assets/logos/codex.svg" width="20" height="20" alt=""> **Codex** | By itself | When the rules say so | No |
| <picture><source media="(prefers-color-scheme: dark)" srcset="template-assets/logos/cursor-dark.svg"><img src="template-assets/logos/cursor-light.svg" width="20" height="20" alt=""></picture> **Grok Build**, Cursor until November 2026 | By itself | By itself | No |
| **Devin Desktop** (was Windsurf), **Jules, Zed, Amp, opencode** and others that read [AGENTS.md](https://agents.md) | By itself | When the rules say so | No |
| **Gemini CLI** | After [one setting](https://geminicli.com/docs/cli/gemini-md/) | When the rules say so | No |
| **Any other agent** that can open your files | Say "Read AGENTS.md first" | When the rules say so | No |

Taken from each tool's own documentation or the AGENTS.md list in December 2026.

## Ask where. Ask why.

The rules tell your agent when to run these, Claude Code sees the first one when a session starts, and you can run them too. This is real output from an invented project.

**Where were we?** The last requests, decisions, open items and outdated pages, on one screen:

```text
$ kb where
My App, Monday, December 28, 2026 — 13:01 PHT
Branch main. Nothing uncommitted.

LAST REQUESTS
- Tuesday, December 22, 2026 — 14:32 PHT, Grok Build: Add a settings page (Completed)
  Asked: "Add a settings page." Saved with the account
- Saturday, December 19, 2026 — 16:40 PHT, Codex: Limit login attempts (Completed)
  Asked: "someone tried 400 passwords last night, stop that"
  Next Steps: Tell people how long to wait
- Monday, December 14, 2026 — 10:20 PHT, Claude Code: Remove dark mode (Completed)
  Asked: "drop dark mode, nobody uses it"

LATEST DECISIONS
- ADR-004 No dark mode (Accepted by Alex)

OPEN (2)
- FIX: Settings do not save on a slow connection
- DECIDE: Do we email people after a blocked login?

PAGES OLDER THAN THE WORK (1)
- My-App-Knowledge-Base/02-Architecture/Login.md: src/login.js changed 14 days after "Last checked"
```

**Why is this here?** `git blame` shows who changed a line. This shows what you asked for, and the reason:

```text
$ kb why src/theme.js
src/theme.js: 1 decision(s) and 1 request(s)

ADR-004 No dark mode (Accepted by Alex)
  Decided: One light theme. Dark mode doubled the design work and two people used it.
  Record:  My-App-Knowledge-Base/06-Decisions/ADR-004-No-dark-mode.md

Monday, December 14, 2026 — 10:20 PHT, Claude Code
  Asked:   "drop dark mode, nobody uses it"
  Changed: Removed the switch. Kept the empty theme() call, because old saved settings still use it
  Reason:  ADR-004
  Log:     My-App-Knowledge-Base/08-Logs/Agent-Sessions/2026-12-14-drop-dark-mode.md
```

That empty `theme()` call is the kind of odd-looking line that the next agent deletes.

## What happens during setup

You paste [the prompt](#quick-start), then setup takes one message and a few taps.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#283257', 'primaryTextColor': '#ffffff', 'primaryBorderColor': '#7f8bbd', 'lineColor': '#7f8bbd', 'edgeLabelBackground': '#283257', 'tertiaryTextColor': '#ffffff'}}}%%
flowchart TD
    A([You describe the project]) --> B[You confirm once:<br>project, folders, settings]
    B --> C{Full document<br>or existing code?}
    C -- yes --> D[Fills in the pages<br>it covers]
    C -- only an idea --> E[Leaves the pages empty,<br>invents nothing]
    D --> F([Setup is logged and checked,<br>and SETUP.md deletes itself])
    E --> F
```

You can fill in the empty pages later. Give your agent the document and say "fill in the pages from this".

## How it works

One session leaves behind what the next one needs, even when the next one is a different agent:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'actorBkg': '#283257', 'actorTextColor': '#ffffff', 'actorBorder': '#7f8bbd', 'actorLineColor': '#7f8bbd', 'signalColor': '#6b78b4', 'signalTextColor': '#6b78b4', 'noteBkgColor': '#ffd34d', 'noteTextColor': '#15171c', 'noteBorderColor': '#ffd34d'}}}%%
sequenceDiagram
    participant You
    participant A as Claude Code, Monday
    participant K as Knowledge base
    participant B as Codex, Tuesday
    You->>A: "Drop dark mode"
    A->>K: Decision, log and changelog row
    Note over A: Session ends. Codex never saw it
    You->>B: "Add a settings page"
    B->>K: Reads rules, decisions and recent changes
    B->>You: Asks one question, with a recommendation
    You->>B: Answers
    B->>K: Logs what it did and why
```

Every request that changes something goes through the same steps:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#283257', 'primaryTextColor': '#ffffff', 'primaryBorderColor': '#7f8bbd', 'lineColor': '#7f8bbd', 'edgeLabelBackground': '#283257', 'tertiaryTextColor': '#ffffff'}}}%%
flowchart LR
    A[Read the rules,<br>decisions, logs] --> B[Ask what<br>is unclear]
    B --> C[Do the work]
    C --> D[Update pages,<br>write the log]
    D --> E[Run<br>kb check]
    E -. next request .-> A
```

<details>
<summary><b>What a log looks like</b></summary>

An invented example. The real ones are written by your agent, one for each request that changed something.

```text
Date/Day/Time: Tuesday, December 22, 2026 — 14:32 PHT
Agent: Claude Code
Task: Add a settings page
Status: Completed
Branch and commit: main, not committed
Prompt/Request: "Add a settings page." Asked where settings are saved. Answer: "1" (with the account)
Files Modified: src/settings.js, 03-Design/Screen-Inventory.md
Changes Made: Settings page with name, language and notifications. No dark mode switch (ADR-004)
Reason: People could not change their language
Testing Performed: npm test, 48 passed, 0 failed. kb check passed
Known Issues: None
Next Steps: None
```

</details>

## What you get

| Part | What it does |
|---|---|
| [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md) | The rules for every agent: what to read first, when to ask, how to work safely, and what to record |
| [`Knowledge-Base/`](Knowledge-Base/README.md) | The Obsidian vault: project pages, decisions, preferences, logs, issues, references. Setup renames it to `<Project>-Knowledge-Base/` |
| [`optional-folders/`](optional-folders) | 16 more folders. Setup adds the ones you choose and deletes the rest |
| [`.claude/skills/`](.claude/skills) | Six procedures: fill in pages, record a decision, sync the docs, audit the issues, sort feedback, hand off work |
| [`.claude/settings.json`](.claude/settings.json) | Shows Claude Code where you left off, stops it from reading common secret files, and sends it back once if it changed something without logging it |
| [`kb`](#the-kb-tool) | Where you left off, why a file is the way it is, real timestamps, new logs and decisions, counts and checks |

### Folders

| | Folders |
|---|---|
| **Required** | Project Core, Requirements, Architecture, Design, Development, Testing, Decisions, AI Agents, Logs, References |
| **Optional: building** | Security and Privacy, Deployment |
| **Optional: business** | Brand, Products and Pricing, Clients, Operations, Marketing, Legal and Compliance, Finance |
| **Optional: knowledge** | Project Documents, Planning, Research, Meetings, Content, User Guides and Support, Data and Analytics |

<details>
<summary><b>A project after setup</b></summary>

```text
my-project/
├── AGENTS.md                      Rules for every agent
├── CLAUDE.md                      The same rules, for Claude Code
├── README.md                      Your project's own README
├── .claude/
│   ├── settings.json              Closed secret files, reminders
│   └── skills/                    Six procedures
└── My-Project-Knowledge-Base/     Open this folder in Obsidian
    ├── 00-Project-Core/           Overview, scope, facts, people
    ├── 01-Requirements/
    ├── 02-Architecture/
    ├── 03-Design/
    ├── 04-Development/
    ├── 05-Testing/
    ├── 06-Decisions/              One record for each decision
    ├── 07-AI-Agents/              Preferences, templates, the kb tool
    ├── 08-Logs/                   Session logs, changelog, issues
    ├── 09-References/
    └── 10-Planning/               The optional folders you chose, from 10
```

</details>

## The kb tool

One file, no packages to install. After setup, run it from the root of your project:

```sh
node My-Project-Knowledge-Base/07-AI-Agents/tools/kb.mjs check
```

`kb` below is short for `node` and that path.

| Command | Use |
|---|---|
| `kb where` | The last requests, decisions, open items and outdated pages |
| `kb why path` | The decisions and requests behind a file or folder |
| `kb find words` | The pages about a subject, and what each is linked with |
| `kb links page` | What a page links to, and what links back |
| `kb link` | Link new logs to their decisions and pages |
| `kb now` | The real date and time, for logs |
| `kb log short-topic` | A new session log |
| `kb adr Short title` | A new decision record |
| `kb refresh` | Rebuild the decision index, facts and issue counts |
| `kb check` | Check everything. It changes nothing |
| `kb version` | The template version this project came from |

`kb help` lists the rest. Your agent runs these for you. `kb check` ends with an error when something fails, so it also works in a Git hook or in CI. This is what it looks like when three things are wrong:

<img alt="Real output of kb check. Fourteen checks pass and three fail: changed files without a session log, a changelog row that says Monday on a date that is a Tuesday, and a link to a page that does not exist." src="template-assets/kb-check.png" width="820">

## Versions and updates

The template follows [Semantic Versioning](https://semver.org), and [CHANGELOG.md](CHANGELOG.md) lists what changed.

| Number | Goes up when |
|---|---|
| **Major** (1.x to 2.0) | A project that updates has to change something by hand, such as a renamed folder or command |
| **Minor** (1.0 to 1.1) | Something was added, and projects keep working as they are |
| **Patch** (1.0.0 to 1.0.1) | Something was fixed or reworded |

**A project does not change when the template does.** To bring in a newer version, say this to your agent in that project:

```text
Update this knowledge base from its template. Follow "Updating from the template"
in the 07-AI-Agents README, and keep my pages, logs and rules.
```

## Questions

<details>
<summary><b>My agent already has memory. Why this?</b></summary>

It does, and you can keep it on. It solves a different problem:

- [Claude Code](https://code.claude.com/docs/en/memory) and [Codex](https://learn.chatgpt.com/docs/customization/memories) keep their memory on your computer, each for itself. Codex's is off until you turn it on.
- [Copilot](https://docs.github.com/en/copilot/concepts/agents/copilot-memory) keeps facts about a repository for Copilot, and deletes a fact that goes unused for 28 days.

Those are for the agent itself. This is the project's own record: what you asked for in your words, what was decided and why, and what is still open. It is in Git, so you can read it, review it and correct it, and every agent gets the same one. Codex's documentation gives the same advice: keep required guidance in `AGENTS.md` or in documentation in the repo.

If you use one agent on one computer and never come back to old work, its own memory may be enough.

</details>

<details>
<summary><b>How is it different from claude-mem, agentmemory or Beads?</b></summary>

[claude-mem](https://github.com/thedotmack/claude-mem) and [agentmemory](https://github.com/rohitg00/agentmemory) record sessions by themselves and let agents search them, through a service that runs on your computer. [Beads](https://github.com/gastownhall/beads) is an issue tracker for agents, with a database. They are good at recall and at large amounts of work.

This is only Markdown and one script. Nothing runs in the background, there is no database, and a person can read all of it. It records less, on purpose: requests, decisions and reasons, not every step. You can use both.

</details>

<details>
<summary><b>Do I need Obsidian? Do my agents?</b></summary>

No, neither of you. The memory is a folder of Markdown files with ordinary links. Obsidian is a good way for a person to look at it, and [this is what it adds](#obsidian-is-optional).

</details>

<details>
<summary><b>So it's just Markdown files?</b></summary>

Yes, on purpose. Anything can read them, they show up in a diff, and they still open in ten years. The parts that are more than files are the rules that make every agent write them the same way, and the `kb` tool that checks the result and answers from it.

</details>

<details>
<summary><b>Is it an orchestrator or an agent harness?</b></summary>

No. It does not start, control or connect agents. It is what they read before they work and write after it, whichever tool runs them.

</details>

<details>
<summary><b>Didn't a study find that files like AGENTS.md don't help?</b></summary>

[One did](https://iclr.cc/virtual/2026/10021142): they did not raise the share of tasks solved, and they cost over 20% more. Its advice is to write down only what is needed.

That is a fair warning, and nobody has measured this template that way. What it promises is not a smarter agent. It is that you can find out later what was decided, by whom and why. `AGENTS.md` here is about 2,900 words, so remove the rules your project does not need.

</details>

<details>
<summary><b>Won't it go out of date?</b></summary>

Some pages will, so the tool looks for them. When a page names a file, and that file changed more than a day after the page was last checked, `kb where` and `kb check` list the page. They can't tell whether the page is wrong, and they can't see files that no page names.

</details>

<details>
<summary><b>I already have a CLAUDE.md. Why would I need this?</b></summary>

One file holds rules well. It does not hold what you decided in October, why, what changed since, or what is still open. This adds those, with a place for each and a command that checks them. Your own rules are merged in, not replaced.

</details>

<details>
<summary><b>Can several agents work on the same project at the same time?</b></summary>

Yes, with some care. They share what is written down, but they do not see each other work live. Give each one its own part, and its own Git branch or worktree when they change the same area. The rules tell them to keep changes they did not make.

</details>

<details>
<summary><b>Is it too much for a small project?</b></summary>

For a weekend script, yes. For anything you will come back to, start with the required folders only. Pages stay empty until there is something to write, and a one-line fix needs a short log, not a full process.

</details>

<details>
<summary><b>Does it use more tokens?</b></summary>

Yes. The agent reads the rules and a few pages at the start of a session, and writes a log after each change. `kb where` keeps the reading short: in one real project with 698 session logs it printed about 300 words, while the changelog and issues list behind it held about 58,000. Whether you save more than you spend depends on how often you explain things again.

</details>

<details>
<summary><b>Is it only for software?</b></summary>

No. Setup recommends folders for school papers, client work, a product you sell, a service business, research and more. A required folder that a project does not use says so in its README.

</details>

<details>
<summary><b>Can I change the time zone and other defaults?</b></summary>

Yes. The defaults are Philippine time, no Microsoft Edge for testing, a private repository and all rights reserved. Setup shows them in one list, and you can change any of them.

</details>

<details>
<summary><b>Does it work without Node.js?</b></summary>

Yes, by hand. You lose the checks, counts and reminders. `SETUP.md` has a section for it.

</details>

<details>
<summary><b>Does it send my data anywhere?</b></summary>

No. The `kb` tool works on your files only and makes no network requests. What your AI agent sends is up to that agent.

</details>

**Ready to try it?** [Copy the prompt](#quick-start) and paste it into your agent.

## Change the template

Found a problem, or have an idea? [Open an issue](https://github.com/zekuuu/where-were-we/issues) or a pull request. When an agent helps you, tell it first: "This is the template. Do not set it up."

- **Keep it general.** No names or rules of any one project.
- **Edit `AGENTS.md`, then copy it:** `node Knowledge-Base/07-AI-Agents/tools/kb.mjs sync-agents` writes `CLAUDE.md`.
- **Leave the markers.** Setup fills in `{{PROJECT_NAME}}`, `{{OWNER}}` and `{{NOW}}`.
- **Link to optional folders from tables only**, through `optional-folders/`. Setup corrects those links, and removes the rows of folders that were not added.
- **Defaults** are in `Knowledge-Base/07-AI-Agents/kb.config.json` and `Owner-Preferences.md`.
- **Pictures** in this README are in `template-assets/`. The comparison, the `kb check` picture and the preview picture come from its `source.html`. The brain is drawn from the links of the invented to-do app, and so is the Obsidian screenshot. The logo is in `template-assets/logo/`, and the showcase videos are in `template-assets/videos/`. Setup deletes that folder from projects.
- **For a release,** change `VERSION` in `kb.mjs`, add its entry to `CHANGELOG.md`, and tag the commit `vX.Y.Z`. In a copy of your own, change `TEMPLATE_URL` in `kb.mjs` too.

## License

You can reuse the template under [MIT No Attribution](LICENSE) for public or private projects. Giving credit is optional. Setup deletes this license, and your project gets its own.

The license excludes everything in [template-assets/](template-assets/NOTICE.md), including the artwork, logo, screenshots, animations, videos and image source. Please ask Zean Kurt Balboa for permission before reusing his publication materials.

Zean Kurt Balboa wrote the prompts and produced the videos and audio with Claude. See the [production and logo credits](template-assets/NOTICE.md#video-and-audio-credits). The third-party brands shown here do not sponsor or endorse this project.

<div align="center">
<br>
<sub>Made by <a href="https://www.zeankurt.dev">Zean Kurt Balboa</a></sub>
</div>
