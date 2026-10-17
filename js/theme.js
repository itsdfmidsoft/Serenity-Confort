/*=========================================
  CAMBIO DE TEMA
=========================================*/

const themeButtons = document.querySelectorAll("[data-theme]");

const savedTheme = localStorage.getItem("theme") || "auto";

/*=========================================
  APLICAR TEMA AUTOMÁTICO
=========================================*/

function applyAutoTheme() {

    const hour = new Date().getHours();

    document.body.classList.toggle(
        "dark-theme",
        hour < 6 || hour >= 18
    );

}

/*=========================================
  APLICAR TEMA
=========================================*/

function applyTheme(theme) {

    switch (theme) {

        case "light":

            document.body.classList.remove("dark-theme");

            break;

        case "dark":

            document.body.classList.add("dark-theme");

            break;

        case "auto":

            applyAutoTheme();

            break;

    }

}

/*=========================================
  MARCAR BOTÓN ACTIVO
=========================================*/

function setActiveButton(theme) {

    themeButtons.forEach(button => {

        button.classList.toggle(
            "active-theme",
            button.dataset.theme === theme
        );

    });

}

/*=========================================
  EVENTOS DE LOS BOTONES
=========================================*/

themeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const theme = button.dataset.theme;

        localStorage.setItem("theme", theme);

        setActiveButton(theme);

        applyTheme(theme);

    });

});

/*=========================================
  INICIALIZAR
=========================================*/

setActiveButton(savedTheme);

applyTheme(savedTheme);

/*=========================================
  ACTUALIZAR SI EL TEMA ES AUTOMÁTICO
=========================================*/

setInterval(() => {

    if (localStorage.getItem("theme") === "auto") {

        applyAutoTheme();

    }

}, 60000);