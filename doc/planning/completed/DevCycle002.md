# DevCycle 002: QuickNotes v0.2.0 - 6 Note Slots

**Status:** Verified
**Start Date:** 2026-08-12
**Target Completion:** 2026-08-12
**Focus:** Expand QuickNotes from 4 note slots to 6 and bump the extension version to 0.2.0.

---

## Goal

QuickNotes currently supports 4 note slots. This cycle increases that to 6 slots, giving users more room to store frequently-used text snippets, and ships the change as version 0.2.0. Going forward, the second (minor) version number is tied to the DevCycle number, so this is the first cycle where that convention applies (DevCycle002 -> 0.2.0).

## Desired Outcome

- The options page presents 6 labeled textareas (Note 1-6) instead of 4, and saves/loads all 6 via `chrome.storage.local`.
- The popup's Next/Previous navigation rotates through all 6 slots, wrapping at both ends, with the position indicator reading "Note X of 6".
- Storage schema and load/clamp logic (`quickNotesLoadState()`) are updated for a 6-element `notes` array, including sane handling of any existing 4-note storage from v0.1.x installs.
- `manifest.json` version is updated to `0.2.0`.
- The Phase 4 manual verification checklist deferred from DevCycle001 is run against the updated 6-slot extension.

---

## Tasks

### Phase 1: Expand Note Storage to 6 Slots

**Status:** Work Complete

- [x] Update the storage schema/default state in `storage.js` from a 4-element `notes` array to 6 elements
- [x] Update `quickNotesLoadState()` clamping logic for `activeSlot` to the new range (0-5)
- [x] Decide and implement handling for existing v0.1.x storage with only 4 notes saved (e.g. pad to 6 with empty strings on load)

**Technical Notes:**
`QUICKNOTES_NOTE_COUNT` in `storage.js` is now `6`; `quickNotesDefaultNotes()` builds the default array from that constant instead of a literal. `quickNotesLoadState()` no longer discards a stored `notes` array just because its length doesn't match the current count — it slices to `QUICKNOTES_NOTE_COUNT` (truncating anything longer) and pads with empty strings (extending anything shorter), so a v0.1.x install's 4-note array upgrades in place to 6 slots without data loss. `activeSlot` clamping (`quickNotesClampActiveSlot`) already derived its bound from `QUICKNOTES_NOTE_COUNT`, so it picked up the 0-5 range automatically.

### Phase 2: Update Settings Page for 6 Notes

**Status:** Work Complete

- [x] Add 2 more labeled textareas (Note 5, Note 6) to `options.html`
- [x] Update `options.js` save/load logic to read/write all 6 textarea values
- [x] Confirm layout/styling in `options.css` still reads well with 6 notes

**Technical Notes:**
Added `note4`/`note5` fields (Note 5, Note 6) to `options.html` following the existing `.note-field` markup pattern; updated the hint text from "up to 4" to "up to 6". `options.js`'s `textareas` array now maps `[0, 1, 2, 3, 4, 5]`, so save/load already generalized without further changes. `options.css` has no hardcoded note-count assumptions (no fixed height tied to 4 fields), so no styling changes were needed.

### Phase 3: Update Popup for 6 Notes

**Status:** Work Complete

- [x] Update Next/Previous wraparound math in `popup.js` for a 6-slot array
- [x] Update the "Note X of 4" indicator to "Note X of 6"
- [x] Confirm popup sizing still accommodates the UI with no regressions

**Technical Notes:**
`popup.js` already computed wraparound and the position indicator from `notes.length` rather than a hardcoded `4`, so both now read "Note X of 6" and wrap correctly with zero code changes. Popup dimensions in `popup.css` are fixed and independent of note count (only one note's text is shown at a time), so no sizing changes were needed; still worth a manual once-over per the Phase 4 checklist.

### Phase 4: Version Bump & Verification

**Status:** Verified

- [x] Update `manifest.json` version to `0.2.0`
- [x] Run the full manual verification checklist deferred from DevCycle001 (Phase 4), re-scoped to 6 slots:
  - [x] Edit notes in settings, confirm popup reflects changes
  - [x] Rotate through all 6 notes in both directions, confirm wraparound
  - [x] Close and reopen popup, confirm active note persists
  - [x] Restart browser, confirm notes and active slot persist
  - [x] Fresh install defaults (all 6 empty, slot 0 active)
  - [x] Existing v0.1.x storage (4 notes) upgrades cleanly to 6 slots
  - [x] Whitespace-only note displays as "(empty)" in popup but is preserved as-authored in settings
  - [x] Long/multiline note scrolls correctly inside the popup
  - [x] Rapid Next/Previous clicks don't desync the displayed note or stored active slot
  - [x] Manually corrupt `activeSlot` in storage and confirm the popup clamps to a valid slot instead of erroring
  - [x] Manifest permissions remain minimal (storage only, no unnecessary host permissions)
  - [x] Icon appearance/sizing check in the Edge toolbar and extensions page

**Technical Notes:**
`manifest.json` `version` is now `0.2.0`, and its `description` updated from "up to 4" to "up to 6" frequently-used notes. The manual verification checklist was run by the user and confirmed passing; cycle marked `Verified` on explicit user approval per `doc/planning/DevelopmentProcess.md`.

---

## Notes and Risks

- **Versioning convention:** starting with this cycle, the minor version number matches the DevCycle number (DevCycle002 -> 0.2.x, DevCycle003 -> 0.3.x, etc.).
- Risk: users upgrading from v0.1.x will have only 4 notes saved in storage; load logic must not error or drop data when reading a shorter array, and should pad it to 6 slots.
- Manual verification for this cycle also covers the Phase 4 items deferred from DevCycle001, not just the new 6-slot behavior.

---

## Completion Summary

**Completion Date:** 2026-08-12
**Phases Completed:** All (1-4), including the manual verification checklist deferred from DevCycle001
**Work Deferred:** None

**Accomplishments:**
- Expanded QuickNotes from 4 to 6 note slots across storage, options page, and popup.
- Added upgrade handling in `quickNotesLoadState()` so existing v0.1.x 4-note storage pads cleanly to 6 slots without data loss.
- Bumped extension version to `0.2.0`, establishing the convention that the minor version tracks the DevCycle number.
- Ran and passed the full Phase 4 manual verification checklist (including items deferred from DevCycle001).

**Metrics:**
- Files modified: storage.js, options/{options.html,options.js}, manifest.json, README.md

**Lessons / Notes:**
Because `popup.js` and `popup.css` already derived slot count from `notes.length` rather than a hardcoded `4`, the popup needed no code changes for the 6-slot expansion — a good sign that keeping slot count out of view logic pays off. Future note-count changes (e.g. a further increase) should stay easy as long as this convention holds.
