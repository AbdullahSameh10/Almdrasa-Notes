import { startupLogic } from "./JavaScripts/setup.js";
import * as variables from "./JavaScripts/Variables.js";

document.addEventListener("click", (e) => {
  const note = e.target.closest(".note");
  if (!note) return;

  const id = Number(note.dataset.noteId);
  const notes = JSON.parse(localStorage.getItem(variables.KEY)) || [];
  const selectedNote = notes.find(n => n.noteID === id);

  if (!selectedNote) return;

  variables.notesContentHeading.textContent = selectedNote.title;
  variables.notesContentDate.textContent = selectedNote.Date;
  variables.notesContentAuthor.textContent = selectedNote.author;
  variables.notesContentContent.innerHTML = selectedNote.content;

  variables.notesContent.classList.add("show");

  document.querySelectorAll(".note").forEach(n =>
    n.classList.remove("selected")
  );
  note.classList.add("selected");
});

document.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".note__footer--delete");
  const note = e.target.closest(".note");

  if (deleteBtn) {
    e.preventDefault();

    const noteElement = deleteBtn.closest(".note");
    const id = Number(noteElement.dataset.noteId);

    let notes = JSON.parse(localStorage.getItem(variables.KEY)) || [];
    notes = notes.filter(note => note.noteID !== id);
    localStorage.setItem(variables.KEY, JSON.stringify(notes));

    variables.notesContent.classList.remove("show");
    variables.notesContent.classList.add("hide");
    rerenderNotes();
    return; 
  }

  if (!note) return;

  document.querySelectorAll(".note").forEach(n =>
    n.classList.remove("selected")
  );

  note.classList.add("selected");
  variables.notesContent.classList.add("show");
  variables.notesContent.classList.remove("hide");
});

const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
};

const rerenderNotes = () => {
  const notes = JSON.parse(localStorage.getItem(variables.KEY)) || [];
  const pinnedNotesContainer = document.querySelector("#pinnedNotesContainer");
  const otherNotesContainer = document.querySelector("#otherNotesContainer");
  pinnedNotesContainer.innerHTML = "";
  otherNotesContainer.innerHTML = "";
  notes.forEach(note => {
    const noteElement = `<div class="note" data-note-id="${note.noteID}">
                           <div class="note__heading">${note.title}</div>
                           <div class="note__content">
                             ${truncateText(note.content, 112)}
                           </div>
                           <div class="note__footer">
                             <div class="note__footer--date">${note.Date}</div>
                             <div class="note__footer--delete">Delete</div>
                           </div>
                         </div>`;
    if (note.type === "pinned") {
      pinnedNotesContainer.innerHTML += noteElement;
    } else {
      otherNotesContainer.innerHTML += noteElement;
    }
  });
};

const getCurrentDate = () => {
  const today = new Date();
  return today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

variables.submitButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const noteType = button.dataset.noteType;
    const noteHeading = document.querySelector("#noteHeading").value.trim();
    const noteAuthor = document.querySelector("#noteAuthor").value.trim();
    const noteContent = document.querySelector("#noteContent").value.trim();
    if (noteHeading === "" || noteAuthor === "" || noteContent === "") {
      alert("Please fill in all fields.");
      return;
    }
    const notes = JSON.parse(localStorage.getItem(variables.KEY)) || [];
    const newNote = {
      noteID: variables.notesIDs,
      title: noteHeading,
      author: noteAuthor,
      content: noteContent,
      Date: getCurrentDate(),
      type: noteType
    };
    variables.increaseNotesIDs();
    notes.push(newNote);
    localStorage.setItem(variables.KEY, JSON.stringify(notes));
    document.querySelector("#noteHeading").value = "";
    document.querySelector("#noteAuthor").value = "";
    document.querySelector("#noteContent").value = "";
    rerenderNotes();
  });
});

startupLogic();
rerenderNotes();