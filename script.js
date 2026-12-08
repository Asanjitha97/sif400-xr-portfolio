// Theme toggle (Dark default matching asanjitha97.github.io/portfolio)
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('ipp1-theme');
if (savedTheme === 'light') {
  root.setAttribute('data-theme', 'light');
  if (themeBtn) themeBtn.textContent = 'Dark Mode';
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('ipp1-theme', 'dark');
      themeBtn.textContent = 'Light Mode';
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('ipp1-theme', 'light');
      themeBtn.textContent = 'Dark Mode';
    }
  });
}

// Print / Save PDF button
const printBtn = document.getElementById('printPdf');
if (printBtn) {
  printBtn.addEventListener('click', () => window.print());
}

// Sprint filter tabs
const filterBtns = document.querySelectorAll('.filter-btn');
const sprintBlocks = document.querySelectorAll('.sprint-block');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.getAttribute('data-sprint');
    sprintBlocks.forEach(block => {
      if (target === 'all' || block.getAttribute('data-sprint') === target) {
        block.classList.remove('hidden');
      } else {
        block.classList.add('hidden');
      }
    });
  });
});

// Evidence Lightbox with Previous / Next navigation
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxClose = document.getElementById('lightboxClose');

const evidenceCards = Array.from(document.querySelectorAll('.evidence-card'));
let currentIndex = 0;

function showEvidence(index) {
  if (!evidenceCards.length) return;
  currentIndex = (index + evidenceCards.length) % evidenceCards.length;
  const card = evidenceCards[currentIndex];
  const img = card.querySelector('img');
  const title = card.querySelector('strong');
  if (img && lightboxImg) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }
  if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
  if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${evidenceCards.length}`;
  if (lightbox) lightbox.classList.add('open');
}

evidenceCards.forEach((card, idx) => {
  card.addEventListener('click', () => showEvidence(idx));
});

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('open');
}

if (lightboxPrev) lightboxPrev.addEventListener('click', () => showEvidence(currentIndex - 1));
if (lightboxNext) lightboxNext.addEventListener('click', () => showEvidence(currentIndex + 1));
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', e => {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showEvidence(currentIndex - 1);
  if (e.key === 'ArrowRight') showEvidence(currentIndex + 1);
});
