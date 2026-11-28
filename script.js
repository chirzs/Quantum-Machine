// QUANTUM MACHINE — JAVASCRIPT

console.log("Quantum Machine initialized.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// --- Library: open a book in the reader ---
const reader = document.querySelector("#reader");
const readerTitle = document.querySelector("#reader-title");
const readerAuthor = document.querySelector("#reader-author");
const readerBody = document.querySelector("#reader-body");
const books = document.querySelectorAll(".book");

let lastFocused = null;

function openBook(book) {
  if (!reader) return;

  lastFocused = book;

  readerTitle.textContent = book.dataset.title || "Untitled";
  readerAuthor.textContent = book.dataset.author || "Unknown author";
  readerBody.textContent = book.dataset.text || "This book is still empty.";
  readerBody.scrollTop = 0;

  reader.classList.add("is-open");
  reader.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-reading");

  const closeBtn = reader.querySelector(".reader-close");
  if (closeBtn) closeBtn.focus();
}

function closeBook() {
  if (!reader) return;

  reader.classList.remove("is-open");
  reader.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-reading");

  if (lastFocused) lastFocused.focus();
}

books.forEach((book) => {
  book.addEventListener("click", () => openBook(book));
});

if (reader) {
  reader.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeBook);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && reader.classList.contains("is-open")) {
      closeBook();
    }
  });
}

// Simple entrance animation
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");

  if (hero) {
    hero.style.opacity = "0";
    hero.style.transform = "translateY(20px)";

    setTimeout(() => {
      hero.style.transition = "0.8s ease";
      hero.style.opacity = "1";
      hero.style.transform = "translateY(0)";
    }, 100);
  }
});
