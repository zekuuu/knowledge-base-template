# Changelog

All notable changes to Where Were We, the knowledge base template. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org).

Under "To update", each version says what an existing project has to do. The steps are in the `07-AI-Agents` README of every project.

## [Unreleased]

## [1.0.2] - 2026-12-31

### Changed

- Clarified that credit is optional for template reuse and excluded the publication materials in `template-assets/` from MIT-0.
- Added video, audio and logo credits to the publication notice.

### Added

- A logo: a W made of linked stars. The white star is where you left off. The files are in `template-assets/logo/`.
- The showcase videos, in `template-assets/videos/`. Setup does not copy them into a project.

### To update

Existing projects need no changes. Setup removes the template's publication materials and license.

## [1.0.1] - 2026-12-30

Only the README and its pictures changed.

### Changed

- The quick start is at the top of the README, right under the title. The prompt is shorter and fits on one line.
- The animated picture shows Grok Build, the new name of Cursor.

### To update

Nothing to do. An existing project works the same as with 1.0.0.

## [1.0.0] - 2026-12-30

The first stable release. The folders, the commands and the format of the logs stay as they are until 2.0.0.

### Fixed

- `kb link` and `kb check` read a session log correctly when the request in it quotes a line such as `Links:` or `Reason:`. Before, the log stayed without links and nothing said so.
- `kb adr` refuses a title without letters or digits.
- `SETUP.md` names the right files that may still mention the template after setup.
- The `kb-decision` skill searches with `kb find`, like the rest of the rules.

### Changed

- The README uses the new names of two agents: Cursor is now Grok Build, and Windsurf is now Devin Desktop. It also says that Grok Build finds the skills by itself.

### To update

Replace `tools/kb.mjs`, and bring in the change to the `kb-decision` skill. Nothing has to be renamed.

## [0.3.0] - 2026-12-30

### Added

- `kb find <words>` searches the pages and shows what each result is linked with.
- `kb links <page>` shows what a page links to and what links to it, so an agent can follow the links instead of opening whole folders.
- Session logs have a `Links` line. `kb link` fills it in with the decisions and pages the log is about, and `kb link old` adds it to older logs.
- `kb check` lists pages that are not linked with any other page.
- A section on what Obsidian adds when it is installed. It stays optional.
- More colors in Obsidian's graph view, one for each required folder.

### Changed

- `kb refresh` also links new session logs.
- The rules tell agents to search and follow links first, and to link every new page.
- The README shows the knowledge base as linked memory, with the logos of the tools it works with.

### To update

Replace `tools/kb.mjs`, add the `Links:` line to `Templates/Session-Log.md`, and bring in the changes to `AGENTS.md`, `Start-Here.md`, the `07-AI-Agents` and `tools` READMEs, and `.obsidian/graph.json`. To link logs you already have, run `kb link old` once. It adds one line to each.

## [0.2.0] - 2026-12-28

### Added

- `kb where` answers "Where were we?" on one screen: the last requests, latest decisions, open items and old pages.
- `kb why <path>` shows the decisions and requests behind a file or folder.
- `kb check` lists pages that are older than the work: a file they name changed more than a day after "Last checked". A `**Covers:**` line makes a page watch whole folders.
- Claude Code sees the screen of `kb where` when a session starts. Rules in `AGENTS.md` tell every agent when to run `kb where` and `kb why`, and four skills use them.

### Changed

- The README says what built-in agent memory and other memory tools do, and how this differs.
- New pictures and chart colors in the README.

### To update

Replace `tools/kb.mjs`, and bring in the changes to `AGENTS.md`, `Start-Here.md`, the `tools` README, the skills and `.claude/settings.json`. Nothing has to be renamed. `kb check` can list old pages the first time. They are notes, not failures.

## [0.1.0] - 2026-12-27

First numbered version. The template was first published on December 26, 2026, without a number.

### Added

- The knowledge base: 10 required folders, and 16 optional ones that setup adds on request.
- `AGENTS.md` and `CLAUDE.md`, the rules for every agent.
- `SETUP.md`, which sets up a new or an existing project and then deletes itself. One prompt from the README starts it, with nothing to download first.
- Six skills for Claude Code, a reminder to log every change, and closed secret files.
- The `kb` tool: real timestamps, session logs, decisions, counts and `kb check`.
- `kb version`, which shows the template version a project came from.
- Steps for bringing a newer template version into an existing project.
- This changelog, and a new README with pictures and flowcharts. Setup removes both, and the `template-assets/` folder, from a project.

### To update

A project made before December 27, 2026 has no `kb version`. Treat it as older than 0.1.0, and follow "Updating from the template" in this version's `Knowledge-Base/07-AI-Agents/README.md`.

[1.0.2]: https://github.com/zekuuu/where-were-we/releases/tag/v1.0.2
[1.0.1]: https://github.com/zekuuu/where-were-we/releases/tag/v1.0.1
[1.0.0]: https://github.com/zekuuu/where-were-we/releases/tag/v1.0.0
[0.3.0]: https://github.com/zekuuu/where-were-we/releases/tag/v0.3.0
[0.2.0]: https://github.com/zekuuu/where-were-we/releases/tag/v0.2.0
[0.1.0]: https://github.com/zekuuu/where-were-we/releases/tag/v0.1.0
