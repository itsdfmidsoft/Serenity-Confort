/*=========================================*
  VARIABLES GLOBALES
===========================================*/

const profileAvatar = document.getElementById("profileAvatar");
const profileAvatarLarge = document.getElementById("profileAvatarLarge");

const profileName = document.getElementById("profileName");
const profileNameCard = document.getElementById("profileNameCard");

const profileRole = document.getElementById("profileRole");
const profileEmail = document.getElementById("profileEmail");

const adminPanel = document.getElementById("adminPanel");
const developerPanel = document.getElementById("developerPanel");


/*=========================================*
  SESIÓN ACTIVA
===========================================*/

const sesionActiva = JSON.parse(

  localStorage.getItem("sesionActiva")

);


/*=========================================*
  ROLES DISPONIBLES
===========================================*/

const roles = {

  usuario: "Usuario",

  admin: "Administrador",

  developer: "Desarrollador"

};


/*=========================================*
  ROLES DEL USUARIO
===========================================*/

const userRoles = [];

if (sesionActiva?.rol) {

  userRoles.push(sesionActiva.rol);

  // El desarrollador también tiene permisos
  // de administrador.

  if (sesionActiva.rol === "developer") {

    userRoles.push("admin");

  }

}


/*=========================================*
  CARGAR PERFIL
===========================================*/

function cargarPerfilUsuario() {

  if (!sesionActiva) return;

  // Nombre (Navbar)

  if (profileName) {

    profileName.textContent =

      sesionActiva.nombre;

  }

  // Nombre (Página Perfil)

  if (profileNameCard) {

    profileNameCard.textContent =

      sesionActiva.nombre;

  }

  // Correo

  if (profileEmail) {

    profileEmail.textContent =

      sesionActiva.correo;

  }

  // Rol

  if (profileRole) {

    profileRole.textContent =

      roles[sesionActiva.rol] || "Usuario";

  }

  // Iniciales

  const palabras =

    sesionActiva.nombre
      .trim()
      .split(/\s+/);

  let iniciales = "";

  if (palabras.length === 1) {

    iniciales =

      palabras[0][0];

  }

  else if (palabras.length === 2) {

    iniciales =

      palabras[0][0] +

      palabras[1][0];

  }

  else {

    // Primer nombre + último apellido

    iniciales =

      palabras[0][0] +

      palabras[palabras.length - 1][0];

  }

  iniciales =

    iniciales.toUpperCase();

  if (profileAvatar) {

    profileAvatar.textContent =

      iniciales;

  }

  if (profileAvatarLarge) {

    profileAvatarLarge.textContent =

      iniciales;

  }

}

/*=========================================*
  BADGES DE ROL
===========================================*/

const badges = document.querySelectorAll(".role-badge");

// Ocultar todos
badges.forEach(badge => {
  badge.classList.add("hidden");
});

// Mostrar únicamente los correspondientes al usuario
userRoles.forEach(role => {

  const badge = document.querySelector(`.role-badge.${role}`);

  if (badge) {
    badge.classList.remove("hidden");
  }

});


/*=========================================*
  MOSTRAR PANELES SEGÚN EL ROL
===========================================*/

function mostrarPaneles() {

  if (adminPanel) {

    adminPanel.style.display = "none";

  }

  if (developerPanel) {

    developerPanel.style.display = "none";

  }

  // Administrador

  if (

    userRoles.includes("admin") &&

    adminPanel

  ) {

    adminPanel.style.display = "flex";

  }

  // Desarrollador

  if (

    userRoles.includes("developer") &&

    developerPanel

  ) {

    developerPanel.style.display = "flex";

  }

}


/*=========================================*
  INICIALIZACIÓN
==========================================*/

cargarPerfilUsuario();

mostrarPaneles();