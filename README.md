# QuickNotes

QuickNotes is a Microsoft Edge browser extension that gives you 10 quick-access text note slots. Fill them in once from the settings page, then flip through them from the toolbar popup whenever you need to paste something you use often.

Current version: **0.3.0**

## Features

- 10 note slots, each a plain text box filled in from the extension's settings page.
- A toolbar popup that shows one note at a time, with Next/Previous buttons to rotate through the notes (wrapping around at both ends). Empty slots are skipped automatically.
- Remembers which note was active and reopens the popup showing that note.
- Notes and the active slot persist across browser restarts (`chrome.storage.local`).
- A Settings button (gear icon) in the popup for quick access to note editing.

## Project Structure

```
src/
  manifest.json       Manifest V3 extension definition
  storage.js           Shared chrome.storage.local helper (schema, defaults, validation)
  popup/               Toolbar popup: view + navigate notes
  options/             Settings page: edit the 10 notes
  icons/               Extension icons (16/48/128 px)
```

## Loading the Extension in Edge

1. Open `edge://extensions`.
2. Enable **Developer mode** (toggle in the lower-left corner).
3. Click **Load unpacked**.
4. Select the `src` folder (not the repository root).

The QuickNotes icon should appear in the toolbar. Click the gear icon in the popup, or right-click the extension icon and choose **Options**, to fill in your notes.

## Development

This project follows a lightweight DevCycle planning process:

- `AGENTS.md` — start here for project and agent context.
- `doc/planning/DevelopmentProcess.md` — describes how DevCycle documents are used.
- `doc/planning/DevCycle003.md` — the active DevCycle document tracking current work.
- `doc/planning/completed/` — finished DevCycle documents.
