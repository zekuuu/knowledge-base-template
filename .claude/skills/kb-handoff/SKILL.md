---
name: kb-handoff
description: Write a prompt that another agent or a later session can run without this conversation. Use when asked for a prompt, a handoff or a plan to run elsewhere, or when work is too big for one session.
---

# Write a handoff prompt

Start from `07-AI-Agents/Templates/Prompt.md`. The reader has the repository and nothing else.

- Run `kb where` first, and check what it says against the live files. Read those files, and quote exact paths, names and numbers from them. State the branch and commit you read.
- Put in every answer the owner already gave. List what is still open, and tell the agent to ask it first.
- Say what must not change, and whether committing, pushing and merging are allowed. When the owner has not said, they are not.
- Split large work into numbered parts that can run one at a time, each with its own check. Put foundations first, and name what each part needs from the one before.
- Ask for proof: exact commands and results, screens looked at, and what was not checked.
- Do not repeat the rules in `AGENTS.md`. Point to them.
- Give the prompt as one block that can be copied. If it is saved as a file, log where.
