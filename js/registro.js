/*=========================================
    VARIABLES GLOBALESS
=========================================*/

const registroForm = document.querySelector(".registro-form");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const check = document.getElementById("check");


const passwordFeedback = document.querySelector(".password-feedback");
const strengthFill = document.querySelector(".strength-fill");
const strengthText = document.querySelector(".strength-text");

const submitBtn = document.querySelector(".submit-btn");
const googleBtn = document.querySelector(".google-btn");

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

function mostrarAdvertencia(input, mensaje) {

    const grupo = input.closest(".input-group");

    const warning = grupo.querySelector(".warning-message");

    if (!warning) return;

    warning.textContent = mensaje;
    warning.classList.add("show");

}

function limpiarAdvertencia(input) {

    const grupo = input.closest(".input-group");

    const warning = grupo.querySelector(".warning-message");

    if (!warning) return;

    warning.textContent = "";
    warning.classList.remove("show");

}

function mostrarToastRegistro() {

    const toast = document.getElementById("toastSuccess");

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

function enfocarPrimerError() {

    const primerError = document.querySelector(
        ".input-wrapper.error input"
    );

    if (!primerError) return;

    primerError.scrollIntoView({

        behavior: "smooth",
        block: "center"

    });

    primerError.focus({
        preventScroll: true
    });

}

/*=========================================
  VALIDACIONES
=========================================*/

function validarNombre() {

    const valor = nombre.value.trim();

    if (valor === "") {

        mostrarError(
            nombre,
            "Ingresa tu nombre completo."
        );

        return false;

    }

    const expresion =
        /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü' -]+$/;

    if (!expresion.test(valor)) {

        mostrarError(
            nombre,
            "Solo se permiten letras, espacios, guiones y apóstrofes."
        );

        return false;

    }

    const palabras = valor.split(/\s+/);

    const conectores = [
        "de",
        "del",
        "la",
        "las",
        "los",
        "van",
        "von",
        "da",
        "dos",
        "do",
        "der"
    ];

    const palabrasPrincipales = palabras.filter(

        palabra =>

            !conectores.includes(

                palabra.toLowerCase()

            )

    );

    // Debe tener entre nombre y máximo dos apellidos

    if (

        palabrasPrincipales.length < 2 ||

        palabrasPrincipales.length > 4

    ) {

        mostrarError(

            nombre,

            "Ingresa entre nombre y hasta dos apellidos."

        );

        return false;

    }

    // Evitar palabras repetidas consecutivamente

    for (

        let i = 1;

        i < palabrasPrincipales.length;

        i++

    ) {

        if (

            palabrasPrincipales[i].toLowerCase() ===

            palabrasPrincipales[i - 1].toLowerCase()

        ) {

            mostrarError(

                nombre,

                "No repitas el mismo nombre o apellido."

            );

            return false;

        }

    }

    // Longitud mínima

    for (const palabra of palabrasPrincipales) {

        const partes = palabra.split("-");

        for (const parte of partes) {

            const limpio = parte.replace(/'/g, "");

            if (limpio.length < 2) {

                mostrarError(

                    nombre,

                    "Cada nombre o apellido debe tener mínimo 2 letras."

                );

                return false;

            }

        }

    }

    // Normalizar el nombre

    const capitalizarSegmento = texto =>

        texto.charAt(0).toUpperCase() +
        texto.slice(1).toLowerCase();

    const nombreNormalizado = palabras.map((palabra, indice) => {

        const palabraMinuscula = palabra.toLowerCase();

        if (

            indice !== 0 &&

            conectores.includes(palabraMinuscula)

        ) {

            return palabraMinuscula;

        }

        return palabraMinuscula.replace(

            /(^|[-'])\p{L}/gu,

            coincidencia =>

                capitalizarSegmento(coincidencia)

        );

    }).join(" ");

    nombre.value = nombreNormalizado;

    // Advertencia (no bloquea)

    const ultimaPalabra =

        palabrasPrincipales[
        palabrasPrincipales.length - 1
        ];

    const longitudUltimaPalabra =

        ultimaPalabra
            .replace(/[-']/g, "")
            .length;

    if (longitudUltimaPalabra === 2) {

        mostrarAdvertencia(

            nombre,

            "¿Tu apellido está completo? Revísalo antes de continuar."

        );

    }
    else {

        limpiarAdvertencia(nombre);

    }

    limpiarError(nombre);

    return true;

}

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

    if (valor.length > 100) {

        mostrarError(

            correo,

            "El correo electrónico es demasiado largo."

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

    if (valor.includes("..")) {

        mostrarError(

            correo,

            "El correo electrónico no puede contener puntos consecutivos."

        );

        return false;

    }

    const usuario = valor.split("@")[0];

    if (

        usuario.startsWith(".") ||

        usuario.endsWith(".")

    ) {

        mostrarError(

            correo,

            "El correo electrónico no es válido."

        );

        return false;

    }

    correo.value = valor;

    limpiarError(correo);

    return true;

}

function validarPassword() {

    const valor = password.value;

    if (valor === "") {

        mostrarError(
            password,
            "Ingresa una contraseña."
        );

        return false;

    }

    // 1. No permitir espacios
    if (/\s/.test(valor)) {

        mostrarError(
            password,
            "La contraseña no puede contener espacios."
        );

        return false;

    }

    // 2. Longitud máxima (seguridad adicional)
    if (valor.length > 64) {

        mostrarError(
            password,
            "La contraseña es demasiado larga."
        );

        return false;

    }

    const cumpleLongitud = valor.length >= 8;
    const cumpleMayuscula = /[A-Z]/.test(valor);
    const cumpleMinuscula = /[a-z]/.test(valor);
    const cumpleNumero = /\d/.test(valor);
    const cumpleEspecial = /[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|`~]/.test(valor);

    const valorMinuscula = valor.toLowerCase();

    const contraseñasComunes = [

        "password",
        "password123",
        "qwerty",
        "qwerty123",
        "12345678",
        "123456789",
        "admin",
        "welcome"

    ];

    const datosPersonales = [

        nombre.value.trim().toLowerCase(),
        correo.value.split("@")[0].toLowerCase()

    ];

    const usaContraseñaComun =
        contraseñasComunes.some(

            comun =>

                valorMinuscula.includes(comun)

        );

    const usaDatoPersonal =

        datosPersonales.some(

            dato =>

                dato.length > 0 &&

                valorMinuscula.includes(dato)

        );

    actualizarFortalezaPassword(
        cumpleLongitud,
        cumpleMayuscula,
        cumpleMinuscula,
        cumpleNumero,
        cumpleEspecial
    );

    // 3. Contraseñas comunes
    if (usaContraseñaComun) {

        mostrarError(

            password,

            "Utiliza una contraseña menos común."

        );

        return false;

    }

    // 4. Datos personales
    if (usaDatoPersonal) {

        mostrarError(

            password,

            "No utilices tu nombre o correo en la contraseña."

        );

        return false;

    }

    // 5. Requisitos generales
    if (
        !cumpleLongitud ||
        !cumpleMayuscula ||
        !cumpleMinuscula ||
        !cumpleNumero ||
        !cumpleEspecial
    ) {

        mostrarError(
            password,
            "La contraseña no cumple todos los requisitos."
        );

        return false;

    }

    limpiarError(password);

    return true;

}

function actualizarFortalezaPassword(

    cumpleLongitud,
    cumpleMayuscula,
    cumpleMinuscula,
    cumpleNumero,
    cumpleEspecial

) {
    if (password.value.trim() === "") {

        passwordFeedback.classList.remove("show");

        strengthFill.style.width = "0%";

        strengthFill.style.background = "#e7e9f2";

        strengthText.textContent = "Seguridad: Muy débil";

        document
            .querySelectorAll(".password-rules li")
            .forEach(item => item.classList.remove("valid"));

        return;

    }

    passwordFeedback.classList.add("show");

    const reglas = [

        cumpleLongitud,
        cumpleMayuscula,
        cumpleMinuscula,
        cumpleNumero,
        cumpleEspecial

    ];

    const total = reglas.filter(Boolean).length;

    document
        .getElementById("rule-length")
        .classList.toggle("valid", cumpleLongitud);

    document
        .getElementById("rule-uppercase")
        .classList.toggle("valid", cumpleMayuscula);

    document
        .getElementById("rule-lowercase")
        .classList.toggle("valid", cumpleMinuscula);

    document
        .getElementById("rule-number")
        .classList.toggle("valid", cumpleNumero);

    document
        .getElementById("rule-special")
        .classList.toggle("valid", cumpleEspecial);

    let porcentaje = 0;

    let texto = "";

    let color = "";

    switch (total) {

        case 0:

        case 1:

            porcentaje = 20;
            texto = "Seguridad: Muy débil";
            color = "#ef4444";

            break;

        case 2:

            porcentaje = 40;
            texto = "Seguridad: Débil";
            color = "#f97316";

            break;

        case 3:

            porcentaje = 60;
            texto = "Seguridad: Media";
            color = "#facc15";

            break;

        case 4:

            porcentaje = 80;
            texto = "Seguridad: Buena";
            color = "#22c55e";

            break;

        case 5:

            porcentaje = 100;
            texto = "Seguridad: Fuerte";
            color = "#16a34a";

            break;

    }

    strengthFill.style.width = porcentaje + "%";

    strengthFill.style.background = color;

    strengthText.textContent = texto;

}

function validarConfirmacion() {

    const valor = confirmar.value;

    if (valor === "") {

        mostrarError(
            confirmar,
            "Confirma tu contraseña."
        );

        return false;

    }

    if (valor !== password.value) {

        mostrarError(
            confirmar,
            "Las contraseñas no coinciden."
        );

        return false;

    }

    limpiarError(confirmar);

    return true;

}

function validarTerminos() {

    if (!check.checked) {

        alert(
            "Debes aceptar los términos y condiciones para continuar."
        );

        return false;

    }

    return true;

}

/*=========================================
  REGISTRO
=========================================*/

function registrarUsuario(event) {

    event.preventDefault();

    submitBtn.disabled = true;

    submitBtn.textContent = "Creando cuenta...";

    const formularioValido =

        validarNombre() &&
        validarCorreo() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarTerminos();

    if (!formularioValido) {

        submitBtn.disabled = false;

        submitBtn.textContent = "Crear Cuenta";

        enfocarPrimerError();

        return;

    }

    const usuarios = JSON.parse(

        localStorage.getItem("usuarios")

    ) || [];

    const correoExiste = usuarios.some(usuario =>

        usuario.correo === correo.value.trim().toLowerCase()

    );

    if (correoExiste) {

        mostrarError(

            correo,

            "Este correo electrónico ya se encuentra registrado."

        );

        submitBtn.disabled = false;

        submitBtn.textContent = "Crear Cuenta";

        return;

    }

    const nuevoUsuario = {

        id: crypto.randomUUID(),

        nombre: nombre.value.trim(),

        correo: correo.value.trim().toLowerCase(),

        password: password.value, // TODO: En producción almacenar la contraseña cifrada.

        rol: "usuario",

        activo: true,

        fechaRegistro: new Date().toISOString()

    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem(

        "usuarios",

        JSON.stringify(usuarios)

    );

    registroForm.reset();

    strengthFill.style.width = "0%";

    strengthText.textContent = "Seguridad: Muy débil";

    strengthFill.style.background = "#e7e9f2";

    document
        .querySelectorAll(".password-rules li")
        .forEach(item => item.classList.remove("valid"));

    [
        nombre,
        correo,
        password,
        confirmar
    ].forEach(reiniciarEstado);

    mostrarToastRegistro();

    setTimeout(() => {

        window.location.href = "Login.html";

    }, 2200);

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

            }

            else {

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

nombre.addEventListener("input", () => {

    reiniciarEstado(nombre);

    limpiarAdvertencia(nombre);

});

nombre.addEventListener("blur", validarNombre);

correo.addEventListener("input", () => {

    correo.value =

        correo.value
            .replace(/\s/g, "");

    reiniciarEstado(correo);

});

correo.addEventListener("blur", validarCorreo);

password.addEventListener("input", () => {

    reiniciarEstado(password);

    const valor = password.value;

    actualizarFortalezaPassword(

        valor.length >= 8,
        /[A-Z]/.test(valor),
        /[a-z]/.test(valor),
        /\d/.test(valor),
        /[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|`~]/.test(valor)

    );

});

password.addEventListener("blur", validarPassword);

confirmar.addEventListener("input", () => {

    reiniciarEstado(confirmar);

    if (confirmar.value.length > 0) {

        validarConfirmacion();

    }

});

confirmar.addEventListener("blur", validarConfirmacion);

registroForm.addEventListener(
    "submit",
    registrarUsuario
);
