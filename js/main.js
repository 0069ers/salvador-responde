// === EFEITO SANFONA DAS NOTÍCIAS (CORRIGIDO) ===
const noticias = document.querySelectorAll(".noticia");

noticias.forEach((noticia) => {
  noticia.addEventListener("click", () => {
    // Fecha todas as outras notícias antes de abrir a atual
    noticias.forEach((n) => {
      if (n !== noticia) n.classList.remove("ativo");
    });

    // Alterna a atual
    noticia.classList.toggle("ativo");
  });
});
