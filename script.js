// ===== Notes App =====
// This is my mini project for the exam. It's a simple notebook app
// where you can add, edit, delete and search notes. Notes are saved
// in the browser's Local Storage so they don't disappear on refresh.

// This class represents ONE note. Keeping it simple - just the data
// a note needs: an id (so we can find it later), a title, the content,
// and the date it was created.
class Note {
  constructor(title, content) {
    // Date.now() gives a unique-ish number, good enough for an id here
    this.id = Date.now();
    this.title = title;
    this.content = content;
    this.date = new Date().toLocaleString();
  }
}

// This class handles everything the app needs to do - keeping the
// list of notes, saving/loading from Local Storage, and rendering
// them to the page.
class NotesApp {
  constructor() {
    this.notes = [];
    this.editingId = null; // if we are editing a note, we store its id here
    this.loadNotes();
  }

  // Grab notes from Local Storage (if any exist)
  loadNotes() {
    const saved = localStorage.getItem("myNotes");
    if (saved) {
      // Local Storage only stores strings, so we need to parse it back
      this.notes = JSON.parse(saved);
    } else {
      this.notes = [];
    }
  }

  // Save the current notes array back to Local Storage
  saveNotes() {
    localStorage.setItem("myNotes", JSON.stringify(this.notes));
  }

  // Add a brand new note
  addNote(title, content) {
    const newNote = new Note(title, content);
    this.notes.push(newNote);
    this.saveNotes();
  }

  // Update an existing note by id
  editNote(id, newTitle, newContent) {
    // using a loop to find the note - this satisfies the "at least
    // one loop" requirement too
    for (let i = 0; i < this.notes.length; i++) {
      if (this.notes[i].id === id) {
        this.notes[i].title = newTitle;
        this.notes[i].content = newContent;
        this.notes[i].date = new Date().toLocaleString() + " (edited)";
        break;
      }
    }
    this.saveNotes();
  }

  // Delete a note by id
  deleteNote(id) {
    this.notes = this.notes.filter(note => note.id !== id);
    this.saveNotes();
  }

  // Find one note by id (used when we click "Edit")
  getNoteById(id) {
    for (let i = 0; i < this.notes.length; i++) {
      if (this.notes[i].id === id) {
        return this.notes[i];
      }
    }
    return null;
  }

  // Search notes by title OR content keyword
  searchNotes(keyword) {
    keyword = keyword.toLowerCase().trim();

    // if search box is empty, just show everything
    if (keyword === "") {
      return this.notes;
    }

    const results = [];
    for (let i = 0; i < this.notes.length; i++) {
      const note = this.notes[i];
      if (
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword)
      ) {
        results.push(note);
      }
    }
    return results;
  }
}

// ===== Set up the app =====
const app = new NotesApp();

// Grab all the elements we need from the page
const noteForm = document.getElementById("noteForm");
const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const errorMsg = document.getElementById("errorMsg");
const searchInput = document.getElementById("searchInput");
const notesList = document.getElementById("notesList");
const emptyMsg = document.getElementById("emptyMsg");

// Renders a list of notes onto the page. Takes an array so we can
// use it for both "show all" and "show search results".
function renderNotes(notesToShow) {
  notesList.innerHTML = ""; // clear the list first

  // show/hide the "no notes" message
  if (notesToShow.length === 0) {
    emptyMsg.classList.remove("hidden");
  } else {
    emptyMsg.classList.add("hidden");
  }

  // loop through the notes and build a card for each one
  for (let i = 0; i < notesToShow.length; i++) {
    const note = notesToShow[i];

    const card = document.createElement("div");
    card.className = "note-card";

    card.innerHTML = `
      <h3>${escapeHtml(note.title)}</h3>
      <p>${escapeHtml(note.content)}</p>
      <div class="note-date">${note.date}</div>
      <div class="note-actions">
        <button class="edit-btn" data-id="${note.id}">Edit</button>
        <button class="delete-btn" data-id="${note.id}">Delete</button>
      </div>
    `;

    notesList.appendChild(card);
  }
}

// Small helper to stop note text from breaking the page if someone
// types something like <script> in a note. Not fancy, just basic.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Refreshes the note list based on whatever is currently in the search box
function refreshList() {
  const keyword = searchInput.value;
  const filtered = app.searchNotes(keyword);
  renderNotes(filtered);
}

// ===== Form submit (Add or Save Edit) =====
noteForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  // Requirement: prevent saving empty notes
  if (title === "" || content === "") {
    errorMsg.textContent = "Please fill in both a title and some content before saving.";
    return; // stop here, don't save anything
  }

  errorMsg.textContent = ""; // clear any old error

  if (app.editingId === null) {
    // we are adding a new note
    app.addNote(title, content);
  } else {
    // we are editing an existing note
    app.editNote(app.editingId, title, content);
    exitEditMode();
  }

  // reset form and refresh the list
  noteForm.reset();
  refreshList();
});

// ===== Clicking Edit / Delete on a note =====
// Using event delegation here since the buttons get created dynamically
notesList.addEventListener("click", function (e) {
  const id = Number(e.target.getAttribute("data-id"));

  if (e.target.classList.contains("delete-btn")) {
    const sure = confirm("Delete this note? This can't be undone.");
    if (sure) {
      app.deleteNote(id);
      refreshList();
    }
  }

  if (e.target.classList.contains("edit-btn")) {
    const note = app.getNoteById(id);
    if (note) {
      titleInput.value = note.title;
      contentInput.value = note.content;
      app.editingId = id;

      formTitle.textContent = "Edit Note";
      saveBtn.textContent = "Update Note";
      cancelBtn.classList.remove("hidden");

      // scroll up to the form so the user can see it
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
});

// Cancel editing and go back to "add new note" mode
cancelBtn.addEventListener("click", function () {
  exitEditMode();
  noteForm.reset();
});

function exitEditMode() {
  app.editingId = null;
  formTitle.textContent = "Add a New Note";
  saveBtn.textContent = "Save Note";
  cancelBtn.classList.add("hidden");
  errorMsg.textContent = "";
}

// ===== Search box =====
searchInput.addEventListener("input", refreshList);

// ===== Initial load =====
refreshList();
