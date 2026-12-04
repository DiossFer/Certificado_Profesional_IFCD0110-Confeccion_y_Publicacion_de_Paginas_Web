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