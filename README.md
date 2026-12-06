# tools

Small hosted files for use inside Claude chats. Each tool lives in its own folder and is loaded by a pinned version through jsDelivr.

This repository is public and holds code only.

| Tool | What it does |
| --- | --- |
| [`panel/`](panel/) | Draws a compact scene panel for a text game from a small data object |

## Versions

Releases are tagged for the whole repository (`v1.0.0`, `v1.1.0`, and so on). A page loads a file at one tag:

```
https://cdn.jsdelivr.net/gh/tyggja/tools@1.0.0/panel/panel.js
```

A tag is never moved once it is published. A change to any tool gets a new tag, so pages that load an older one keep working.
