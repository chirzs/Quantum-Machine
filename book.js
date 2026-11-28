// QUANTUM MACHINE — BOOK PAGE

console.log("Quantum Machine book page ready.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const titleEl = document.querySelector("#book-title");
const authorEl = document.querySelector("#book-author");
const textEl = document.querySelector("#book-text");
const bookNav = document.querySelector("#book-nav");
const prevLink = document.querySelector("#prev-book");
const prevTitle = document.querySelector("#prev-book-title");
const nextLink = document.querySelector("#next-book");
const nextTitle = document.querySelector("#next-book-title");

function bookUrl(item) {
  return "book.html?b=" + encodeURIComponent(item.slug);
}

// Point the prev/next links at the neighbours, wrapping around the shelf.
function renderNav(index) {
  if (!bookNav || index < 0) return;

  const total = books.length;
  if (total < 2) return;

  const prev = books[(index - 1 + total) % total];
  const next = books[(index + 1) % total];

  prevLink.href = bookUrl(prev);
  prevTitle.textContent = prev.title;

  nextLink.href = bookUrl(next);
  nextTitle.textContent = next.title;

  bookNav.hidden = false;
}

const slug = new URLSearchParams(window.location.search).get("b");
const books = window.BOOKS || [];
const book = books.find((item) => item.slug === slug);

if (book) {
  document.title = book.title + " — Quantum Machine";

  titleEl.textContent = book.title;
  authorEl.textContent = "by " + book.author;

  // Blank lines separate paragraphs, so keep the line breaks intact.
  book.text.split(/\n{2,}/).forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph.trim();
    textEl.append(p);
  });

  renderNav(books.indexOf(book));
} else {
  document.title = "Book not found — Quantum Machine";

  titleEl.textContent = "Book not found";
  authorEl.textContent = "";

  const p = document.createElement("p");
  p.textContent =
    "We could not find that book on the shelf. Head back to the library and pick another one.";
  textEl.append(p);
}
