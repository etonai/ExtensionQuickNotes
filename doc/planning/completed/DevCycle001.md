# DevCycle 001: QuickNotes v0.1.0 - Initial Extension

**Status:** Work Complete
**Start Date:** 2026-08-11
**Target Completion:** 2026-08-12
**Focus:** Build the first working version of the QuickNotes Edge extension - a 4-slot rotating note viewer.

---

## Goal

QuickNotes is a new Edge browser extension that gives users a quick way to store and view up to 4 frequently-used text notes. Notes are authored in the extension's settings page and viewed through the extension's popup window, which shows one note at a time and lets the user step through the 4 slots with Next/Previous buttons. This cycle builds the first working version of the extension, version 0.1.0.

## Desired Outcome

A loadable, unpacked Edge extension (Manifest V3) that:

- Provides a settings/options page with 4 text areas, one per note slot.
- Provides a popup window that displays the currently active note's text.
- Includes Next and Previous buttons in the popup that rotate through the 4 slots (wrapping around at the ends).
- Persists note contents across browser restarts.
- Persists which slot was last active and reopens the popup showing that note.

---

## Tasks

### Phase 1: Project Scaffolding

**Status:** Work Complete

- [x] Create extension directory structure (manifest, popup, options/settings, icons)
- [x] Write `manifest.json` (Manifest V3) with name "QuickNotes", version `0.1.0`, popup action, and options page registration
- [x] Add placeholder/basic icon assets required by the manifest
- [ ] Verify the extension loads in Edge via `edge://extensions` (Developer mode, "Load unpacked") — **pending manual check by user**

**Technical Notes:**
Extension source lives under `src/` (load `src/` as the unpacked extension root in Edge, not the repo root). Layout: `src/manifest.json`, `src/storage.js` (shared storage helper used by both UI pages), `src/popup/`, `src/options/`, `src/icons/` (16/48/128 px placeholder PNGs generated programmatically). Storage schema: `{ notes: [string, string, string, string], activeSlot: number }` in `chrome.storage.local`. `quickNotesLoadState()` in `storage.js` supplies defaults (four empty strings, `activeSlot = 0`) and clamps any invalid/out-of-range `activeSlot` before the popup renders, per the corrupted-storage concern raised in ClaudeNotes/CodexNotes.

### Phase 2: Settings Page (Note Authoring)

**Status:** Work Complete

- [x] Build options page HTML/CSS with 4 labeled textareas (Note 1-4)
- [x] Wire up save behavior using `chrome.storage.local` to persist all 4 note values
- [x] Load existing saved values into the textareas when the settings page opens
- [x] Provide save confirmation feedback (e.g., "Saved" indicator)
- [x] Single Save button for all 4 notes (not per-note), matching the array-shaped storage schema
- [x] Preserve authored text exactly on save (no trimming); textareas have associated `<label>` elements and visible focus outlines

**Technical Notes:**
`src/options/options.html` + `options.css` + `options.js`. One explicit Save button submits all 4 textareas together via `quickNotesSaveNotes()`. Save confirmation is a status message (`role="status"`, `aria-live="polite"`) that clears after 2s. No trimming is applied to saved text.

### Phase 3: Popup (Note Viewer)

**Status:** Work Complete

- [x] Build popup HTML/CSS showing the active note's text and Next/Previous buttons
- [x] On popup open, read the last active slot index from storage and display that note
- [x] Implement Next/Previous logic to rotate through slots 0-3, wrapping at both ends
- [x] Persist the active slot index to storage whenever it changes
- [x] Handle empty note slots gracefully (show "(empty)" placeholder; whitespace-only notes are treated as empty for display purposes only, not trimmed in storage)
- [x] Show a "Note X of 4" position indicator
- [x] Fixed popup size (320px wide, 264px tall content area, expanded from the original 240px to fit a "QuickNotes" title heading) with the note text scrolling internally (`overflow-y: auto`) so long/multiline notes don't move the Next/Previous buttons
- [x] Render note text via `textContent` (not `innerHTML`) so authored text is never interpreted as HTML
- [x] Add a small "Settings" button (gear icon, upper-right corner) that opens the extension's options page via `chrome.runtime.openOptionsPage()`

**Technical Notes:**
`src/popup/popup.html` + `popup.css` + `popup.js`. Reads state once via `quickNotesLoadState()` on open (Manifest V3 popups are recreated from scratch each time, so no live-refresh mechanism is needed while open). Next/Previous use modulo wraparound: `(activeSlot + delta + notes.length) % notes.length`. Header row holds the "QuickNotes" title (added in v0.1.1) and the settings gear button (added in v0.1.2, popup height held at 264px); popup height was originally 240px before the title was added in v0.1.1.

