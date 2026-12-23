// Mobile Navigation

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu after selecting a link

const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Page Turn Navigation

const pageLinks = document.querySelectorAll('.nav-links a, .hero-button');

pageLinks.forEach(link => {
  link.addEventListener('click', function(event) {
    const targetId = this.getAttribute('href');

    if (!targetId || !targetId.startsWith('#')) return;

    const targetSection = document.querySelector(targetId);

    if (!targetSection) return;

    event.preventDefault();

    targetSection.scrollIntoView({
      behavior: 'instant',
      block: 'start'
    });

    targetSection.classList.remove('page-turn-enter');

    void targetSection.offsetWidth;

    targetSection.classList.add('page-turn-enter');
  });
});
