// QUANTUM MACHINE — FOLDER PAGE
//
// The sixteen books filed four to a drawer. Every folder is a single long
// pane; the books themselves are still shown on the two shelf pages.

console.log("Quantum Machine folder page ready.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const FOLDERS = [
  { name: "First Light", note: "Where the machine wakes up" },
  { name: "Signals", note: "Readings, messages and static" },
  { name: "Deep Field", note: "Notes from further out" },
  { name: "Far Horizon", note: "The last drawers on the shelf" }
];

const PER_FOLDER = 4;

const list = document.querySelector("#folders-list");
const books = window.BOOKS || [];

// Books 1-8 sit on library.html, 9-16 on library-2.html.
function shelfUrl(startIndex) {
  return (startIndex < 8 ? "library.html" : "library-2.html") + "#library";
}

function buildFolder(folder, index) {
  const start = index * PER_FOLDER;
  const group = books.slice(start, start + PER_FOLDER);

  const link = document.createElement("a");
  link.className = "folder";
  link.href = shelfUrl(start);

  const number = document.createElement("span");
  number.className = "folder-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const body = document.createElement("span");
  body.className = "folder-body";

  const name = document.createElement("span");
  name.className = "folder-name";
  name.textContent = folder.name;

  const meta = document.createElement("span");
  meta.className = "folder-meta";
  meta.textContent = folder.note;

  body.append(name, meta);

  const count = document.createElement("span");
  count.className = "folder-count";
  count.textContent = group.length + (group.length === 1 ? " file" : " files");

  const first = group[0];
  const tail = document.createElement("span");
  tail.className = "folder-tail";
  tail.textContent = first ? "Starts with " + first.title : "Empty";

  const arrow = document.createElement("span");
  arrow.className = "folder-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "→";

  link.append(number, body, count, tail, arrow);
  link.setAttribute(
    "aria-label",
    folder.name + ": " + (group.length || 0) + " books, opens the shelf"
  );

  return link;
}

if (list) {
  const cards = FOLDERS.map(buildFolder);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  setTimeout(
    () => {
      list.textContent = "";

      cards.forEach((card) => list.append(card));

      list.classList.add("is-loaded");
    },
    reduceMotion ? 0 : 320
  );
}