### Phase 4: Polish & Verification

**Status:** Work Complete (manual verification deferred to DevCycle002)

- [ ] Manually test: edit notes in settings, confirm popup reflects changes
- [ ] Manually test: rotate through all 4 notes in both directions, confirm wraparound
- [ ] Manually test: close and reopen popup, confirm active note persists
- [ ] Manually test: restart browser, confirm notes and active slot persist
- [ ] Manually test: fresh install defaults (all empty, slot 0 active)
- [ ] Manually test: whitespace-only note displays as "(empty)" in popup but is preserved as-authored in settings
- [ ] Manually test: long/multiline note scrolls correctly inside the popup
- [ ] Manually test: rapid Next/Previous clicks don't desync the displayed note or stored active slot
- [ ] Manually test: manually corrupt `activeSlot` in storage (e.g. via DevTools) and confirm the popup clamps to a valid slot instead of erroring
- [ ] Review manifest permissions are minimal (storage only, no unnecessary host permissions)
- [ ] Check icon appearance/sizing in the Edge toolbar and extensions page; replace placeholder icons if desired

**Technical Notes:**
[Implementation approach, key files, design decisions, code references.]

---

## Open Questions

*Resolved during planning and implemented as follows: Next/Previous wraps around (implemented); empty slots show as "(empty)" rather than being skipped (implemented); notes are raw text only, no labels (implemented); no clipboard-copy in the popup for v0.1.0 (not implemented); editing is settings-page-only, popup is view+navigate only (implemented); storage uses `chrome.storage.local` (implemented); no manifest permissions beyond `storage` (implemented); popup size fixed at 320x240 with internal scroll (implemented); save is a single button for all 4 notes and preserves whitespace exactly (implemented); no live-refresh of the popup while open (not needed — MV3 popups reload from storage on each open).*

1. **What minimum Edge/Chromium version should the manifest target, if any?**
   Recommendation: Don't set one explicitly for v0.1.0 — Manifest V3 itself implies a reasonably modern Edge, and no APIs used here need a specific minimum version pin.

2. **Should the placeholder icon (blue square with two lines) become the final icon, or be replaced before release?**
   Recommendation: Keep the placeholder for v0.1.0 development/testing; revisit before any public release. Flagged as a Phase 4 check-in item.

---

## Notes and Risks

- This is a brand-new project; no existing code or prior DevCycles exist yet.
- Manifest V3 popup windows are not persistent (they unload when closed), so all active-slot state must round-trip through `chrome.storage` rather than in-memory state.

---

## Completion Summary

**Completion Date:** 2026-08-12
**Phases Completed:** Phases 1-3 fully complete; Phase 4 implementation-complete, manual verification checklist deferred to DevCycle002
**Work Deferred:** Manual test pass (settings/popup sync, wraparound, persistence across restart, fresh-install defaults, whitespace-only notes, long/multiline scroll, rapid click desync, corrupted `activeSlot` clamping), manifest permission review, and icon appearance check — all deferred to DevCycle002 alongside the 4→6 note slot change, since that change touches the same areas.

**Accomplishments:**
- Built the QuickNotes Edge extension (Manifest V3): options page with 4 note textareas, popup viewer with Next/Previous rotation and wraparound, `chrome.storage.local` persistence of notes and active slot, settings gear button in the popup.

**Metrics:**
- Files modified: manifest.json, storage.js, popup/{popup.html,popup.css,popup.js}, options/{options.html,options.css,options.js}, icons

**Lessons / Notes:**
Storage schema `{ notes: [string, string, string, string], activeSlot: number }` with default/clamp-on-load logic in `quickNotesLoadState()` worked well and should extend cleanly to a 6-slot array in DevCycle002. Manual verification was not performed before closing this cycle; DevCycle002 should run the full Phase 4 checklist against the updated 6-slot version rather than re-testing 4 slots first.

---

## CodexNotes

### Notes

- The desired outcome already establishes wraparound navigation, so Open Question 1 appears resolved unless the product requirement changes.
- Use `chrome.storage.local` for v0.1.0, as recommended. A compact schema such as `{ notes: [string, string, string, string], activeSlot: number }` will keep reads and writes straightforward.
- Define defaults for missing or malformed stored data: four empty strings and active slot `0`. Clamp or reset an invalid active-slot value before rendering the popup.
- Prefer an explicit Save button for the options page in this cycle. It gives the requested confirmation feedback a clear trigger and avoids ambiguity around autosave timing.
- Treat note text strictly as text when displaying it (for example, with `textContent`) so user-entered markup is not interpreted as HTML.
- The popup should identify the current position (for example, "Note 1 of 4") so navigation remains understandable even when multiple slots are empty.
- Basic accessibility should be part of each UI phase: associated labels for textareas, actual button elements, visible keyboard focus, sufficient contrast, and a non-disruptive status message for save confirmation.
- Manual verification should include fresh-install defaults, whitespace-only notes, long/multiline text, rapid navigation clicks, and stored data with an invalid `activeSlot` value.
- Placeholder icons are sufficient for scaffolding, but final icon sizes and appearance should be checked in the Edge toolbar and extensions page before closing the cycle.

