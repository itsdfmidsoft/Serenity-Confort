/* =========================================
   VARIABLES GLOBALES
========================================= */

const loginForm = document.querySelector(".login-form");

const correo = document.getElementById("correo");
const password = document.getElementById("password");

const togglePasswordBtn = document.querySelector(".toggle-password");

const submitBtn = document.querySelector(".submit-btn");

/*=========================================
  FUNCIONES DE INTERFAZ AUXILIARES
=========================================*/

function mostrarError(input, mensaje) {

    const wrapper = input.parentElement;

    const grupo = wrapper.parentElement;

    const small =
        grupo.querySelector(".error-message");

    wrapper.classList.remove("success");
    wrapper.classList.add("error");

    small.textContent = mensaje;
    small.classList.add("show");

}

function limpiarError(input) {

    const wrapper = input.parentElement;

    const grupo = wrapper.parentElement;

    const small =
        grupo.querySelector(".error-message");

    wrapper.classList.remove("error");
    wrapper.classList.add("success");

    small.textContent = "";
    small.classList.remove("show");

}

function reiniciarEstado(input) {

    const wrapper = input.parentElement;

    const grupo = wrapper.parentElement;

    const small =
        grupo.querySelector(".error-message");

    wrapper.classList.remove("error");
    wrapper.classList.remove("success");

    small.textContent = "";
    small.classList.remove("show");

}

/*=========================================
  VALIDACIONES
=========================================*/

function validarCorreo() {

    const valor =
        correo.value
            .trim()
            .toLowerCase();

    if (valor === "") {

        mostrarError(

            correo,

            "Ingresa tu correo electrónico."

        );

        return false;

    }

    const expresion =
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!expresion.test(valor)) {

        mostrarError(

            correo,

            "Ingresa un correo electrónico válido."

        );

        return false;

    }

    correo.value = valor;

    limpiarError(correo);

    return true;

}

function validarPassword() {

    const valor = password.value;

    if (valor.trim() === "") {

        mostrarError(

            password,

            "Ingresa tu contraseña."

        );

        return false;

    }

    if (/\s/.test(valor)) {

        mostrarError(

            password,

            "La contraseña no puede contener espacios."

        );

        return false;

    }

    if (valor.length < 8) {

        mostrarError(

            password,

            "La contraseña no es válida."

        );

        return false;

    }

    limpiarError(password);

    return true;

}

/*=========================================
  INICIO DE SESIÓN
=========================================*/

function iniciarSesion(event) {

    event.preventDefault();

    submitBtn.disabled = true;

    submitBtn.textContent = "Iniciando sesión...";

    const formularioValido =

        validarCorreo() &&
        validarPassword();

    if (!formularioValido) {

        submitBtn.disabled = false;

        submitBtn.textContent = "Iniciar Sesión";

        return;

    }

    const usuarios = JSON.parse(

        localStorage.getItem("usuarios")

    ) || [];

    const usuario = usuarios.find(

        item =>

            item.correo ===

            correo.value.trim().toLowerCase()

    );

    if (!usuario) {

        mostrarError(

            correo,

            "No existe una cuenta registrada con este correo."

        );

        correo.focus();

        submitBtn.disabled = false;

        submitBtn.textContent = "Iniciar Sesión";

        return;

    }

    if (!usuario.activo) {

        mostrarError(

            correo,

            "Esta cuenta ha sido deshabilitada."

        );

        correo.focus();

        submitBtn.disabled = false;

        submitBtn.textContent = "Iniciar Sesión";

        return;

    }

    if (usuario.password !== password.value.trim()) {

        mostrarError(

            password,

            "La contraseña es incorrecta."

        );

        password.focus();
        password.select();

        submitBtn.disabled = false;

        submitBtn.textContent = "Iniciar Sesión";

        return;

    }

    /*=========================================
        ACTUALIZAR ÚLTIMO ACCESO
    =========================================*/

    usuario.ultimoAcceso =
        new Date().toISOString();

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    /*=========================================
        CREAR SESIÓN ACTIVA
    =========================================*/

    localStorage.setItem(
        "sesionActiva",
        JSON.stringify({

            id: usuario.id,

            rol: usuario.rol,

            nombre: usuario.nombre,

            correo: usuario.correo,

            fechaInicio: usuario.ultimoAcceso

        })
    );

    loginForm.reset();

    reiniciarEstado(correo);
    reiniciarEstado(password);

    mostrarToastLogin();

    setTimeout(() => {

        window.location.href = "SerenityPlaces.html";

    }, 2200);

}

function mostrarToastLogin() {

    const toast =
        document.getElementById("toastSuccess");

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

/* =========================================
   MOSTRAR / OCULTAR CONTRASEÑA
========================================= */

document
    .querySelectorAll(".toggle-password")
    .forEach(button => {

        button.addEventListener("click", () => {

            const input = document.getElementById(
                button.dataset.target
            );

            if (input.type === "password") {

                input.type = "text";

                button.innerHTML =
                    '<i data-lucide="eye-off"></i>';

            } else {

                input.type = "password";

                button.innerHTML =
                    '<i data-lucide="eye"></i>';

            }

            lucide.createIcons();

        });

    });

/* =========================================
   VERIFICAR SESIÓN ACTIVA
========================================= */

function verificarSesionActiva() {

    const sesion = JSON.parse(

        localStorage.getItem("sesionActiva")

    );

    if (

        !sesion ||

        !sesion.id ||

        !sesion.correo

    ) return;

    window.location.href = "SerenityPlaces.html";

}

verificarSesionActiva();

/* =========================================
   EVENTOS
========================================= */

correo.addEventListener("input", () => {

    correo.value =
        correo.value.replace(/\s/g, "");

    reiniciarEstado(correo);

});

correo.addEventListener("blur", validarCorreo);

password.addEventListener("input", () => {

    reiniciarEstado(password);

});

password.addEventListener("blur", validarPassword);

loginForm.addEventListener(
    "submit",
    iniciarSesion
);