
// ==========================
// ANIMACIONES AL DESPLAZARSE
// ==========================

const elementos = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("active");
            observador.unobserve(entrada.target);
        }

    });

}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});


// ==========================
// MENÚ PARA CELULARES
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const abierto = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", abierto);
    menuToggle.textContent = abierto ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach((enlace) => {

    enlace.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// ==========================
// AMPLIAR FOTOGRAFÍAS
// ==========================

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox img");
const cerrar = document.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-item img").forEach((foto) => {

    foto.addEventListener("click", () => {

        lightboxImg.src = foto.src;
        lightboxImg.alt = foto.alt;

        lightbox.classList.add("show");
        lightbox.setAttribute("aria-hidden", "false");

    });

});

function cerrarLightbox() {

    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";

}

cerrar.addEventListener("click", cerrarLightbox);

lightbox.addEventListener("click", (evento) => {

    if (evento.target === lightbox) {
        cerrarLightbox();
    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        cerrarLightbox();
    }

});
