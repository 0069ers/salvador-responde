const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");

// Abre/fecha menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("ativo");
  navLinks.classList.toggle("ativo");
  overlay.classList.toggle("ativo");
});

// Fecha o menu clicando fora
overlay.addEventListener("click", () => {
  hamburger.classList.remove("ativo");
  navLinks.classList.remove("ativo");
  overlay.classList.remove("ativo");
});

// Fecha com tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hamburger.classList.remove("ativo");
    navLinks.classList.remove("ativo");
    overlay.classList.remove("ativo");
  }
});

// Submenus no modo mobile
document.querySelectorAll(".dropdown .dropbtn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const parent = btn.parentElement;
      parent.classList.toggle("ativo");
    }
  });
});
