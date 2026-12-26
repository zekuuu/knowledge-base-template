# Coding conventions

**Last checked:** {{NOW}} (defaults; confirm them for this project)

- **Structure:** one folder for each module or feature. Truly shared code goes in one shared folder. A module does not reach into another module's folder.
- **Rules live in one place.** A limit, label or calculation used twice is defined once.
- **Settings, not magic numbers:** a value the owner may change has a name and one home.
- **Names:** use the words in the [Glossary](../00-Project-Core/Glossary.md).
- **Formatting:** use the project's formatter and linter. Do not add another one.
- **Comments:** say why, not what. Link the ADR when the reason is a decision.
- **Dependencies:** when one is approved, note its license and why it is needed.
- **Existing migrations and released files are not edited.** Add a new one.

## Project-specific rules

> To fill: language, framework and naming rules, once the stack is decided.
