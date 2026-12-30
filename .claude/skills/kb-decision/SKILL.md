---
name: kb-decision
description: Record, change or reverse a project decision, or remove a feature. Use when a request changes scope, behavior, design, tools, prices or process, or says to drop, replace or bring back something.
---

# Record a decision

## Before writing

1. Run `kb find` with the topic, and read the decisions it lists. If a decision already covers it, say which one and what would change, and ask before reversing it. If the request clearly reverses it, confirm that the reversal is meant.
2. Ask what is still open, with options and a recommendation.

## Write it

1. `kb adr Short title`. Use the owner's own words under "Request", with the time.
2. State the decision so plainly that nobody can read it two ways. Include what stays the same.
3. List every page, file, test and outside document that it makes out of date.
4. Add the entry to `Decisions-Summary.md`, then run `kb adrs` and `kb facts`.
5. **An older decision is affected:** leave its text alone. Add a dated note at its top and change its status. Name only the part that is replaced.
6. Search `Issues-and-TODOs.md` for items that are now pointless and resolve them with this reason, so nobody builds something about to be removed.
7. Update the pages. For a document that belongs to someone else, log a `DOC` item with the place and suggested wording.
8. Build only after the record exists.

## Removing a feature

1. Write down the last commit that has it, so that the removal can be undone. Run `kb why` on its main files, to find what else they were kept for.
2. List everything that belongs to it: screens, routes, code, tests, sample data, settings, permissions, diagrams, screenshots, help text and links from other places. Ask what should happen to existing data.
3. Remove it completely. An old address shows the ordinary "not found" page, not an empty one.
4. Do not edit released migrations; add a new one. Keep old records and history readable.
5. Keep retired numbers and IDs retired.
6. Add its name to `retired` in `kb.config.json` so that `kb check` finds pages that still describe it as current.
7. Run the full checks, because removals break things far from the feature.
