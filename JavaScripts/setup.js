import * as variable from "./Variables.js";

export const startupLogic = () => {
  variable.mobileHeaderBurgerMenu.addEventListener("click", () => {
    variable.mobileMenu.classList.remove("closed");
  });

  variable.mobileMenuCloseIcon.addEventListener("click", () => {
    variable.mobileMenu.classList.add("closed");
  });

  variable.searchIconMobile.addEventListener("click", () => {
    document.querySelector(".mobile-header").classList.toggle("searching");
    variable.searchIconMobile.classList.toggle("fa-magnifying-glass");
    variable.searchIconMobile.classList.toggle("fa-xmark");
  });

  variable.collapseBtn.addEventListener("click", () => {
    variable.notesList.classList.toggle("collapsed");
  });

  variable.addNoteBtn.addEventListener("click", () => {
    variable.addNotes.classList.add("selected");
    variable.notes.classList.remove("selected");
    variable.notesBigContainer.classList.add("hide");
    variable.addNotesBigContainer.classList.remove("hide");
  });
  variable.notes.addEventListener("click", () => {
    variable.notes.classList.add("selected");
    variable.addNotes.classList.remove("selected");
    variable.notesBigContainer.classList.remove("hide");
    variable.addNotesBigContainer.classList.add("hide");
  });
  variable.addNotes.addEventListener("click", () => {
    variable.addNotes.classList.add("selected");
    variable.notes.classList.remove("selected");
    variable.notesBigContainer.classList.add("hide");
    variable.addNotesBigContainer.classList.remove("hide");
  });

  variable.mobileNotes.addEventListener("click", () => {
    variable.mobileNotes.classList.add("selected");
    variable.mobileAddNotes.classList.remove("selected");
    variable.notesBigContainer.classList.remove("hide");
    variable.addNotesBigContainer.classList.add("hide");
    variable.mobileMenu.classList.add("closed");
    variable.notesContent.classList.remove("show");
  });
  variable.mobileAddNotes.addEventListener("click", () => {
    variable.mobileAddNotes.classList.add("selected");
    variable.mobileNotes.classList.remove("selected");
    variable.notesBigContainer.classList.add("hide");
    variable.addNotesBigContainer.classList.remove("hide");
    variable.mobileMenu.classList.add("closed");
  });
};
