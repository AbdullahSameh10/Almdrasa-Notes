export const addNotes = document.querySelector("#add-notes");
export const notes = document.querySelector("#notes");
export const notesBigContainer = document.querySelector(".notes-big-container");
export const addNotesBigContainer = document.querySelector(".add-notes-big-container");
export const addNoteBtn = document.querySelector(".addNoteBtn");
export const collapseBtn = document.querySelector(".collapse");
export const notesList = document.querySelector(".notes__notesList");
export const searchIconMobile = document.querySelector(".mobile-search");
export const mobileMenu = document.querySelector(".mobile-menu");
export const mobileMenuCloseIcon = document.querySelector(".mobile-menu__closeIcon");
export const mobileHeaderBurgerMenu = document.querySelector(".mobile-header__burgerMenu");
export const mobileNotes = document.querySelector("#mobile__notes");
export const mobileAddNotes = document.querySelector("#mobile__add-notes");
export const otherNotesContainer = document.querySelectorAll("#otherNotesContainer .note");
export const pinnedNotesContainer = document.querySelectorAll("#pinnedNotesContainer .note");
export const allNotesContainer = document.querySelectorAll(".note");
export const notesContent = document.querySelector(".notes__noteContent");
export const notesContentHeading = document.querySelector(".notes__noteContent--heading");
export const notesContentDate = document.querySelector(".notes__noteContent--dateAndAuthor #noteDate");
export const notesContentAuthor = document.querySelector(".notes__noteContent--dateAndAuthor #Author");
export const notesContentContent = document.querySelector(".notes__noteContent--content");
export const submitButtons = document.querySelectorAll(".submit_button");

export let notesIDs = localStorage.getItem("Almdrasa-Notes") ? JSON.parse(localStorage.getItem("Almdrasa-Notes")).length + 1 : 1;

export const increaseNotesIDs = () => {
  notesIDs += 1;
};
export const decreaseNotesIDs = () => {
  notesIDs -= 1;
};

export const KEY = "Almdrasa-Notes";