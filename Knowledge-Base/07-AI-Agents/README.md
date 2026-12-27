# AI Agents

How agents work here. The rules are in [`AGENTS.md`](../../AGENTS.md) and are not repeated here.

| Page | Use |
|---|---|
| [Owner preferences](Owner-Preferences.md) | Standing instructions from the owner |
| [Skills setup](Skills-Setup.md) | The current list of skills |
| [Settings](kb.config.json) | Settings for the `kb` tool |
| [Tool](tools/kb.mjs) | The `kb` commands. Needs Node.js 20 or newer, installs nothing |

## Updating from the template

This project does not change when the template does. Update it only when the owner asks. `kb version` prints the version this project came from and where the template is.

1. Read the template's `CHANGELOG.md`, from the version after this one up to the newest. If nothing useful changed, say so and stop.
2. Download that version to a temporary folder outside the project. Tell the owner in a few lines what would change, and ask before you change anything.
3. **Tool:** replace `tools/kb.mjs`. If this project changed it, merge instead. Keep `kb.config.json`, and add only settings that are new.
4. **Rules, skills, templates and `.claude/settings.json`:** bring in what changed between the two versions, and keep everything this project added. The template writes `Knowledge-Base/`; use the name of this vault instead. Ask about real conflicts.
5. **Leave alone:** project pages, logs, decisions, preferences, the root `README.md` and `LICENSE`. Do not copy `SETUP.md`, `optional-folders/`, `template-assets/`, `CHANGELOG.md` or the "Setup check" line, and do not run setup.
6. Do what the changelog lists under "To update". Then run `kb sync-agents`, `kb refresh` and `kb check`, log the update with both version numbers, and delete the temporary folder.

## Templates

| Template | Use |
|---|---|
| [Session log](Templates/Session-Log.md) | Used by `kb log` |
| [Prompt](Templates/Prompt.md) | Handing a task to another agent or a later session |
| [Run notes](Templates/Run-Notes.md) | A long or unattended run |
| [Sync notes](Templates/Sync-Notes.md) | A documentation sync or audit |
| [Skill](Templates/Skill.md) | A new skill |
| [Project README](Templates/Project-README.md) | The root `README.md` of a new project |
