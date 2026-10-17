verificarSesion();

/*=========================================
  VARIABLES GLOBALES
=========================================*/

let currentReservation = null;

/*---------- Datos del apartamento ----------*/

const confirmationApartmentTitle =
    document.getElementById("confirmationApartmentTitle");

const confirmationApartmentType =
    document.getElementById("confirmationApartmentType");

/*---------- Detalles ----------*/

const confirmationDates =
    document.getElementById("confirmationDates");

const confirmationGuests =
    document.getElementById("confirmationGuests");

const confirmationPaymentMethod =
    document.getElementById("confirmationPaymentMethod");

const confirmationReservationId =
    document.getElementById("confirmationReservationId");

const confirmationReservationCode =
    document.getElementById("confirmationReservationCode");

const confirmationTotal =
    document.getElementById("confirmationTotal");

const confirmationStatus =
    document.getElementById("confirmationStatus");

/*=========================================
  FORMATEAR PRECIO
=========================================*/

function formatPrice(value) {

    return `$${value.toLocaleString("es-CO")}`;

}

/*=========================================
  FORMATEAR FECHAS
=========================================*/

function formatDate(dateString) {

    const [year, month, day] = dateString.split("-");

    const date = new Date(

        Number(year),
        Number(month) - 1,
        Number(day)

    );

    return date.toLocaleDateString(

        "es-CO",

        {

            day: "numeric",
            month: "long",
            year: "numeric"

        }

    );

}

function formatDateTime(dateString) {

    const date =
        new Date(dateString);

    return date.toLocaleString(

        "es-CO",

        {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }

    )
        .replace(",", ".");

}

/*=========================================
  VALIDAR RESERVA
=========================================*/

function validateReservation() {

    const reservation =
        localStorage.getItem("currentReservation");

    if (!reservation) {

        window.location.href =
            "SerenityPlaces.html";

        return false;

    }

    return true;

}
/*=========================================
  CARGAR RESERVA
=========================================*/

function loadReservation() {

    currentReservation =
        JSON.parse(localStorage.getItem("currentReservation"));

}

/*=========================================
  ASEGURAR DATOS DE LA RESERVA
=========================================*/

function ensureReservationData() {

    /*---------- Identificador ----------*/

    if (!currentReservation.reservationId) {

        currentReservation.reservationId =
            `RES-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    }

    /*---------- Código ----------*/

    if (!currentReservation.reservationCode) {

        const random =
            Math.random()
                .toString(36)
                .substring(2, 8)
                .toUpperCase();

        currentReservation.reservationCode =
            `SC-${new Date().getFullYear()}-${random}`;

    }

    /*---------- Fecha de confirmación ----------*/

    if (!currentReservation.createdAt) {

        currentReservation.createdAt =
            new Date().toISOString();

    }

    /*---------- Estado del pago ----------*/

    if (currentReservation.payment === undefined) {

        currentReservation.payment = true;

    }

    /*---------- Reserva registrada ----------*/

    if (currentReservation.reservationFound === undefined) {

        currentReservation.reservationFound = true;

    }

    /*---------- Validación del huésped ----------*/

    if (currentReservation.guestVerified === undefined) {

        currentReservation.guestVerified = false;

    }

    /*---------- Registro de acceso ----------*/

    if (!currentReservation.accessRegistration) {

        currentReservation.accessRegistration = {

            completed: false,

            date: null,

            registeredBy: null

        };

    }

    localStorage.setItem(

        "currentReservation",

        JSON.stringify(currentReservation)

    );

}

/*=========================================
  GUARDAR LA RESERVA EN UN HISTORIAL
=========================================*/

function saveReservationHistory() {

    const history =
        JSON.parse(localStorage.getItem("reservationHistory")) || [];

    const alreadyExists =
        history.some(item =>
            item.reservationCode === currentReservation.reservationCode
        );

    if (!alreadyExists) {

        history.unshift(currentReservation);

        localStorage.setItem(
            "reservationHistory",
            JSON.stringify(history)
        );

    }

}

/*=========================================
  TRADUCIR METODOS DE PAGO
=========================================*/

function getPaymentName(method) {

    switch (method) {

        case "tarjeta":
            return "Tarjeta de crédito o débito";

        case "transferencia":
            return "Transferencia bancaria";

        case "pse":
            return "PSE";

        case "paypal":
            return "PayPal";

        case "nequi":
            return "Nequi";

        default:
            return "Método de pago";

    }

}

/*=========================================
  ACTUALIZAR UI
=========================================*/

function updateConfirmation() {

    confirmationStatus.innerHTML =
        `<strong>Reserva confirmada el ${formatDateTime(currentReservation.createdAt)}</strong>.`;

    confirmationApartmentTitle.textContent =
        currentReservation.apartmentTitle;

    confirmationApartmentType.textContent =
        `${currentReservation.apartmentType} · ${currentReservation.apartmentLocation}`;

    confirmationDates.textContent =
        `${formatDate(currentReservation.checkIn)} - ${formatDate(currentReservation.checkOut)}`;

    confirmationGuests.textContent =
        `${currentReservation.adults} Adulto${currentReservation.adults !== 1 ? "s" : ""}${currentReservation.children > 0
            ? ` · ${currentReservation.children} Niño${currentReservation.children !== 1 ? "s" : ""}`
            : ""
        }`;

    confirmationPaymentMethod.textContent =
        getPaymentName(currentReservation.paymentMethod);

    confirmationReservationId.textContent =
        currentReservation.reservationId;

    confirmationReservationCode.textContent =
        currentReservation.reservationCode;

    confirmationTotal.textContent =
        formatPrice(currentReservation.total);

}

/*=========================================
  BOTONES
=========================================*/

const btnExplore =
    document.getElementById("btnExplore");

const btnReservations =
    document.getElementById("btnReservations");

/*=========================================
  EVENTOS
=========================================*/


/*---------- Explorar apartamentos ----------*/

btnExplore.addEventListener("click", (event) => {

    event.preventDefault();

    window.location.href =
        "SerenityPlaces.html";

});

/*---------- Mis reservas ----------*/

btnReservations.addEventListener("click", (event) => {

    event.preventDefault();

    window.location.href =
        `Mis_reservas.html?id=${currentReservation.apartmentId}`;

});

/*=========================================
  INICIALIZAR MODULO
=========================================*/

function initConfirmation() {

    if (!validateReservation()) return;

    loadReservation();

    ensureReservationData();

    saveReservationHistory();

    updateConfirmation();

}

initConfirmation();