(async function () {
  const noteTextEl = document.getElementById('noteText');
  const positionEl = document.getElementById('position');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const settingsBtn = document.getElementById('settingsBtn');

  const state = await quickNotesLoadState();
  let notes = state.notes;
  let activeSlot = state.activeSlot;

  function render() {
    const text = notes[activeSlot];
    noteTextEl.textContent = text.trim().length > 0 ? text : '(empty)';
    positionEl.textContent = `Note ${activeSlot + 1} of ${notes.length}`;
  }

  async function goTo(delta) {
    activeSlot = (activeSlot + delta + notes.length) % notes.length;
    render();
    await quickNotesSaveActiveSlot(activeSlot);
  }

  prevBtn.addEventListener('click', () => goTo(-1));
  nextBtn.addEventListener('click', () => goTo(1));
  settingsBtn.addEventListener('click', () => chrome.runtime.openOptionsPage());

  render();
})();
