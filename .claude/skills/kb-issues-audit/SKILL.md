---
name: kb-issues-audit
description: Check whether open items in Issues-and-TODOs are really still open, and close finished ones with evidence. Use when the list looks old, before planning new work, or when asked what is left.
---

# Audit the open items

1. Fetch and check every branch. A fix that is only on another branch is not done; note the branch.
2. For each open item, look for proof: the file and line, a passing test, a changelog row, a decision that made it pointless.
3. **Clear proof:** resolve it with the real time, the evidence and the session link, then move it unchanged to the archive.
4. **Partly done:** keep it open and add an update that says what is left.
5. **No proof:** leave it open. "Probably done" is not proof.
6. **Looks wrongly closed:** do not reopen it. Log a new item that links to it, and tell the owner.
7. **Duplicates:** keep the clearer one and resolve the other with a link to it.
8. **`DECIDE` items:** ask the owner in one round, with options and a recommendation. Do not settle any of them yourself.
9. Do not fix or reword anything along the way, unless you were asked to.
10. Run `kb issues`, then report what was closed, what stayed open and what needs the owner first.
