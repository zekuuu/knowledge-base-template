# Start Here

**Last checked:** {{NOW}}

## Which page to read

| You want to know | Read |
|---|---|
| What this is and who it is for | [Overview](Overview.md) |
| What is in and out | [Scope](Scope.md) |
| A number, count or date | [Facts sheet](Facts-Sheet.md) |
| A price | [Price list](../../optional-folders/Products-and-Pricing/README.md) |
| Who does what, and who decides | [Team and roles](Team-and-Roles.md) |
| Why something is the way it is | [ADR index](../06-Decisions/ADR-Index.md), then the ADR |
| What it must do | [Functional requirements](../01-Requirements/Functional-Requirements.md) |
| How it is built | [System architecture](../02-Architecture/System-Architecture.md) and [Tech stack](../02-Architecture/Tech-Stack.md) |
| How it should look | [Design system](../03-Design/Design-System.md) |
| What to build next | [Development phases](../04-Development/Development-Phases.md) |
| How we know it works | [Test strategy](../05-Testing/Test-Strategy.md) |
| How to run it | [Environment setup](../04-Development/Environment-Setup.md) and [Commands](../04-Development/Commands.md) |
| Where we left off | Run `kb where` |
| Why a file is the way it is | Run `kb why <path>` |
| Everything about a subject | Run `kb find <words>`, then `kb links <page>` |
| What is open | [Issues and TODOs](../08-Logs/Issues-and-TODOs.md) |
| What changed lately | [Changelog](../08-Logs/Changelog.md) |
| How the owner likes things done | [Owner preferences](../07-AI-Agents/Owner-Preferences.md) |

## Keeping the documents true

Update these in the **same change**, not later.

| When this happens | Update |
|---|---|
| Anything changes, however small | A [session log](../08-Logs/Agent-Sessions/README.md) and a [Changelog](../08-Logs/Changelog.md) row |
| A decision is made | New ADR, [Decisions summary](../06-Decisions/Decisions-Summary.md), then `kb adrs`. Fix or flag every page it makes out of date |
| A decision is reversed or a feature is removed | The above, a dated note on the old ADR, every page that still describes it as current, and a `retired` entry in `kb.config.json` |
| The scope changes | [Scope](Scope.md) and an ADR |
| A number changes | [Facts sheet](Facts-Sheet.md), then every page that quotes it |
| The owner states a lasting preference | [Owner preferences](../07-AI-Agents/Owner-Preferences.md) |
| A screen or route is added, changed or removed | [Screen inventory](../03-Design/Screen-Inventory.md), requirements |
| An endpoint changes | [API contract](../04-Development/API-Contract.md) |
| The data structure changes | [Data dictionary](../02-Architecture/Data-Dictionary.md) and its diagrams |
| A dependency or version changes | [Tech stack](../02-Architecture/Tech-Stack.md) |
| The owner gives a brief, specification or detailed notes | The pages it covers, with the `kb-fill-pages` skill |
| A requirement is added, changed or proved | [Functional requirements](../01-Requirements/Functional-Requirements.md), [Test cases](../05-Testing/Test-Cases.md) |
| The full tests are run | "Test runs" in the [Facts sheet](Facts-Sheet.md#test-runs) |
| A setting or environment variable is added | [Environment setup](../04-Development/Environment-Setup.md), name only |
| A new term is used, or two words mean one thing | [Glossary](Glossary.md) |
| A person joins, leaves or changes role | [Team and roles](Team-and-Roles.md) |
| A source is used, or an approved document changes | [External references](../09-References/External-References.md) or [Canonical documents](../09-References/Canonical-Documents.md) |
| A command or script is added | [Commands](../04-Development/Commands.md), with ⚠ if it deletes or overwrites |
| A screen looks different | Its screenshot, only for the screens that changed |
| Something starts, is finished or goes live | "Current state" in the [Overview](Overview.md#current-state), and [Development phases](../04-Development/Development-Phases.md) |
| A release goes live | [Release](../../optional-folders/Deployment/Release.md) |
| A date or priority moves | [Roadmap](../../optional-folders/Planning/Roadmap.md) and [Milestones](../../optional-folders/Planning/Milestones.md) |
| A meeting takes place | A [meeting note](../../optional-folders/Meetings/README.md), then its decisions and tasks |
| Personal data, access or a secret changes | [Data and privacy](../../optional-folders/Security-and-Privacy/Data-and-Privacy.md) and [Security](../../optional-folders/Security-and-Privacy/Security.md) |
| A text people read changes | [Copy](../../optional-folders/Content/Copy.md) |
| A task works differently for users | [User guide](../../optional-folders/User-Guides-and-Support/User-Guide.md) |
| A price or package changes | [Price list](../../optional-folders/Products-and-Pricing/README.md), ADR, then every page that quotes it |
| A client is added, paused or ended | [Client index](../../optional-folders/Clients/Client-Index.md), the client's log, Changelog |
| A skill is added or changed | [Skills setup](../07-AI-Agents/Skills-Setup.md) |
| `AGENTS.md` changes | `kb sync-agents`, which copies it to `CLAUDE.md` |
| A page is added | A link to it from a page about the same subject |
| `kb check` says a page is older than the work | That page, then its "Last checked" date |
| Any of these | `kb check`, and fix what it reports |
