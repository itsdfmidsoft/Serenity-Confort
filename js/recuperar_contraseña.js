/*=========================================
  VARIABLES GLOBALES
=========================================*/
const recoveryForm = document.getElementById("recoveryForm");

const correo = document.getElementById("correo");
const stepEmail = document.getElementById("stepEmail");

const recoveryTitle = document.querySelector(".recovery-header h2");

const recoveryDescription = document.querySelector(".recovery-header p");

const submitBtn = document.getElementById("submitBtn");

const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

/*=========================================
  CONTROL DEL FLUJO
=========================================*/

let recoveryUser = null;

let currentStep = 1;

/*=========================================
  FUNCIONES DE INTERFAZ AUXILIARES
=========================================*/

function mostrarError(input, mensaje) {

    const wrapper = input.parentElement;

    const formField = input.closest(".form-field");

    if (!formField) return;

    const small = formField.querySelector(".error-message");

    if (!small) return;

    wrapper.classList.add("error");

    small.textContent = mensaje;
    small.classList.add("show");

}

function limpiarError(input) {

    const wrapper = input.parentElement;

    const formField = input.closest(".form-field");

    if (!formField) return;

    const small = formField.querySelector(".error-message");

    if (!small) return;

    wrapper.classList.remove("error");

    small.textContent = "";
    small.classList.remove("show");

}

function reiniciarEstado(input) {

    const wrapper = input.parentElement;

    const formField = input.closest(".form-field");

    if (!formField) return;

    const small = formField.querySelector(".error-message");

    if (!small) return;

    wrapper.classList.remove("error");

    small.textContent = "";
    small.classList.remove("show");

}

/*=========================================
  VALIDAR CORREO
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

/*=========================================
  VALIDAR NUEVA CONTRASEÑA
=========================================*/

function validarNuevaPassword() {

    const valor = newPassword.value;

    if (valor.trim() === "") {

        mostrarError(

            newPassword,

            "Ingresa una nueva contraseña."

        );

        return false;

    }

    if (/\s/.test(valor)) {

        mostrarError(

            newPassword,

            "La contraseña no puede contener espacios."

        );

        return false;

    }

    if (valor.length < 8) {

        mostrarError(

            newPassword,

            "La contraseña debe tener al menos 8 caracteres."

        );

        return false;

    }

    limpiarError(newPassword);

    return true;

}

/*=========================================
  CONFIRMAR CONTRASEÑA
=========================================*/

function validarConfirmacion() {

    if (confirmPassword.value.trim() === "") {

        mostrarError(

            confirmPassword,

            "Confirma tu contraseña."

        );

        return false;

    }

    if (confirmPassword.value !== newPassword.value) {

        mostrarError(

            confirmPassword,

            "Las contraseñas no coinciden."

        );

        return false;

    }

    limpiarError(confirmPassword);

    return true;

}

/*=========================================
  BUSCAR USUARIO
=========================================*/

function verificarCorreoRegistrado() {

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

        return false;

    }

    if (!usuario.activo) {

        mostrarError(

            correo,

            "Esta cuenta se encuentra deshabilitada."

        );

        return false;

    }

    recoveryUser = usuario;

    mostrarPasoPassword();

    return true;

}

/*=========================================
  MOSTRAR PASO DE CONTRASEÑA
=========================================*/

function mostrarPasoPassword() {

    currentStep = 2;

    stepEmail.classList.add("hidden-step");

    stepPassword.classList.remove("hidden-step");

    recoveryTitle.textContent =
        "Crea una nueva contraseña";

    recoveryDescription.textContent =
        "La contraseña debe tener mínimo 8 caracteres y no contener espacios.";

    newPassword.focus();

}

/*=========================================
  RECUPERAR CONTRASEÑA
=========================================*/

function recuperarContraseña(event) {

    event.preventDefault();

    if (currentStep === 1) {

        if (!validarCorreo()) return;

        verificarCorreoRegistrado();

        return;

    }

    if (!validarNuevaPassword()) return;

    if (!validarConfirmacion()) return;

    recoveryUser.password = newPassword.value.trim();

    const usuarios = JSON.parse(

        localStorage.getItem("usuarios")

    ) || [];

    const indice = usuarios.findIndex(

        item => item.id === recoveryUser.id

    );

    usuarios[indice] = recoveryUser;

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    mostrarToastRecovery();

    setTimeout(() => {

        window.location.href = "Login.html";

    }, 2200);

}

/*=========================================
  TOAST DE RECUPERACIÓN EXITOSA
=========================================*/

function mostrarToastRecovery() {

    const toast =
        document.getElementById("toastRecovery");

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

/*=========================================
  MOSTRAR / OCULTAR CONTRASEÑA
=========================================*/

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

/*=========================================
  EVENTOS
=========================================*/

recoveryForm.addEventListener(
    "submit",
    recuperarContraseña
);