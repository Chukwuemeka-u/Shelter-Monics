// Random hero building slideshow

const heroSlides = document.querySelectorAll('.hero-slide');

let currentSlide = 0;

setInterval(() => {
  let nextSlide;

  do {
    nextSlide = Math.floor(Math.random() * heroSlides.length);
  } while (nextSlide === currentSlide);

  heroSlides[currentSlide].classList.remove('active');
  heroSlides[nextSlide].classList.add('active');

  currentSlide = nextSlide;

}, 4000);
