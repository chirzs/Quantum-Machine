// QUANTUM MACHINE — FOLDER PAGE
//
// The sixteen books filed four to a drawer. Every folder is a single long
// pane; opening it lists its four files, each one a long pane of its own
// that opens the book directly.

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

function buildFile(book) {
  const item = document.createElement("li");

  const link = document.createElement("a");
  link.className = "folder-file";
  link.href = "book.html?b=" + encodeURIComponent(book.slug);

  const title = document.createElement("span");
  title.className = "folder-file-title";
  title.textContent = book.title;

  const author = document.createElement("span");
  author.className = "folder-file-author";
  author.textContent = book.author;

  const go = document.createElement("span");
  go.className = "folder-file-go";
  go.textContent = "Read →";

  link.append(title, author, go);
  item.append(link);

  return item;
}

function buildFolder(folder, index) {
  const start = index * PER_FOLDER;
  const group = books.slice(start, start + PER_FOLDER);

  const wrap = document.createElement("div");
  wrap.className = "folder-wrap";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "folder";
  toggle.setAttribute("aria-expanded", "false");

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

  const hint = document.createElement("span");
  hint.className = "folder-hint";
  hint.textContent = "Files";

  const arrow = document.createElement("span");
  arrow.className = "folder-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "→";

  toggle.append(number, body, count, tail, hint, arrow);

  const files = document.createElement("ul");
  files.className = "folder-files";
  files.id = "folder-files-" + (index + 1);
  files.hidden = true;

  group.forEach((book) => files.append(buildFile(book)));

  const more = document.createElement("li");
  const moreLink = document.createElement("a");
  moreLink.className = "folder-file";
  moreLink.href = shelfUrl(start);
  moreLink.innerHTML =
    '<span class="folder-file-title">Browse the whole shelf</span>' +
    '<span class="folder-file-go">Open →</span>';
  more.append(moreLink);
  files.append(more);

  toggle.setAttribute("aria-controls", files.id);
  toggle.setAttribute(
    "aria-label",
    folder.name + ": " + group.length + " files"
  );

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    files.hidden = open;
  });

  wrap.append(toggle, files);

  return wrap;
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
