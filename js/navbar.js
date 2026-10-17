/*=========================================
  ELEMENTOS DEL NAVBAR
=========================================*/

const profileMenu = document.querySelector(".profile-menu");
const settingsMenu = document.querySelector(".settings-menu");
const notificationsMenu = document.querySelector(".notifications-menu");

const btnProfile = document.getElementById("btnProfile");
const btnSettings = document.getElementById("btnSettings");
const btnNotifications = document.getElementById("btnNotifications");

const settingsViews = document.querySelectorAll(".settings-view");

/*=========================================
  FUNCIONES
=========================================*/

function showSettingsView(viewId) {

    settingsViews.forEach(view => {

        view.classList.remove("active");

    });

    document
        .getElementById(viewId)
        .classList.add("active");

}

function closeProfileMenu() {

    profileMenu.classList.remove("active");

}

function closeNotificationsMenu() {

    notificationsMenu.classList.remove("active");

}

function closeSettingsMenu() {

    settingsMenu.classList.remove("active");

    settingsMenu.addEventListener("transitionend", function handler() {

        showSettingsView("settings-main");

        settingsMenu.removeEventListener("transitionend", handler);

    }, { once: true });

}

/*=========================================
  BOTÓN PERFIL
=========================================*/

btnProfile.addEventListener("click", (e) => {

    e.stopPropagation();

    profileMenu.classList.toggle("active");

    closeSettingsMenu();
    closeNotificationsMenu();

});

/*=========================================
  BOTÓN CONFIGURACIÓN
=========================================*/

btnSettings.addEventListener("click", (e) => {

    e.stopPropagation();

    if (settingsMenu.classList.contains("active")) {

        closeSettingsMenu();

    } else {

        settingsMenu.classList.add("active");

        closeProfileMenu();
        closeNotificationsMenu();

    }

});

/*=========================================
  BOTÓN NOTIFICACIONES
=========================================*/

btnNotifications.addEventListener("click", (e) => {

    e.stopPropagation();

    notificationsMenu.classList.toggle("active");

    closeProfileMenu();
    closeSettingsMenu();

});

/*=========================================
  EVITAR CERRAR AL HACER CLICK DENTRO
=========================================*/

profileMenu.addEventListener("click", (e) => {

    e.stopPropagation();

});

settingsMenu.addEventListener("click", (e) => {

    e.stopPropagation();

});

notificationsMenu.addEventListener("click", (e) => {

    e.stopPropagation();

});

/*=========================================
  NAVEGACIÓN DEL MENÚ DE CONFIGURACIÓN
=========================================*/

document
.querySelectorAll("[data-target]")
.forEach(button => {

    button.addEventListener("click", () => {

        showSettingsView(button.dataset.target);

    });

});

document
.querySelectorAll("[data-back]")
.forEach(button => {

    button.addEventListener("click", () => {

        showSettingsView("settings-main");

    });

});

/*=========================================
  CERRAR MENÚS AL HACER CLICK FUERA
=========================================*/

document.addEventListener("click", () => {

    closeProfileMenu();
    closeSettingsMenu();
    closeNotificationsMenu();

});