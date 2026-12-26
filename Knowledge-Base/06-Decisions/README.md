# Decisions

One file for each decision (ADR). A decision changes what the project does or how it is made. A small implementation choice is not one.

| Page | Use |
|---|---|
| [ADR index](ADR-Index.md) | All decisions. Rebuilt with `kb adrs` |
| [Decisions summary](Decisions-Summary.md) | The same decisions in plain language |
| [ADR template](ADR-Template.md) | Used by `kb adr Short title` |

## Rules

- Record the decision **before** building it.
- Numbers go up by one and are never reused.
- Quote the owner's words that made the decision, with the real time.
- Never edit the decision text of an accepted ADR. Add a dated note at its top: `> **Note (day, date, time):** ...`
- A new decision that replaces an old one says `Supersedes ADR-NNN`. The old one's status becomes `Superseded by ADR-NNN`, or `Partly superseded by ADR-NNN` with a note on which part.
- List every page the decision makes out of date, and update them in the same change. If a page belongs to someone else, log a `DOC` item.
