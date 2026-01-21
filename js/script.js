/* Mostrar/Ocultar reseña Larga/Corta */

const btn = document.getElementById('btnVerMas');
const reseñaTexto = document.getElementById('reseña-texto');

const reseñaCorta = "Withered Ascension es una banda bogotana formada en 2024 que representa el renacer del metalcore de los 2000s, fusionando riffs agresivos, breakdowns contundentes, melodias memorables y sutiles elementos electrónicos. Integrada por musicos entre los 18 y 25 años, la banda concentra toda la energía de una nueva generación que apuesta por una propuesta fresca y arriesgada dentro de la escena pesada local. Su enfoque está en el performance en vivo, con una puesta en escena influenciada por el crabcore y el headbang sincronizado, diseñada para encender el mosh pit y mantener al publico en constante movimiento.";

const reseñaLarga = `
Withered Ascension es una banda bogotana formada en 2024 que representa el renacer del metalcore de los 2000s, fusionando la crudeza del metal moderno con melodías memorables, coros contundentes y sutiles elementos electrónicos que amplifican su identidad sonora.
Con integrantes entre los 18 y 25 años, la banda concentra la energía de una nueva generación que no teme experimentar ni romper esquemas dentro de la escena pesada local. Su propuesta combina riffs agresivos, breakdowns demoledores y atmósferas envolventes, logrando un equilibrio entre brutalidad y emoción que conecta de inmediato con el público.
La experiencia en vivo es el eje central de Withered Ascensión. Su puesta en escena está fuertemente influenciada por el crabcore y el headbang sincronizado, creando un espectáculo visual y sonoro diseñado para encender el mosh pit y mantener a la audiencia en constante movimiento.
Withered Ascensión no solo busca tocar metal, sino hacer sentir y vivir el metal, posicionándose como una propuesta fresca, arriesgada y auténtica dentro del circuito de festivales y eventos de música extrema.
`;

let mostrandoLarga = false;

btn.addEventListener('click', () => {
    if(mostrandoLarga){
        reseñaTexto.textContent = reseñaCorta;
        btn.textContent = "Ver más";
    } else {
        reseñaTexto.textContent = reseñaLarga;
        btn.textContent = "Ver menos";
    }
    mostrandoLarga = !mostrandoLarga;
});

/* Modal Galeria de imagenes */ 

const galeria = document.querySelectorAll('.imgGaleria');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');
const memberName = document.getElementById('memberName');
const memberRole = document.getElementById('memberRole');

galeria.forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = "flex";
        modalImg.src = img.src;

        memberName.textContent = img.dataset.name;
        memberRole.textContent = img.dataset.role;

        document.body.style.overflow = "hidden";
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.querySelector(".close");

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  });
});

modal.addEventListener('click', (e)=>{
    if (e.target === modal){
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
});

document.addEventListener("keydown", (event) =>{
    if(event.key === "Escape" && modal.style.display === "flex"){
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
})
