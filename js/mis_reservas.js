/*=========================================
  VARIABLES GLOBALES
=========================================*/

let reservations = [];
let filteredReservations = [];

const RESERVATIONS_PER_PAGE = 5;
let currentPage = 1;

/*=========================================
  ELEMENTOS
=========================================*/

const reservationHistoryList =
    document.getElementById("reservationHistoryList");

const reservationHistoryCount =
    document.getElementById("reservationHistoryCount");

const reservationSearch =
    document.getElementById("reservationSearch");

const reservationsEmpty =
    document.getElementById("reservationsEmpty");

const reservationHistory =
    document.getElementById("reservationHistory");

const reservationStats =
    document.querySelectorAll(".reservation-stat-value");

const reservationsPagination =
    document.getElementById("reservationsPagination");


/*=========================================
  FORMATEAR PRECIO
=========================================*/

function formatPrice(value) {

    return `$${Number(value).toLocaleString("es-CO")}`;

}

/*=========================================
  FORMATEAR FECHA
=========================================*/

function formatDate(dateString) {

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
  MÉTODO DE PAGO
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
  CARGAR HISTORIAL
=========================================*/

function loadReservations() {

    const sesion =
        JSON.parse(
            localStorage.getItem("sesionActiva")
        );

    const history =
        JSON.parse(
            localStorage.getItem("reservationHistory")
        ) || [];

    if (!sesion || !sesion.id) {

        reservations = [];

        filteredReservations = [];

        return;

    }

    reservations =
        history.filter(
            reservation =>
                String(reservation.userId) ===
                String(sesion.id)
        );

    filteredReservations =
        [...reservations];

}

/*=========================================
  OBTENER APARTAMENTO
=========================================*/

function getApartment(reservation) {

    if (typeof apartments === "undefined") {
        return null;
    }

    return apartments.find(
        apartment =>
            apartment.id === reservation.apartmentId
    );

}

/*=========================================
  DETERMINAR ESTADO
=========================================*/

function getReservationStatus(reservation) {

    const now = new Date();

    /*---------- Fecha y hora de entrada ----------*/

    const checkIn =
        new Date(`${reservation.checkIn}T15:00:00`);


    /*---------- Fecha y hora de salida ----------*/

    const checkOut =
        new Date(`${reservation.checkOut}T11:00:00`);

    /*---------- Reserva finalizada ----------*/

    if (now >= checkOut) {

        return "finalizada";

    }

    /*---------- Reserva en curso ----------*/

    if (now >= checkIn && now < checkOut) {

        return "en-curso";

    }

    /*---------- Reserva próxima ----------*/

    return "proxima";

}

/*=========================================
  ACTUALIZAR ESTADÍSTICAS
=========================================*/

function updateStats() {

    const total =
        reservations.length;

    const upcoming =
        reservations.filter(
            reservation => {

                const status =
                    getReservationStatus(reservation);

                return (
                    status === "proxima" ||
                    status === "en-curso"
                );

            }
        ).length;

    const finished =
        reservations.filter(
            reservation =>
                getReservationStatus(reservation) === "finalizada"
        ).length;


    if (reservationStats[0]) {

        reservationStats[0].textContent =
            total;

    }

    if (reservationStats[1]) {

        reservationStats[1].textContent =
            upcoming;

    }

    if (reservationStats[2]) {

        reservationStats[2].textContent =
            finished;

    }

}

/*=========================================
  ACTUALIZAR CONTADOR
=========================================*/

function updateHistoryCount() {

    const total =
        filteredReservations.length;

    reservationHistoryCount.textContent =
        `${total} reserva${total !== 1 ? "s" : ""}`;

}

/*=========================================
  GENERAR CARD
=========================================*/

function createReservationCard(reservation) {

    const apartment =
        getApartment(reservation);

    const image =
        reservation.apartmentImage ||
        apartment?.coverImage ||
        apartment?.image ||
        "/materialize/img/AP1 005.jpg";

    const status =
        getReservationStatus(reservation);

    const article =
        document.createElement("article");

    article.className =
        "reservation-history-item";

    article.innerHTML = `

        <div class="reservation-history-main">

            <div class="reservation-history-image">

                <img
                    src="${image}"
                    alt="${reservation.apartmentTitle}"
                >

            </div>

            <div class="reservation-history-info">

                <h4>
                    ${reservation.apartmentTitle}
                </h4>

                <span class="reservation-history-location">
                    ${reservation.apartmentLocation}
                </span>

                <span class="reservation-history-guests">

                    <i data-lucide="users"></i>

                    ${reservation.adults}
                    Adulto${reservation.adults !== 1 ? "s" : ""}

                    ${reservation.children > 0
            ? ` · ${reservation.children}
                               Niño${reservation.children !== 1 ? "s" : ""}`
            : ""
        }

                </span>

            </div>

        </div>

        <div class="reservation-history-action">

            <button
                type="button"
                class="reservation-details-btn"
                data-reservation-id="${reservation.reservationId}"
            >

                Ver detalles

                <i data-lucide="arrow-right"></i>

            </button>

        </div>

    `;

    return article;

}

/*=========================================
  RENDERIZAR RESERVAS
=========================================*/

function renderReservations() {

    reservationHistoryList.innerHTML = "";

    /*---------- Estado vacío ----------*/

    if (filteredReservations.length === 0) {

        reservationsEmpty.classList.remove("hidden");

        reservationsEmpty.style.display = "flex";

        updatePagination();

        return;

    }

    /*---------- Hay reservas ----------*/

    reservationsEmpty.classList.add("hidden");

    reservationsEmpty.style.display = "none";


    /*---------- Calcular página ----------*/

    const start =
        (currentPage - 1) *
        RESERVATIONS_PER_PAGE;

    const end =
        start +
        RESERVATIONS_PER_PAGE;

    const pageReservations =
        filteredReservations.slice(start, end);

    /*---------- Generar cards ----------*/

    pageReservations.forEach(reservation => {

        reservationHistoryList.appendChild(
            createReservationCard(reservation)
        );

    });

    /*---------- Iconos ----------*/

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

    /*---------- Paginación ----------*/

    updatePagination();

}

/*=========================================
  PAGINACIÓN
=========================================*/

function updatePagination() {

    const pagination =
        document.querySelector(".reservations-pagination");

    if (!pagination) return;

    pagination.innerHTML = "";

    const totalPages =
        Math.ceil(
            filteredReservations.length /
            RESERVATIONS_PER_PAGE
        );

    if (totalPages <= 1) {

        pagination.style.display = "none";

        return;

    }

    pagination.style.display = "flex";

    /*---------- Anterior ----------*/

    const previous =
        document.createElement("button");

    previous.type = "button";

    previous.className =
        "pagination-btn pagination-prev";

    previous.setAttribute(
        "aria-label",
        "Página anterior"
    );

    previous.innerHTML =
        `<i data-lucide="chevron-left"></i>`;

    previous.disabled =
        currentPage === 1;

    previous.addEventListener(
        "click",
        () => {

            if (currentPage > 1) {

                currentPage--;

                renderReservations();

            }

        }
    );

    pagination.appendChild(previous);

    /*---------- Números ----------*/

    for (
        let page = 1;
        page <= totalPages;
        page++
    ) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "pagination-btn";

        if (page === currentPage) {

            button.classList.add("active");

        }

        button.textContent =
            page;

        button.addEventListener(
            "click",
            () => {

                currentPage =
                    page;

                renderReservations();

            }
        );

        pagination.appendChild(button);

    }

    /*---------- Siguiente ----------*/

    const next =
        document.createElement("button");

    next.type = "button";

    next.className =
        "pagination-btn pagination-next";

    next.setAttribute(
        "aria-label",
        "Página siguiente"
    );

    next.innerHTML =
        `<i data-lucide="chevron-right"></i>`;

    next.disabled =
        currentPage === totalPages;

    next.addEventListener(
        "click",
        () => {

            if (currentPage < totalPages) {

                currentPage++;

                renderReservations();

            }

        }
    );

    pagination.appendChild(next);

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}

