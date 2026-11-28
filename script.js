const DATA = {
  name: "Ar. Rohan Bhimrao Khot",
  role: "Fresher Architect",
  email: "rohankhot01234@gmail.com",
  brand: "Rohan Khot / Portfolio",
  metaDescription: "Ar. Rohan Bhimrao Khot — Fresher Architect portfolio sheets.",
  intro: {
    eyebrow: "Architectural portfolio / 2026",
    title: "A1 portfolio sheets",
    accent: "you can explore.",
    helper: "Every original horizontal sheet from the uploaded portfolio is preserved here exactly as supplied."
  },
  labels: {
    contact: "Get in touch",
    open: "Open portfolio",
    pages: "Pages",
    previous: "Previous pages",
    next: "Next pages",
    end: "Rohan Khot"
  },
  pages: [
    { file: "assets/book-pages/page-001.png", alt: "Original portfolio page 1 of 33" },
    { file: "assets/book-pages/page-002.png", alt: "Original portfolio page 2 of 33" },
    { file: "assets/book-pages/page-003.png", alt: "Original portfolio page 3 of 33" },
    { file: "assets/book-pages/page-004.png", alt: "Original portfolio page 4 of 33" },
    { file: "assets/book-pages/page-005.png", alt: "Original portfolio page 5 of 33" },
    { file: "assets/book-pages/page-006.png", alt: "Original portfolio page 6 of 33" },
    { file: "assets/book-pages/page-007.png", alt: "Original portfolio page 7 of 33" },
    { file: "assets/book-pages/page-008.png", alt: "Original portfolio page 8 of 33" },
    { file: "assets/book-pages/page-009.png", alt: "Original portfolio page 9 of 33" },
    { file: "assets/book-pages/page-010.png", alt: "Original portfolio page 10 of 33" },
    { file: "assets/book-pages/page-011.png", alt: "Original portfolio page 11 of 33" },
    { file: "assets/book-pages/page-012.png", alt: "Original portfolio page 12 of 33" },
    { file: "assets/book-pages/page-013.png", alt: "Original portfolio page 13 of 33" },
    { file: "assets/book-pages/page-014.png", alt: "Original portfolio page 14 of 33" },
    { file: "assets/book-pages/page-015.png", alt: "Original portfolio page 15 of 33" },
    { file: "assets/book-pages/page-016.png", alt: "Original portfolio page 16 of 33" },
    { file: "assets/book-pages/page-017.png", alt: "Original portfolio page 17 of 33" },
    { file: "assets/book-pages/page-018.png", alt: "Original portfolio page 18 of 33" },
    { file: "assets/book-pages/page-019.png", alt: "Original portfolio page 19 of 33" },
    { file: "assets/book-pages/page-020.png", alt: "Original portfolio page 20 of 33" },
    { file: "assets/book-pages/page-021.png", alt: "Original portfolio page 21 of 33" },
    { file: "assets/book-pages/page-022.png", alt: "Original portfolio page 22 of 33" },
    { file: "assets/book-pages/page-023.png", alt: "Original portfolio page 23 of 33" },
    { file: "assets/book-pages/page-024.png", alt: "Original portfolio page 24 of 33" },
    { file: "assets/book-pages/page-025.png", alt: "Original portfolio page 25 of 33" },
    { file: "assets/book-pages-hq/page-026.png", alt: "Original portfolio page 26 of 33" },
    { file: "assets/book-pages-hq/page-027.png", alt: "Original portfolio page 27 of 33" },
    { file: "assets/book-pages-hq/page-028.png", alt: "Original portfolio page 28 of 33" },
    { file: "assets/book-pages-hq/page-029.png", alt: "Original portfolio page 29 of 33" },
    { file: "assets/book-pages-hq/page-030.png", alt: "Original portfolio page 30 of 33" },
    { file: "assets/book-pages-hq/page-031.png", alt: "Original portfolio page 31 of 33" },
    { file: "assets/book-pages-hq/page-032.png", alt: "Original portfolio page 32 of 33" },
    { file: "assets/book-pages-hq/page-033.png", alt: "Original portfolio page 33 of 33" }
  ]
};