### Questions

1. Should saving preserve note contents exactly, including leading/trailing whitespace, or trim them? Recommendation: preserve the authored text and use a whitespace-only check only when deciding whether to show the empty placeholder.
2. Should the options page use one Save button for all four notes or a button per note? Recommendation: one Save button for all four notes to match the single stored notes array and keep the interaction simple.
3. What popup dimensions or minimum/maximum note-viewer size should v0.1.0 target? A defined size will make long-note overflow behavior and manual verification unambiguous.
4. Should the active note refresh while the popup is open if settings change in another extension page? Recommendation: not required for v0.1.0; reload from storage each time the popup opens.

---

## ClaudeNotes

### Reactions to CodexNotes

- **Open Question 1 (wraparound) — agreed, it's resolved.** The Desired Outcome already states wraparound explicitly; I'll drop it from Open Questions rather than leaving it listed as still-open.
- **Storage schema — agreed, and worth formalizing.** `{ notes: [string, string, string, string], activeSlot: number }` in `chrome.storage.local` matches my original recommendation and is simple enough to hand-inspect during manual testing. I'll adopt this as the canonical schema in Phase 1's Technical Notes rather than leaving the shape implicit.
- **Defaults and clamping for malformed storage — agreed, this was a gap in my original plan.** Phase 3 should explicitly read-with-fallback (four empty strings, `activeSlot = 0`) and clamp any out-of-range or non-numeric `activeSlot` before first render. I'll add this as an explicit Phase 3 task.
- **Explicit Save button — agreed.** Matches my Open Question 4 recommendation (settings-only editing) and gives a clean point to hang the "Saved" confirmation on. Autosave-on-blur would blur the line between "typing" and "saved" state, which isn't worth the complexity here.
- **`textContent` over `innerHTML` for rendering notes — agreed, this is a real correctness/safety point I missed.** Even though this is a local single-user extension, treating note text as plain text (not interpreted HTML) is the correct default and costs nothing.
- **"Note X of 4" position indicator — agreed, adding this to Phase 3.** It directly supports the "remembers active note" goal by making the current position legible even when several slots are empty.
- **Accessibility as a per-phase concern rather than a Phase 4 afterthought — agreed.** I'll fold label associations, real `<button>` elements, and focus visibility into Phases 2 and 3 directly instead of only checking them at polish time.
- **Manual verification list (fresh install, whitespace-only, long/multiline, rapid clicks, corrupted `activeSlot`) — agreed, adopting this wholesale into Phase 4** in place of my shorter original list.
- **Placeholder icons for scaffolding, verify real sizing later — agreed,** no change needed, this matches what Phase 1/Phase 4 already implied.

### Answers to CodexNotes' Questions

1. **Trim vs. preserve whitespace on save.** Agreed with Codex's recommendation: preserve authored text exactly; only use a whitespace-only check to decide when to show the "(empty)" placeholder. Trimming on save is a surprising, lossy transformation a user didn't ask for.
2. **One Save button vs. per-note Save.** Agreed: single Save button for all four notes. It matches the array-shaped storage schema and keeps Phase 2 scope small; per-note save buttons would add UI and state-tracking complexity with no clear benefit at this scale.
3. **Popup dimensions.** Proposing a concrete default to resolve this rather than leaving it open: a fixed popup size of roughly 320px wide x 240px tall, with the note text area scrolling internally (`overflow-y: auto`) for long/multiline notes rather than the popup resizing. This keeps Next/Previous buttons in a stable position regardless of note length. Worth confirming with the user, but I don't think it needs to stay an open question — I'll fold it into Phase 3 as a task with this default.
4. **Live refresh if settings change while popup is open.** Agreed: not required for v0.1.0. Popups are recreated from scratch on each open in Manifest V3, so "reload from storage on open" is already the natural, low-effort behavior — no extra mechanism needed.

### Net Effect on the Plan

Based on the above, I'll fold Codex's accepted points directly into the Tasks and Open Questions sections (schema, clamping/defaults, explicit Save button, `textContent` rendering, position indicator, accessibility-per-phase, expanded manual test list, popup sizing default) and remove Open Question 1 as resolved. I'm holding off on editing those sections until you confirm you'd like me to merge these changes in, since CLAUDE.md scopes this session to document creation/discussion, not implementation.
