# {{PROJECT_NAME}} Knowledge Base

**Last checked:** {{NOW}}

The working memory of {{PROJECT_NAME}}: what it is, what it must do, how it is built, what was decided and everything that has been done. Open this folder as a vault in Obsidian, or read it on GitHub. Links are ordinary relative Markdown links, so they work in both.

**AI agents: read [`AGENTS.md`](../AGENTS.md) first, not this file.**

## Start here

1. [Start Here](00-Project-Core/Start-Here.md): which page to read for what, and what to update when something changes
2. [Overview](00-Project-Core/Overview.md): what this is and who it is for
3. [Facts sheet](00-Project-Core/Facts-Sheet.md): every number other documents must match
4. [ADR index](06-Decisions/ADR-Index.md): what was decided and why
5. [Issues and TODOs](08-Logs/Issues-and-TODOs.md): what is open

## Folders

**Required.** Every project has these, and the rules depend on them. Never remove or rename them.

| Folder | Holds |
|---|---|
| [`00-Project-Core`](00-Project-Core/README.md) | Overview, problem, objectives, scope, people, facts, glossary |
| [`01-Requirements`](01-Requirements/README.md) | What it must do, quality rules, roles and permissions |
| [`02-Architecture`](02-Architecture/README.md) | Tech stack, structure, data, diagrams |
| [`03-Design`](03-Design/README.md) | Design system, screens, reference images |
| [`04-Development`](04-Development/README.md) | Phases, build loop, conventions, setup, commands |
| [`05-Testing`](05-Testing/README.md) | Test strategy and test cases |
| [`06-Decisions`](06-Decisions/README.md) | One record for each decision (ADR), an index and a plain summary |
| [`07-AI-Agents`](07-AI-Agents/README.md) | Owner preferences, skills list, templates, the `kb` tool |
| [`08-Logs`](08-Logs/README.md) | Session logs, changelog, issues. History, not current truth |
| [`09-References`](09-References/README.md) | Approved source documents and outside references |

**Optional.** The ones this project uses.

| Folder | Holds |
|---|---|
| [`Project-Documents`](../optional-folders/Project-Documents/README.md) | Formal documents made for other people, and what changed in them |
| [`Brand`](../optional-folders/Brand/README.md) | Name, logo, colors, type, voice |
| [`Products-and-Pricing`](../optional-folders/Products-and-Pricing/README.md) | What is sold, prices, costs |
| [`Clients`](../optional-folders/Clients/README.md) | One folder for each client, made from a template |
| [`Operations`](../optional-folders/Operations/README.md) | How work gets from order to delivery and support |
| [`Marketing`](../optional-folders/Marketing/README.md) | Plans, channels, claims and their proof |
| [`Legal-and-Compliance`](../optional-folders/Legal-and-Compliance/README.md) | Registration, privacy, terms, policies |
| [`Finance`](../optional-folders/Finance/README.md) | Sales, expenses, margins |
| [`Planning`](../optional-folders/Planning/README.md) | Roadmap, dates, risks |
| [`Research`](../optional-folders/Research/README.md) | Findings, users, similar products |
| [`Meetings`](../optional-folders/Meetings/README.md) | One note for each meeting |
| [`Content`](../optional-folders/Content/README.md) | Texts, search titles and previews |
| [`Security-and-Privacy`](../optional-folders/Security-and-Privacy/README.md) | Personal data, secrets, threats, incidents |
| [`Deployment`](../optional-folders/Deployment/README.md) | Environments, releases, backups, monitoring |
| [`User-Guides-and-Support`](../optional-folders/User-Guides-and-Support/README.md) | User guide, common questions, handover |
| [`Data-and-Analytics`](../optional-folders/Data-and-Analytics/README.md) | Measures and data sources |

Folders keep their number, even when another one is removed. To add one later, ask the owner, copy it from `optional-folders/` in the template (`kb version` prints its address), give it the next free number, put real values where it says `{{...}}`, add its row here, add rows to [Start Here](00-Project-Core/Start-Here.md) for what keeps it true, and log it.

## How the parts fit

The approved source documents say **what** the project must do. The decisions say **why** and **how**. The other folders describe the project **as it is now**. The logs say **what happened and when**. If two pages disagree, use the order in [`AGENTS.md`](../AGENTS.md#source-of-truth).
