(async function () {
  const form = document.getElementById('notesForm');
  const statusEl = document.getElementById('status');
  const textareas = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => document.getElementById(`note${i}`));

  const { notes } = await quickNotesLoadState();
  textareas.forEach((el, i) => {
    el.value = notes[i];
  });

  let statusTimeout;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const newNotes = textareas.map((el) => el.value);
    await quickNotesSaveNotes(newNotes);

    statusEl.textContent = 'Saved';
    clearTimeout(statusTimeout);
    statusTimeout = setTimeout(() => {
      statusEl.textContent = '';
    }, 2000);
  });
})();
