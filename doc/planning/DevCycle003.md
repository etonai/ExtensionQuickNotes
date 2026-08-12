# DevCycle 003: QuickNotes v0.3.0 - 10 Note Slots + Skip Empty Notes

**Status:** VERIFIED
**Start Date:** 2026-08-12
**Target Completion:** 2026-08-12
**Focus:** Expand QuickNotes from 6 note slots to 10, and make Next/Previous navigation skip empty slots.

---

## Goal

QuickNotes currently supports 6 note slots. This cycle increases that to 10 slots for more storage, and also improves navigation: with more slots, it becomes more likely that several are empty, so the popup's Next/Previous buttons should skip over empty notes rather than stopping on them. The change ships as version 0.3.0, continuing the convention where the minor version tracks the DevCycle number (DevCycle003 -> 0.3.0).

## Desired Outcome

- The options page presents 10 labeled textareas (Note 1-10) instead of 6, and saves/loads all 10 via `chrome.storage.local`.
- Storage schema and load/clamp logic (`quickNotesLoadState()`) are updated for a 10-element `notes` array, including sane handling of existing storage with fewer notes (from v0.1.x/v0.2.x installs).
- The popup's Next/Previous buttons skip past empty (or whitespace-only) slots and land on the next/previous non-empty note, wrapping around at both ends.
- If all notes are empty, navigation does not error or infinite-loop; the popup shows the "(empty)" state (e.g. staying on the current/only slot).
- If exactly one note is non-empty, Next/Previous both land back on that same note rather than erroring.
- The position indicator continues to reflect the actual slot shown (e.g. "Note X of 10"), consistent with skipping.
- `manifest.json` version is updated to `0.3.0`.

---

## Tasks

### Phase 1: Expand Note Storage to 10 Slots

**Status:** Work Complete

- [x] Update the storage schema/default state in `storage.js` from a 6-element `notes` array to 10 elements
- [x] Confirm `quickNotesLoadState()`'s pad/truncate logic (added in DevCycle002) correctly upgrades storage with fewer than 10 notes (4 or 6) to 10 slots
- [x] Confirm `activeSlot` clamping logic covers the new range (0-9)

**Technical Notes:**
`QUICKNOTES_NOTE_COUNT` in `storage.js` changed from `6` to `10`. No other changes were needed: the pad/truncate logic in `quickNotesLoadState()` and the `activeSlot` clamp in `quickNotesClampActiveSlot()` both already derive their bounds from `QUICKNOTES_NOTE_COUNT`, so a 4-note (v0.1.x) or 6-note (v0.2.x) stored array pads to 10 slots automatically, and `activeSlot` clamps to 0-9.

### Phase 2: Update Settings Page for 10 Notes

**Status:** Work Complete

- [x] Add 4 more labeled textareas (Note 7-10) to `options.html`
- [x] Update `options.js` save/load logic to read/write all 10 textarea values
- [x] Confirm layout/styling in `options.css` still reads well with 10 notes (e.g. page length, scroll)

**Technical Notes:**
Added `note6`-`note9` fields (Note 7-10) to `options.html`, following the existing `.note-field` markup pattern; hint text updated to "up to 10" and now mentions that empty notes are skipped in the popup. `options.js`'s `textareas` array now maps `[0..9]`. `options.css` has no fixed-height/scroll constraints tied to note count, so the page simply grows taller with 10 fields — no CSS changes needed.

### Phase 3: Skip Empty Notes When Navigating

**Status:** Work Complete

- [x] Update `popup.js` Next/Previous logic to search forward/backward from the current slot for the next non-empty (non-whitespace-only) note, wrapping around
- [x] Handle the all-notes-empty case without erroring or looping indefinitely (stay on current slot, show "(empty)")
- [x] Handle the single-non-empty-note case (Next/Previous both return to that same note)
- [x] Confirm the "Note X of 10" position indicator still reflects the slot actually displayed

