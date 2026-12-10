/* Arrow up */
const btnScrollTop = document.getElementById('btn-scroll-top');

// Detectar desplazamiento
window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {
        btnScrollTop.classList.add('visible');
    } else {
        btnScrollTop.classList.remove('visible');
    }

});

// Volver arriba suavemente
btnScrollTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


/* Carrusel */

const diapositivas = document.querySelectorAll(".diapositiva");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const indicadores = document.getElementById("indicadores");
const carrusel = document.getElementById("carrusel-contenido");

let posicion = 0;
let intervalo;


diapositivas.forEach((diapositiva, indice) => {

    const indicador = document.createElement("button");

    indicador.classList.add("indicador");
    indicador.setAttribute("aria-label", "Ir a la imagen " + (indice + 1));

    indicador.addEventListener("click", () => {
        mostrarDiapositiva(indice);
        reiniciarCarrusel();
    });

    indicadores.appendChild(indicador);

});


const botonesIndicadores = document.querySelectorAll(".indicador");


function mostrarDiapositiva(indice) {

    diapositivas[posicion].classList.remove("activa");
    botonesIndicadores[posicion].classList.remove("activo");

    posicion = indice;

    diapositivas[posicion].classList.add("activa");
    botonesIndicadores[posicion].classList.add("activo");

}


function siguienteImagen() {

    let nuevaPosicion = (posicion + 1) % diapositivas.length;

    mostrarDiapositiva(nuevaPosicion);

}


function anteriorImagen() {

    let nuevaPosicion = (posicion - 1 + diapositivas.length) % diapositivas.length;

    mostrarDiapositiva(nuevaPosicion);

}


function iniciarCarrusel() {

    intervalo = setInterval(siguienteImagen, 4000);

}


function reiniciarCarrusel() {

    clearInterval(intervalo);
    iniciarCarrusel();

}


siguiente.addEventListener("click", () => {
    siguienteImagen();
    reiniciarCarrusel();
});

anterior.addEventListener("click", () => {
    anteriorImagen();
    reiniciarCarrusel();
});


carrusel.addEventListener("mouseenter", () => {
    clearInterval(intervalo);
});


carrusel.addEventListener("mouseleave", iniciarCarrusel);


mostrarDiapositiva(0);
iniciarCarrusel();






// Adaptación de menús para móviles
document.addEventListener("DOMContentLoaded", () => {

    const menuMovil = document.querySelector(".menu-movil");
    const footerDesplegables = document.querySelectorAll(".footer-desplegable");
    const anchoMovil = window.matchMedia("(max-width: 650px)");

    function adaptarMenus(esMovil) {

        if (menuMovil) {
            menuMovil.open = !esMovil;
        }

        footerDesplegables.forEach(menu => {
            menu.open = !esMovil;
        });

    }

    // Establecer el estado inicial
    adaptarMenus(anchoMovil.matches);

    // Cambiar el estado solamente al cruzar el breakpoint
    anchoMovil.addEventListener("change", (evento) => {
        adaptarMenus(evento.matches);
    });

});