const enterBtn = document.querySelector('#enterBtn');
const statusText = document.querySelector('#statusText');

const messages = [
  'Alt er roligt i Vice',
  'Solnedgang klargjort',
  'Motorene er varme',
  'Kystveien er åpen'
];

enterBtn.addEventListener('click', () => {
  document.querySelector('#world').scrollIntoView({ behavior: 'smooth' });
});

let messageIndex = 0;
setInterval(() => {
  messageIndex = (messageIndex + 1) % messages.length;
  statusText.textContent = messages[messageIndex];
}, 2600);

const trailerCard = document.querySelector('#trailerCard');
const trailerModal = document.querySelector('#trailerModal');
const closeModal = document.querySelector('#closeModal');
const imageModal = document.querySelector('#imageModal');
const imageModalContent = document.querySelector('#imageModalContent');
const closeImageModal = document.querySelector('#closeImageModal');
const topbar = document.querySelector('.topbar');

function openTrailer() {
  trailerModal.classList.add('open');
  trailerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeModal.focus();
}

function closeTrailer() {
  trailerModal.classList.remove('open');
  trailerModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  trailerCard.focus();
}

trailerCard.addEventListener('click', openTrailer);
closeModal.addEventListener('click', closeTrailer);
trailerModal.addEventListener('click', (event) => {
  if (event.target === trailerModal) closeTrailer();
});

document.querySelectorAll('.capture').forEach((capture) => {
  capture.addEventListener('click', () => {
    imageModalContent.src = capture.dataset.full;
    imageModalContent.alt = capture.querySelector('span').textContent + ' Grand Theft Auto VI screenshot';
    imageModal.classList.add('open');
    imageModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeImageModal.focus();
  });
});

function closeImageViewer() {
  imageModal.classList.remove('open');
  imageModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  imageModalContent.src = '';
}

closeImageModal.addEventListener('click', closeImageViewer);
imageModal.addEventListener('click', (event) => {
  if (event.target === imageModal) closeImageViewer();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (trailerModal.classList.contains('open')) closeTrailer();
  if (imageModal.classList.contains('open')) closeImageViewer();
});

window.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const revealItems = document.querySelectorAll('.story-copy, .character, .campaign-card, .side-grid article, .world-card, .trailer-card, .feature-card, .vehicle-copy, .album-card, .capture, .edition-card, .news-grid article');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));
