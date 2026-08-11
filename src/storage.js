// Shared storage helpers used by both the popup and the options page.
const QUICKNOTES_NOTE_COUNT = 4;
const QUICKNOTES_KEY_NOTES = 'notes';
const QUICKNOTES_KEY_ACTIVE_SLOT = 'activeSlot';

function quickNotesDefaultNotes() {
  return ['', '', '', ''];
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
        if (!Array.isArray(notes) || notes.length !== QUICKNOTES_NOTE_COUNT) {
          notes = quickNotesDefaultNotes();
        } else {
          notes = notes.map((note) => (typeof note === 'string' ? note : ''));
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
