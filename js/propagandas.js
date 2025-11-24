const slides = document.querySelectorAll(".slide");
const btnAvancar = document.getElementById("avancar");
const btnVoltar = document.getElementById("voltar");
let indice = 0;

function mostrarSlide(n) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("ativo", i === n);
  });
}

btnAvancar.addEventListener("click", () => {
  indice = (indice + 1) % slides.length;
  mostrarSlide(indice);
});

btnVoltar.addEventListener("click", () => {
  indice = (indice - 1 + slides.length) % slides.length;
  mostrarSlide(indice);
});

// Auto-play automático a cada 5s
setInterval(() => {
  indice = (indice + 1) % slides.length;
  mostrarSlide(indice);
}, 5000);
