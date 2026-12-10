/*******************************************************************************************/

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

// Cambiamos de diapositiva
function mostrarDiapositiva(indice) {

    diapositivas[posicion].classList.remove("activa");
    botonesIndicadores[posicion].classList.remove("activo");

    posicion = indice;

    diapositivas[posicion].classList.add("activa");
    botonesIndicadores[posicion].classList.add("activo");

}

// Calculamos la siguiente diapositiva en funcion de la cantidad
function siguienteImagen() {

    let nuevaPosicion = (posicion + 1) % diapositivas.length;

    mostrarDiapositiva(nuevaPosicion);

}

// Calculamos la anterior diapositiva en funcion de la cantidad
function anteriorImagen() {

    let nuevaPosicion = (posicion - 1 + diapositivas.length) % diapositivas.length;

    mostrarDiapositiva(nuevaPosicion);

}

// Iniciamos contador para cambiar automaticamente
function iniciarCarrusel() {

    intervalo = setInterval(siguienteImagen, 4000);

}

// Reiniciamos los contadores
function reiniciarCarrusel() {

    clearInterval(intervalo);
    iniciarCarrusel();

}

// Asociamos la funcion para el boton
siguiente.addEventListener("click", () => {
    siguienteImagen();
    reiniciarCarrusel();
});

// Asociamos la funcion para el boton
anterior.addEventListener("click", () => {
    anteriorImagen();
    reiniciarCarrusel();
});

// Fijo con el raton encima
carrusel.addEventListener("mouseenter", () => {
    clearInterval(intervalo);
});

// Normal cuando quitamos el raton
carrusel.addEventListener("mouseleave", iniciarCarrusel);

// Iniciamos el Carrusel
mostrarDiapositiva(0);
iniciarCarrusel();

/*******************************************************************************************/