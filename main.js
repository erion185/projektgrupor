

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".arrow.right");
const prevBtn = document.querySelector(".arrow.left");
const slider = document.getElementById("pjesakryesoreslider");

const backgrounds = [
  "linear-gradient(rgba(53,51,51,0.5), rgba(53,51,51,0.5)), url('./carousel-bg-1 (1).jpg')",
  "linear-gradient(rgba(53,51,51,0.5), rgba(53,51,51,0.5)), url('./carousel-bg-2.jpg')"
];

let index = 0;

// inicial
slider.style.backgroundImage = backgrounds[index];

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[i].classList.add("active");
  slider.style.backgroundImage = backgrounds[i];
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});