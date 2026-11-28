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

if (shelf) {
  books.forEach((book) => {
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
    shelf.append(card);
  });

  const count = document.querySelector("#book-count");
  if (count) count.textContent = books.length;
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
