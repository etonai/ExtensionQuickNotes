(async function () {
  const noteTextEl = document.getElementById('noteText');
  const positionEl = document.getElementById('position');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const settingsBtn = document.getElementById('settingsBtn');

  const state = await quickNotesLoadState();
  let notes = state.notes;
  let activeSlot = state.activeSlot;

  function isNonEmpty(note) {
    return typeof note === 'string' && note.trim().length > 0;
  }

  function render() {
    const text = notes[activeSlot];
    noteTextEl.textContent = text.trim().length > 0 ? text : '(empty)';
    positionEl.textContent = `Note ${activeSlot + 1} of ${notes.length}`;
  }

  async function goTo(delta) {
    // Skip empty slots, landing on the next non-empty note in the given
    // direction. If no note is non-empty, this is a no-op (stays put rather
    // than looping forever looking for something that isn't there).
    if (!notes.some(isNonEmpty)) {
      return;
    }
    let next = activeSlot;
    for (let i = 0; i < notes.length; i++) {
      next = (next + delta + notes.length) % notes.length;
      if (isNonEmpty(notes[next])) {
        break;
      }
    }
    activeSlot = next;
    render();
    await quickNotesSaveActiveSlot(activeSlot);
  }

  prevBtn.addEventListener('click', () => goTo(-1));
  nextBtn.addEventListener('click', () => goTo(1));
  settingsBtn.addEventListener('click', () => chrome.runtime.openOptionsPage());

  render();
})();
