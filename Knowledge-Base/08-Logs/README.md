# Logs

History, not current truth. For what is true now, read the Facts sheet, the decisions and the folder documents.

| File | Use | May it be edited? |
|---|---|---|
| [`Agent-Sessions/`](Agent-Sessions/README.md) | One file for every request that changed something | New files only |
| [`Changelog.md`](Changelog.md) | One row for every change to a file, newest first | Add rows |
| [`Issues-and-TODOs.md`](Issues-and-TODOs.md) | What is open | Yes, by its rules |
| [`Issues-Done-Archive.md`](Issues-Done-Archive.md) | Resolved items, moved here unchanged | Add only |
| [`Team-Tasks-and-Questions.md`](Team-Tasks-and-Questions.md) | Things people have to answer or do | Yes |
| `Run-YYYY-MM-DD-topic/` | Notes from long runs, syncs and audits | During the run |

**Two long streams of work** on separate branches, such as a frontend and a backend, keep separate files so that they never conflict: `Backend-Changelog.md` and `Backend-Issues-and-TODOs.md`, with `-backend-` in the session file names. Record the split in an ADR. An item that touches both goes in the main file and names its counterpart.