/*=========================================
  BUSCADOR
=========================================*/

reservationSearch.addEventListener(
    "input",
    () => {

        const search =
            reservationSearch.value
                .trim()
                .toLowerCase();

        filteredReservations =
            reservations.filter(
                reservation => {

                    return (

                        reservation.apartmentTitle
                            ?.toLowerCase()
                            .includes(search)

                        ||

                        reservation.apartmentLocation
                            ?.toLowerCase()
                            .includes(search)

                        ||

                        reservation.reservationId
                            ?.toLowerCase()
                            .includes(search)

                        ||

                        reservation.reservationCode
                            ?.toLowerCase()
                            .includes(search)

                    );

                }
            );

        currentPage = 1;

        updateHistoryCount();

        renderReservations();

    }
);

/*=========================================
  MODAL
=========================================*/

const reservationModal =
    document.getElementById("reservationModal");

const reservationModalOverlay =
    document.getElementById("reservationModalOverlay");

const reservationModalClose =
    document.getElementById("reservationModalClose");

function openReservationModal(reservation) {

    if (!reservation) return;

    document.getElementById(
        "reservationModalTitle"
    ).textContent =
        reservation.apartmentTitle;

    document.getElementById(
        "reservationModalPropertyType"
    ).textContent =
        reservation.apartmentType;

    document.getElementById(
        "reservationModalPropertyLocation"
    ).textContent =
        reservation.apartmentLocation;

    document.getElementById(
        "reservationModalDates"
    ).textContent =
        `${formatDate(reservation.checkIn)} - ${formatDate(reservation.checkOut)}`;

    document.getElementById(
        "reservationModalGuests"
    ).textContent =

        `${reservation.adults} Adulto${reservation.adults !== 1 ? "s" : ""}` +

        (
            reservation.children > 0
                ? ` · ${reservation.children} Niño${reservation.children !== 1 ? "s" : ""}`
                : ""
        );

    document.getElementById(
        "reservationModalPaymentMethod"
    ).textContent =
        getPaymentName(
            reservation.paymentMethod
        );

    document.getElementById(
        "reservationModalReservationId"
    ).textContent =
        reservation.reservationId;

    document.getElementById(
        "reservationModalReservationCode"
    ).textContent =
        reservation.reservationCode;

    document.getElementById(
        "reservationModalTotal"
    ).textContent =
        formatPrice(reservation.total);

    reservationModal.classList.remove("hidden");

    reservationModal.setAttribute(
        "aria-hidden",
        "false"
    );

}

/*=========================================
  CERRAR MODAL
=========================================*/

function closeReservationModal() {

    reservationModal.classList.add("hidden");

    reservationModal.setAttribute(
        "aria-hidden",
        "true"
    );

}

reservationModalClose.addEventListener(
    "click",
    closeReservationModal
);

reservationModalOverlay.addEventListener(
    "click",
    closeReservationModal
);

/*=========================================
  EVENTO VER DETALLES
=========================================*/

reservationHistoryList.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                ".reservation-details-btn"
            );

        if (!button) return;

        const reservationId =
            button.dataset.reservationId;

        const reservation =
            reservations.find(
                item =>
                    item.reservationId === reservationId
            );

        openReservationModal(
            reservation
        );

    }
);

/*=========================================
  INICIALIZAR
=========================================*/

function initReservations() {

    verificarSesion();

    loadReservations();

    updateStats();

    updateHistoryCount();

    renderReservations();

}

initReservations();