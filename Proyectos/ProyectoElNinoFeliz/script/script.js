/*******************************************************************************************/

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

// Volver arriba
btnScrollTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

/*******************************************************************************************/



/*******************************************************************************************/

/* Adaptacion para moviles */
document.addEventListener("DOMContentLoaded", () => {

    const menuMovil = document.querySelector(".menu-movil");

    const footerDesplegables = document.querySelectorAll(".footer-desplegable");
    const anchoMovil = window.matchMedia("(max-width: 650px)");

    // Funcion para cambiar el estado
    function adaptarMenus(esMovil) {

        // Activar el menu de movil
        if (menuMovil) {
            menuMovil.open = !esMovil;
        }

        // Cambiar los desplegables
        footerDesplegables.forEach(menu => {
            menu.open = !esMovil;
        });

    }

    // Inicial
    adaptarMenus(anchoMovil.matches);

    // Cambiar el estado
    anchoMovil.addEventListener("change", (evento) => {
        adaptarMenus(evento.matches);
    });

});

/*******************************************************************************************/