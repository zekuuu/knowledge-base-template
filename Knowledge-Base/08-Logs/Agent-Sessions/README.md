# Agent sessions

One file for **every request that changed something**, not only the important ones: features, fixes, wording, settings, documents and decisions. Create it with `kb log short-topic`. The format is in [`AGENTS.md`](../../../AGENTS.md#session-log-format).

Files here are never edited later. A mistake is corrected by a new log. The one exception is the `Links` line, which `kb link` fills in so that agents and Obsidian's graph view can follow a request to its decisions and pages.

A log for a small change can be short:

```
Date/Day/Time: {{NOW}}
Agent: (tool and model)
Task: Shorten the button label on the export page
Status: Completed
Branch and commit: fix/export-label, not committed
Prompt/Request: "make it just Export"
Files Modified: src/export/ExportButton.tsx, Changelog.md
Links: None found
Changes Made: "Export all records" is now "Export".
Reason: The owner wants short button labels. Added to Owner-Preferences.md.
Testing Performed: Export tests, 12 passed. Looked at the page at phone and desktop size.
Known Issues: None.
Next Steps: None.
```
