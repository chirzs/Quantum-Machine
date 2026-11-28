// QUANTUM MACHINE — LIBRARY PAGE (one shelf of 8 books per page)
//
// Each library page declares its shelf with <body data-shelf="1"> or "2".
// Page 1 shows books 1-8, page 2 shows books 9-16.

console.log("Quantum Machine library page ready.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const PER_PAGE = 8;

const shelf = document.querySelector("#shelf");
const books = window.BOOKS || [];
const page = Number(document.body.dataset.shelf) || 1;
const start = (page - 1) * PER_PAGE;
const shelfBooks = books.slice(start, start + PER_PAGE);

function buildCard(book) {
  const card = document.createElement("a");
  card.className = "book";
  card.href = "book.html?b=" + encodeURIComponent(book.slug);

  const spine = document.createElement("span");
  spine.className = "book-spine";

  const title = document.createElement("span");
  title.className = "book-title";
  title.textContent = book.title;

  const author = document.createElement("span");
  author.className = "book-author";
  author.textContent = book.author;

  card.append(spine, title, author);

  return card;
}

if (shelf) {
  const cards = shelfBooks.map(buildCard);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Let the shimmer placeholders show briefly, then swap in the shelf.
  setTimeout(() => {
    shelf.textContent = "";

    cards.forEach((card, index) => {
      card.style.animationDelay = reduceMotion ? "0ms" : Math.min(index * 45, 450) + "ms";
      shelf.append(card);
    });

    shelf.classList.add("is-loaded");

    const count = document.querySelector("#book-count");
    if (count) count.textContent = String(shelfBooks.length);

    const range = document.querySelector("#book-range");
    if (range && shelfBooks.length) {
      range.textContent =
        "books " + (start + 1) + "–" + (start + shelfBooks.length);
    }
  }, reduceMotion ? 0 : 420);
}
