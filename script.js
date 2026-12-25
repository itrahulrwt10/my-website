/**
 * Interia website interactions
 * - Navigation menu on small screens
 * - Portfolio category filtering
 * - Project image lightbox
 * - Design philosophy quote carousel
 * - Demo-only contact form validation
 */

// 1. Mobile navigation
const menuButton = document.querySelector('#menuToggle');
const navigation = document.querySelector('#mainNav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

// 2. Portfolio filters
const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach(filter => filter.classList.remove('active'));
    button.classList.add('active');

    projectCards.forEach(card => {
      const matches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});

// 3. Project image preview modal
const modal = document.querySelector('#imageModal');
const modalImage = document.querySelector('#modalImage');
const modalCaption = document.querySelector('#modalCaption');
const closeModalButton = document.querySelector('#closeModal');
let lastFocusedButton = null;

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedButton) lastFocusedButton.focus();
}

projectCards.forEach(card => {
  const previewButton = card.querySelector('.project-preview');

  previewButton.addEventListener('click', () => {
    const image = previewButton.querySelector('img');
    lastFocusedButton = previewButton;
    modalImage.src = image.src;
    modalImage.alt = image.alt;
    modalCaption.textContent = card.querySelector('h3').textContent;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeModalButton.focus();
  });
});

closeModalButton.addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

// 4. Rotating design philosophy quotes (not client testimonials)
const quotes = [
  {
    text: "A beautiful space changes the way you feel every day. That's the kind of design we believe in.",
    author: 'The Interia design philosophy'
  },
  {
    text: "The most memorable rooms don't just look good. They feel as though they've always belonged to you.",
    author: 'A note from the studio'
  },
  {
    text: 'Thoughtful details, honest materials and a little magic make a house feel like home.',
    author: 'Our guiding idea'
  }
];

let quoteIndex = 0;
const quoteText = document.querySelector('#quoteText');
const quoteAuthor = document.querySelector('#quoteAuthor');

function showQuote(index) {
  quoteIndex = (index + quotes.length) % quotes.length;
  quoteText.textContent = quotes[quoteIndex].text;
  quoteAuthor.textContent = quotes[quoteIndex].author;
}

document.querySelector('#previousQuote').addEventListener('click', () => showQuote(quoteIndex - 1));
document.querySelector('#nextQuote').addEventListener('click', () => showQuote(quoteIndex + 1));

// 5. Contact form: validation demonstration only, no network request
const form = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.querySelector('#name');
  const email = document.querySelector('#email');
  const message = document.querySelector('#message');

  if (!name.value.trim() || !email.validity.valid || !message.value.trim()) {
    formStatus.textContent = 'Please enter your name, a valid email address and a project description.';
    return;
  }

  formStatus.textContent = 'Demo validated successfully. Nothing was sent. Connect a backend or form service to receive submissions.';
});
