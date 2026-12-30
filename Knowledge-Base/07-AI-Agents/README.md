# AI Agents

How agents work here. The rules are in [`AGENTS.md`](../../AGENTS.md) and are not repeated here.

| Page | Use |
|---|---|
| [Owner preferences](Owner-Preferences.md) | Standing instructions from the owner |
| [Skills setup](Skills-Setup.md) | The current list of skills |
| [Settings](kb.config.json) | Settings for the `kb` tool |
| [Tool](tools/README.md) | The `kb` commands. Needs Node.js 20 or newer, installs nothing |

## With Obsidian

Obsidian is optional. The links are ordinary Markdown, so agents follow them with `kb find` and `kb links`, or by opening the files. When it is installed on the same computer, it adds:

- **Graph view** (Ctrl+G, or Cmd+G on a Mac): every page as a dot and every link as a line, with a color for each folder. A dot without a line is a page nobody will find.
- **Backlinks**, search and page previews for people.
- **Links that repair themselves** when a page is renamed or moved inside Obsidian.
- **Its own command line**, from version 1.12.7, while the app is open. The owner turns it on under Settings, General. Agents can then use commands such as `obsidian backlinks file=Overview` and `obsidian orphans`. See [Obsidian's help](https://obsidian.md/help/cli).
- **Its own skills for agents**, at [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills). Ask the owner before you install them.

Never make a page depend on an Obsidian plugin. Every page has to read well on GitHub too.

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