const app = document.querySelector("#app");
const pageStatus = document.querySelector("#page-status");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "'": "&#039;",
  "\"": "&quot;"
}[character]));

const imagePage = (sheet, side) => `<article class="sheet-page ${side}" aria-label="${escapeHTML(sheet.alt)}"><img src="${escapeHTML(sheet.file)}" alt="${escapeHTML(sheet.alt)}" loading="lazy" decoding="async"></article>`;

const endPage = (side) => `<article class="sheet-page ${side} endpaper" aria-label="Endpaper"><span>${escapeHTML(DATA.labels.end)}</span></article>`;

const makeLeaves = () => {
  const leaves = [];
  for (let pageIndex = 0; pageIndex < DATA.pages.length; pageIndex += 2) {
    leaves.push({
      front: DATA.pages[pageIndex],
      back: DATA.pages[pageIndex + 1] || null
    });
  }
  return leaves;
};

const leavesData = makeLeaves();

const renderApp = () => {
  app.innerHTML = `<main class="scene" id="scene"><header class="topbar"><a class="brand" href="#book" aria-label="${escapeHTML(DATA.name)} portfolio">${escapeHTML(DATA.brand)}</a><a class="contact-button" href="mailto:${escapeHTML(DATA.email)}">${escapeHTML(DATA.labels.contact)}</a></header><section class="intro-panel" aria-label="Portfolio introduction"><p class="intro-kicker">${escapeHTML(DATA.intro.eyebrow)}</p><h1>${escapeHTML(DATA.intro.title)} <em>${escapeHTML(DATA.intro.accent)}</em></h1><p>${escapeHTML(DATA.intro.helper)}</p></section><div class="sheet-count">A1 landscape<br>${DATA.pages.length} original pages</div><section class="book-area" id="book-area" aria-label="Interactive A1 portfolio book"><div class="book is-closed" id="book">${leavesData.map((leaf, index) => `<div class="leaf" data-leaf="${index}">${imagePage(leaf.front, "front")}${leaf.back ? imagePage(leaf.back, "back") : endPage("back")}</div>`).join("")}</div></section><nav class="dock" aria-label="Portfolio page controls"><button id="previous" type="button" aria-label="${escapeHTML(DATA.labels.previous)}">←</button><span class="page-label" id="page-label"></span><button id="next" type="button" aria-label="${escapeHTML(DATA.labels.next)}">→</button></nav></main>`;
};

renderApp();

document.title = `${DATA.name} — ${DATA.role}`;
document.querySelector('meta[name="description"]').setAttribute("content", DATA.metaDescription);
document.querySelector('meta[property="og:title"]').setAttribute("content", `${DATA.name} — ${DATA.role}`);
document.querySelector('meta[property="og:description"]').setAttribute("content", DATA.metaDescription);
document.querySelector('meta[property="og:site_name"]').setAttribute("content", DATA.name);

const scene = document.querySelector("#scene");
const book = document.querySelector("#book");
const bookArea = document.querySelector("#book-area");
const leaves = [...document.querySelectorAll(".leaf")];
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const pageLabel = document.querySelector("#page-label");
const finalLeaf = leaves.length - 1;
let isOpen = false;
let currentLeaf = 0;
let isTurning = false;
let swipeStart = null;
let suppressClick = false;
let wheelLocked = false;

const pageRange = () => {
  const leftPage = currentLeaf * 2;
  const rightPage = leftPage + 1;
  return `${DATA.labels.pages} ${leftPage}–${rightPage} / ${DATA.pages.length}`;
};

const stackLeaves = () => {
  leaves.forEach((leaf, index) => {
    const turned = isOpen && index < currentLeaf;
    leaf.classList.toggle("is-turned", turned);
    leaf.style.zIndex = String(turned ? index + 1 : leaves.length - index);
  });
};

