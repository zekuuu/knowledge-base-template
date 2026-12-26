# Test strategy

**Last checked:** {{NOW}} (not filled in yet)

What must be proved, and with which tool.

## Layers

| Layer | Tool | Covers | Command |
|---|---|---|---|
| | | | |

## Test data

> To fill: which database or files the tests may empty. They never touch development or live data.

## Rules

- A fixed defect gets a test that fails without the fix.
- Tests do not depend on today's date, the network or the order they run in.
- Record a run in the [Facts sheet](../00-Project-Core/Facts-Sheet.md) with its real time and commit.
- A test that fails only sometimes is a defect. Log it.
