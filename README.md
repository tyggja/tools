# tools

Small hosted files for use inside Claude chats. Each tool lives in its own folder and is loaded by a pinned version through jsDelivr.

This repository is public and holds code only.

| Tool | What it does |
| --- | --- |
| [`panel/`](panel/) | Draws a compact scene panel for a text game from a small data object |

## Versions

A page loads a file at one exact commit, so a later change here never alters a page that is already in use:

```
https://cdn.jsdelivr.net/gh/tyggja/tools@<commit>/<tool>/<file>
```

| Tool | Version | Commit |
| --- | --- | --- |
| `panel/panel.js` | 1.0.0 | `b574666e855cb71d66f83c6bf008e34e9e3a34ee` |

To release a change, commit it, then point new pages at the new commit. Pages that load an older commit keep working.