const refreshBook = (announce = false) => {
  book.classList.toggle("is-closed", !isOpen);
  book.classList.toggle("is-open", isOpen);
  scene.classList.toggle("is-open", isOpen);
  stackLeaves();
  previousButton.disabled = !isOpen;
  nextButton.disabled = !isOpen || currentLeaf >= finalLeaf;
  pageLabel.textContent = isOpen ? pageRange() : DATA.labels.open;
  if (announce) pageStatus.textContent = isOpen ? pageRange() : DATA.labels.open;
};

const finishTurn = (flippingLeaf) => {
  window.setTimeout(() => {
    flippingLeaf?.classList.remove("is-flipping");
    stackLeaves();
    isTurning = false;
  }, reduceMotion.matches ? 1 : 940);
};

const openBook = () => {
  if (isTurning || isOpen) return;
  isTurning = true;
  isOpen = true;
  currentLeaf = 1;
  const coverLeaf = leaves[0];
  coverLeaf.classList.add("is-flipping");
  refreshBook(true);
  finishTurn(coverLeaf);
};

const closeBook = () => {
  if (isTurning || !isOpen) return;
  isTurning = true;
  isOpen = false;
  currentLeaf = 0;
  const coverLeaf = leaves[0];
  coverLeaf.classList.add("is-flipping");
  refreshBook(true);
  finishTurn(coverLeaf);
};

const turn = (direction) => {
  if (isTurning) return;
  if (!isOpen && direction > 0) {
    openBook();
    return;
  }
  if (!isOpen) return;
  if (direction < 0 && currentLeaf <= 1) {
    closeBook();
    return;
  }
  if (direction > 0 && currentLeaf >= finalLeaf) return;
  isTurning = true;
  const flippingLeaf = direction > 0 ? leaves[currentLeaf] : leaves[currentLeaf - 1];
  flippingLeaf.classList.add("is-flipping");
  currentLeaf += direction;
  refreshBook(true);
  finishTurn(flippingLeaf);
};

previousButton.addEventListener("click", () => turn(-1));
nextButton.addEventListener("click", () => turn(1));

bookArea.addEventListener("click", (event) => {
  if (suppressClick) return;
  if (!isOpen) {
    turn(1);
    return;
  }
  const bounds = book.getBoundingClientRect();
  turn(event.clientX < bounds.left + bounds.width / 2 ? -1 : 1);
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (["ArrowRight", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    turn(1);
  }
  if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    turn(-1);
  }
});

bookArea.addEventListener("pointerdown", (event) => {
  swipeStart = { x: event.clientX, y: event.clientY };
});

bookArea.addEventListener("pointerup", (event) => {
  if (!swipeStart) return;
  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(deltaX) > 46 && Math.abs(deltaX) > Math.abs(deltaY)) {
    suppressClick = true;
    turn(deltaX < 0 ? 1 : -1);
    window.setTimeout(() => { suppressClick = false; }, 120);
  }
});

bookArea.addEventListener("pointercancel", () => { swipeStart = null; });

window.addEventListener("wheel", (event) => {
  if (wheelLocked || Math.abs(event.deltaY) < 8) return;
  event.preventDefault();
  wheelLocked = true;
  turn(event.deltaY > 0 ? 1 : -1);
  window.setTimeout(() => { wheelLocked = false; }, reduceMotion.matches ? 1 : 760);
}, { passive: false });

scene.addEventListener("pointermove", (event) => {
  if (event.pointerType && event.pointerType !== "mouse") return;
  const x = (event.clientX / window.innerWidth - .5) * 8;
  const y = (event.clientY / window.innerHeight - .5) * 6;
  scene.style.setProperty("--parallax-x", `${x}px`);
  scene.style.setProperty("--parallax-y", `${y}px`);
});

scene.addEventListener("pointerleave", () => {
  scene.style.setProperty("--parallax-x", "0px");
  scene.style.setProperty("--parallax-y", "0px");
});

refreshBook();
