// Shared storage helpers used by both the popup and the options page.
const QUICKNOTES_NOTE_COUNT = 10;
const QUICKNOTES_KEY_NOTES = 'notes';
const QUICKNOTES_KEY_ACTIVE_SLOT = 'activeSlot';

function quickNotesDefaultNotes() {
  return new Array(QUICKNOTES_NOTE_COUNT).fill('');
}

// Guards against corrupted/missing storage (e.g. first install, manual edits).
function quickNotesClampActiveSlot(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n >= QUICKNOTES_NOTE_COUNT) {
    return 0;
  }
  return n;
}

function quickNotesLoadState() {
  return new Promise((resolve) => {
    chrome.storage.local.get(
      [QUICKNOTES_KEY_NOTES, QUICKNOTES_KEY_ACTIVE_SLOT],
      (result) => {
        let notes = result[QUICKNOTES_KEY_NOTES];
        if (!Array.isArray(notes)) {
          notes = quickNotesDefaultNotes();
        } else {
          // Pad/truncate to the current slot count so upgrades from earlier
          // versions with fewer slots (e.g. v0.1.x's 4) don't lose data.
          notes = notes.slice(0, QUICKNOTES_NOTE_COUNT).map((note) => (typeof note === 'string' ? note : ''));
          while (notes.length < QUICKNOTES_NOTE_COUNT) {
            notes.push('');
          }
        }
        const activeSlot = quickNotesClampActiveSlot(result[QUICKNOTES_KEY_ACTIVE_SLOT]);
        resolve({ notes, activeSlot });
      }
    );
  });
}

function quickNotesSaveNotes(notes) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [QUICKNOTES_KEY_NOTES]: notes }, resolve);
  });
}

function quickNotesSaveActiveSlot(activeSlot) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [QUICKNOTES_KEY_ACTIVE_SLOT]: activeSlot }, resolve);
  });
}
