# Changelog

All notable changes to Where Were We, the knowledge base template. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org).

Under "To update", each version says what an existing project has to do. The steps are in the `07-AI-Agents` README of every project.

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

[0.1.0]: https://github.com/zekuuu/where-were-we/releases/tag/v0.1.0
