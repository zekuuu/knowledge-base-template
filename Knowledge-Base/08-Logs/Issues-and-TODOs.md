# Issues and TODOs

Open: FIX 0 · AUDIT 0 · DOC 0 · DECIDE 0 · LATER 0 | Notes: NOTE 0 · VERIFY 0 | Done: 0 (updated {{NOW}})

## Legend

| Tag | Meaning | Checkbox |
|---|---|---|
| `FIX` | A real defect or missing behavior | `- [ ]` |
| `AUDIT` | Something finished that must be checked again | `- [ ]` |
| `DOC` | A page or outside document that is out of date | `- [ ]` |
| `DECIDE` | A decision nobody has made. Name who must answer | `- [ ]` |
| `LATER` | A task put off on purpose. A whole feature put off goes under "Later" in [Scope](../00-Project-Core/Scope.md#later) | `- [ ]` |
| `NOTE` | Context only | none |
| `VERIFY` | Seen or claimed, but still to be confirmed. The opposite of the label `VERIFIED` | none |

## Rules

- **Add:** `- [ ] **[TAG]** **Short title** (logged <real timestamp>). What, where, why it matters and what would settle it. [session](Agent-Sessions/file.md)`. `NOTE` and `VERIFY` have no checkbox.
- **Update:** add `Update <real timestamp>: ...` with its session link to the end of the entry. Do not rewrite what it said.
- **Resolve:** only with clear evidence. Change it to `- [x] **[DONE]**`, add `Resolved <real timestamp>`, the evidence and the session link, then move the entry to [Issues-Done-Archive.md](Issues-Done-Archive.md) on top of the list. Never delete it.
- **Partly done** stays open, with an update that says what is left.
- A `DONE` entry is not reopened. If it looks wrong, log a new one that links to it.
- Search for the same item before adding a new one. If a decision makes an item pointless, resolve it with that reason.
- After any change here, run `kb issues` to recount. Never edit the counts by hand.

## Open
