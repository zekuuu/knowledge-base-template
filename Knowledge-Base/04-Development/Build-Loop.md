# Build loop

The manual to keep open while building. [Development phases](Development-Phases.md) says what to build; this page says how. The checklist lets a new agent continue exactly where the last one stopped.

**Order:** build everything in the round first, then check everything. Checking each item right after building it costs far more, and full flows can only be tested once every part exists. The known cost is that an early mistake can be copied, so build the few items that set the patterns first and get those right.

## Phase 0: read (once per session)

Do "Before you start any task" in [`AGENTS.md`](../../AGENTS.md#before-you-start-any-task) for the whole round at once: its requirements, design and architecture pages, every skill that applies, and the baseline checks with their commit.

## Phase 1: build every item, in order

1. **Read** the exact requirement for this item.
2. **State the rule as a test first** where it can be tested: who may do it, the success, each refusal, and what gets recorded. A rule you cannot test is one you do not understand yet.
3. **Build** the smallest thing that meets it.
4. **Tick Build** and write the resume note: what exists, and what comes next if you stopped now.

## Phase 2: check every item, after all are built

1. **Countercheck** against the requirement, line by line, like grading with a rubric. "Looks about right" is not a check.
2. **Audit** permissions, privacy, recorded actions, states, accessibility, design tokens, error messages, data rules, and every skill that applies. Include rules that are newer than the build.
3. **Simulate** the whole flow the item belongs to, from the first step to the last, with normal, missing and awkward data.
4. **Confirm** pass or fail. Fix what failed and repeat these steps for that item. Never tick a box with a known problem.
5. **Tick Audit**, write the resume note and log the session.

A ticked Audit box opens again when a later rule or change affects the item.

## Checklist

| # | Item | Build | Build resume note | Audit | Audit resume note |
|---|---|---|---|---|---|
| 1 | | [ ] | | [ ] | |
