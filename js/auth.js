function verificarSesion() {

    const sesion = JSON.parse(

        localStorage.getItem("sesionActiva")

    );

    if (sesion) return;

    window.location.replace("Login.html");

}

function cerrarSesion(event) {

    event.preventDefault();

    localStorage.removeItem("sesionActiva");

    window.location.replace("Login.html");

}

document.querySelectorAll(".logout").forEach(item => {

    item.addEventListener("click", cerrarSesion);

});