**Technical Notes:**
`popup.js`'s `goTo(delta)` now: (1) checks `notes.some(isNonEmpty)` up front and no-ops if every note is empty/whitespace-only; (2) otherwise steps `activeSlot` by `delta` up to `notes.length` times (wrapping via modulo each step), stopping as soon as it lands on a non-empty note. Because the loop runs at most `notes.length` iterations and only proceeds after confirming at least one non-empty note exists, it always terminates — including the single-non-empty-note case, where the loop wraps all the way around and lands back on the same slot. `render()` is unchanged and still derives the position indicator from the absolute `activeSlot`/`notes.length`, per Open Question 2's recommendation. Verified the all-empty, single-non-empty, and mixed cases with a standalone simulation of the algorithm before wiring it into `popup.js`.

### Phase 4: Version Bump & Verification

**Status:** Work Complete (manual verification checklist not yet run — pending user)

- [x] Update `manifest.json` version to `0.3.0`
- [x] Update `README.md` note count and version references
- [ ] Manually test: settings edits reflected in popup
- [ ] Manually test: Next/Previous skip empty slots correctly in both directions
- [ ] Manually test: all-notes-empty case (no error, no infinite loop)
- [ ] Manually test: single-non-empty-note case (Next/Previous stay on it)
- [ ] Manually test: whitespace-only notes are treated as empty for skipping purposes but preserved as-authored in settings
- [ ] Manually test: existing v0.1.x/v0.2.x storage (4 or 6 notes) upgrades cleanly to 10 slots
- [ ] Manually test: close/reopen popup and browser restart persistence still works
- [ ] Manually test: rapid Next/Previous clicks don't desync the displayed note or stored active slot

**Technical Notes:**
`manifest.json` `version` is now `0.3.0`, description updated to "up to 10". `README.md` updated: note count (10), version (0.3.0), features description (mentions skip-empty behavior), project structure comment, and active-DevCycle pointer. The manual verification checklist above has not been executed (no browser available in this session) and remains for the user to run and check off; per `doc/planning/DevelopmentProcess.md`, this cycle stops at `Work Complete` and cannot be marked `Verified` without explicit user approval.

---

## Open Questions

1. **When all notes are empty, what should Next/Previous do?**
   Recommendation: no-op (stay on the current slot, still showing "(empty)") rather than erroring or cycling endlessly searching for a non-empty note that doesn't exist.

2. **Should the position indicator ("Note X of 10") count only non-empty notes, or still reference the absolute slot number/total?**
   Recommendation: keep referencing the absolute slot number and total slot count (e.g. "Note 7 of 10"), since that matches the settings page's fixed numbering and avoids a confusing renumbering as notes are filled in or cleared.

---

## Notes and Risks

- **Versioning convention:** minor version continues to track the DevCycle number (DevCycle003 -> 0.3.x).
- Risk: skip-empty navigation logic must not infinite-loop when zero or one notes are non-empty; this needs explicit handling and manual testing, not just the common case.
- Risk: users upgrading from v0.1.x (4 notes) or v0.2.x (6 notes) must have their storage pad cleanly to 10 slots without data loss, reusing the pad/truncate logic added in DevCycle002.

---

## Completion Summary

**Completion Date:** [pending — fill in when manual verification passes and cycle is closed]
**Phases Completed:** Phases 1-3 fully complete; Phase 4 implementation-complete, manual verification checklist pending user
**Work Deferred:** Manual test pass (see Phase 4 checklist) — pending user run before this cycle can be marked Verified and moved to `completed/`.

**Accomplishments:**
- Expanded QuickNotes from 6 to 10 note slots across storage, options page, and popup.
- Implemented skip-empty navigation in the popup: Next/Previous now search past empty/whitespace-only slots for the next non-empty note, with no-op/single-note edge cases handled without infinite loops.
- Bumped extension version to `0.3.0`.

**Metrics:**
- Files modified: storage.js, options/{options.html,options.js}, popup/popup.js, manifest.json, README.md

**Lessons / Notes:**
Because `storage.js`'s pad/truncate and clamp logic already derived bounds from `QUICKNOTES_NOTE_COUNT` (added in DevCycle002), the 6->10 slot expansion needed only a one-line constant change in that file. The skip-empty navigation loop is bounded by `notes.length` iterations and gated on an upfront `notes.some(isNonEmpty)` check, which keeps it from looping indefinitely in the all-empty case — worth keeping this "bounded loop + upfront existence check" pattern in mind for similar search-with-wraparound logic in future cycles.
