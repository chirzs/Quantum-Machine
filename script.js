// QUANTUM MACHINE — HOME PAGE

console.log("Quantum Machine initialized.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// --- Library shelf: one card per book, each linking to its own page ---
const shelf = document.querySelector("#shelf");
const books = window.BOOKS || [];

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
  const cards = books.map(buildCard);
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
    if (count) count.textContent = String(books.length);
  }, reduceMotion ? 0 : 420);
}

// Years in the footer are set above; entrance motion lives in fx.js.
