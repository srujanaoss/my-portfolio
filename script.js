const typingElement = document.getElementById('typing');
const backToTopButton = document.getElementById('backToTop');
const cursorGlow = document.getElementById('cursor-glow');
const pageLoader = document.getElementById('page-loader');
const contactForm = document.getElementById('contact-form');

const phrases = [
  'Building fast, responsive interfaces.',
  'Creating meaningful web experiences.',
  'Learning AI and modern software workflows.',
];
let phraseIndex = 0;
let charIndex = 0;
let typingForward = true;

function animateTyping() {
  const currentPhrase = phrases[phraseIndex];
  if (typingForward) {
    if (charIndex <= currentPhrase.length) {
      typingElement.textContent = currentPhrase.slice(0, charIndex);
      charIndex += 1;
      setTimeout(animateTyping, 80);
    } else {
      typingForward = false;
      setTimeout(animateTyping, 1300);
    }
  } else {
    if (charIndex >= 0) {
      typingElement.textContent = currentPhrase.slice(0, charIndex);
      charIndex -= 1;
      setTimeout(animateTyping, 45);
    } else {
      typingForward = true;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(animateTyping, 300);
    }
  }
}

function handleReveal(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}

function initReveal() {
  const observer = new IntersectionObserver(handleReveal, {
    root: null,
    threshold: 0.18,
  });
  document.querySelectorAll('.reveal').forEach((element) => {
    observer.observe(element);
  });
}

function initParticles() {
  const particleContainer = document.getElementById('particles');
  for (let i = 0; i < 24; i += 1) {
    const dot = document.createElement('span');
    const size = Math.random() * 16 + 10;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDuration = `${Math.random() * 14 + 12}s`;
    dot.style.animationDelay = `${Math.random() * -12}s`;
    dot.style.background = `radial-gradient(circle, rgba(99, 102, 241, 0.35), rgba(56, 189, 248, 0.08))`;
    particleContainer.appendChild(dot);
  }
}

function handleScroll() {
  if (window.scrollY > 320) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
}

function initCursor() {
  document.addEventListener('mousemove', (event) => {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

function initNavLinks() {
  document.querySelectorAll('.navbar .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });
}

function initContactForm() {
  if (!contactForm) return;
  const feedback = document.getElementById('form-feedback');
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = 'Thanks for reaching out! I will get back to you soon.';
    contactForm.reset();
    setTimeout(() => {
      feedback.textContent = '';
    }, 4200);
  });
}

window.addEventListener('load', () => {
  pageLoader.classList.add('hidden');
  setTimeout(() => {
    if (pageLoader.parentNode) pageLoader.parentNode.removeChild(pageLoader);
  }, 900);
  initParticles();
  initReveal();
  animateTyping();
  initCursor();
  initNavLinks();
  initContactForm();
});

window.addEventListener('scroll', handleScroll);

backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
