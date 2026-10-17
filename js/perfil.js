verificarSesion();

/*=========================================
  PERFIL - PRÓXIMA RESERVA
=========================================*/

/*=========================================
  OBTENER HISTORIAL DE RESERVAS
=========================================*/

function getReservationHistory() {

    return JSON.parse(
        localStorage.getItem("reservationHistory")
    ) || [];

}

/*=========================================
  OBTENER PRÓXIMA RESERVA
=========================================*/

function getNextReservation() {

    const history =
        getReservationHistory();

    const sesion =
        JSON.parse(
            localStorage.getItem("sesionActiva")
        );

    /*---------- Validar sesión ----------*/

    if (!sesion || !sesion.id) {

        return null;

    }

    /*---------- Filtrar reservas del usuario ----------*/

    const userReservations =
        history.filter(
            reservation =>
                String(reservation.userId) ===
                String(sesion.id)
        );

    if (!userReservations.length) {

        return null;

    }

    /*---------- Fecha actual ----------*/

    const today =
        new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );

    /*---------- Buscar reservas próximas ----------*/

    const upcomingReservations =
        userReservations

            .filter(reservation => {

                if (!reservation.checkIn) {

                    return false;

                }

                const [year, month, day] =
                    reservation.checkIn.split("-");

                const checkIn =
                    new Date(
                        Number(year),
                        Number(month) - 1,
                        Number(day)
                    );

                checkIn.setHours(
                    0,
                    0,
                    0,
                    0
                );

                return checkIn >= today;

            })

            .sort((a, b) => {

                const [yearA, monthA, dayA] =
                    a.checkIn.split("-");

                const [yearB, monthB, dayB] =
                    b.checkIn.split("-");

                const dateA =
                    new Date(
                        Number(yearA),
                        Number(monthA) - 1,
                        Number(dayA)
                    );

                const dateB =
                    new Date(
                        Number(yearB),
                        Number(monthB) - 1,
                        Number(dayB)
                    );

                return dateA - dateB;

            });

    return upcomingReservations[0] || null;

}

/*=========================================
  FORMATEAR FECHA
=========================================*/

function formatReservationDate(dateString) {

    if (!dateString) return "";

    const [year, month, day] =
        dateString.split("-");

    const date =
        new Date(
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

/*=========================================
  MOSTRAR ESTADO VACÍO
=========================================*/

function showEmptyReservation() {

    const summaryEmpty =
        document.querySelector(".summary-empty");

    const reservationSummary =
        document.querySelector(".reservation-summary");


    if (summaryEmpty) {

        summaryEmpty.classList.remove("hidden");

    }

    if (reservationSummary) {

        reservationSummary.classList.add("hidden");

    }

}

/*=========================================
  MOSTRAR PRÓXIMA RESERVA
=========================================*/

function showNextReservation(reservation) {

    if (!reservation) return;

    const summaryEmpty =
        document.querySelector(".summary-empty");

    const reservationSummary =
        document.querySelector(".reservation-summary");


    if (!reservationSummary) return;


    // Ocultar estado vacío
    if (summaryEmpty) {

        summaryEmpty.classList.add("hidden");

    }


    // Mostrar estado con reserva
    reservationSummary.classList.remove("hidden");


    // Apartamento
    const title =
        reservationSummary.querySelector(
            ".reservation-title"
        );

    if (title) {

        title.textContent =
            reservation.apartmentTitle || "Apartamento";

    }


    // Ubicación
    const location =
        reservationSummary.querySelector(
            ".reservation-location"
        );

    if (location) {

        location.textContent =
            reservation.apartmentLocation || "";

    }


    // Fechas
    const dates =
        reservationSummary.querySelector(
            ".reservation-dates"
        );

    if (dates) {

        dates.textContent =
            `${formatReservationDate(reservation.checkIn)} - ${formatReservationDate(reservation.checkOut)}`;

    }


    // Huéspedes
    const guests =
        reservationSummary.querySelector(
            ".reservation-guests"
        );

    if (guests) {

        const adults =
            `${reservation.adults || 0} adulto${reservation.adults !== 1 ? "s" : ""}`;

        const children =
            reservation.children > 0
                ? ` · ${reservation.children} niño${reservation.children !== 1 ? "s" : ""}`
                : "";

        guests.textContent =
            adults + children;

    }

}

/*=========================================
  CARGAR PRÓXIMA RESERVA
=========================================*/

function loadNextReservation() {

    const summaryEmpty =
        document.querySelector(".summary-empty");

    const reservationSummary =
        document.querySelector(".reservation-summary");

    // Primero ocultamos ambos estados
    if (summaryEmpty) {

        summaryEmpty.classList.add("hidden");

    }

    if (reservationSummary) {

        reservationSummary.classList.add("hidden");

    }

    // Buscar próxima reserva
    const nextReservation =
        getNextReservation();

    // Si no existe, mostrar estado vacío
    if (!nextReservation) {

        showEmptyReservation();

        return;

    }

    // Si existe, mostrar únicamente la reserva
    showNextReservation(
        nextReservation
    );

}

/*=========================================
  INICIALIZAR PERFIL
=========================================*/

function initProfile() {

    loadNextReservation();

}

initProfile();