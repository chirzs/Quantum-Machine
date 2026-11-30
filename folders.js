// QUANTUM MACHINE — FOLDER PAGE
//
// Four drawers, one long glass pane each. Opening a folder does not send
// anyone to the library: it unfolds in place into a page that reads exactly
// like the first book, filled with placeholder text for now.

console.log("Quantum Machine folder page ready.");

// Current year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Each folder can have its own read panel:
//   name     — the folder title on the shelf
//   note     — the small line under the title
//   text     — (optional) its own paragraphs, shown when it opens.
//              Leave it out and the folder falls back to PLACEHOLDER below.
//   readNote — (optional) the small closing line of its read panel
const FOLDERS = [
  { name: "First Light", note: "Where the machine wakes up" },
  { name: "Signals", note: "Readings, messages and static" },
  { name: "Deep Field", note: "Notes from further out" },
  { name: "Far Horizon", note: "The last drawers on the shelf" }
];

const PLACEHOLDER = [
  "This is placeholder text for the opening entry of the folder. The real chapter will be dropped in here once the manuscript is ready, so for now the page is only holding its place.",
  "Nothing here is final: the paragraphs are shaping the page so the measure, the spacing and the rhythm can be judged before the words arrive.",
  "Open a folder to read it in place, close it to put it back on the shelf. Bo black. -Wijoyo"
];

const list = document.querySelector("#folders-list");
const books = window.BOOKS || [];
const PER_FOLDER = 4;

function buildRead(folder, index) {
  const panel = document.createElement("div");
  panel.className = "folder-read";
  panel.id = "folder-read-" + (index + 1);
  panel.hidden = true;

  const kicker = document.createElement("p");
  kicker.className = "book-kicker";
  kicker.textContent = "Quantum Library · Folder " + (index + 1);

  const heading = document.createElement("h3");
  heading.className = "book-heading";
  heading.textContent = folder.name;

  const meta = document.createElement("p");
  meta.className = "book-meta";
  meta.textContent = "Placeholder · " + folder.note;

  const text = document.createElement("div");
  text.className = "book-text";
  const paragraphs = folder.text && folder.text.length ? folder.text : PLACEHOLDER;
  paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    text.append(p);
  });

  const note = document.createElement("p");
  note.className = "folder-read-note";
  note.textContent =
    folder.readNote || "Placeholder text — no real chapter has been filed here yet.";

  panel.append(kicker, heading, meta, text, note);

  return panel;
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
  tail.textContent = first ? "Starts with " + first.title : "Placeholder";

  const hint = document.createElement("span");
  hint.className = "folder-hint";
  hint.textContent = "Open";

  const arrow = document.createElement("span");
  arrow.className = "folder-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "→";

  toggle.append(number, body, count, tail, hint, arrow);

  const read = buildRead(folder, index);

  toggle.setAttribute("aria-controls", read.id);
  toggle.setAttribute(
    "aria-label",
    folder.name + ": opens a placeholder preview"
  );

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    read.hidden = open;
    hint.textContent = open ? "Open" : "Close";
  });

  wrap.append(toggle, read);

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
