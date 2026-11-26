const carousel = document.querySelector(".carousel");
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".carousel-dot");
let currentSlide = 0;

function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");

  slides.forEach((slide, slideIndex) => {
    slide.setAttribute("aria-hidden", slideIndex !== currentSlide);
  });
}

document.querySelector(".carousel-previous").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.querySelector(".carousel-next").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

let timer = setInterval(() => showSlide(currentSlide + 1), 5000);

carousel.addEventListener("mouseenter", () => clearInterval(timer));
carousel.addEventListener("mouseleave", () => {
  timer = setInterval(() => showSlide(currentSlide + 1), 5000);
});
