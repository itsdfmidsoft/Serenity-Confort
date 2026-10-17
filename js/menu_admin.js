verificarSesion();

/*=========================================
  VARIABLES GLOBALES
=========================================*/

let currentReservation = null;

const usersContainer = document.getElementById("usersContainer");

const emptyUser = document.getElementById("emptyUser");

const userDetails = document.getElementById("userDetails");

const detailName = document.getElementById("detailName");

const detailPosition = document.getElementById("detailPosition");

const detailEmail = document.getElementById("detailEmail");

const detailRole = document.getElementById("detailRole");

const detailRegister = document.getElementById("detailRegister");

const detailAccess = document.getElementById("detailAccess");

const activityLogin = document.getElementById("activityLogin");

const activityReservation = document.getElementById("activityReservation");

const activityCheckin = document.getElementById("activityCheckin");

const userSearch = document.getElementById("userSearch");

const usersEmpty = document.getElementById("usersEmpty");

const arrivalList = document.getElementById("arrivalList");

const reservationSearch = document.getElementById("reservationSearch");

const emptyReservation = document.getElementById("emptyReservation");

const reservationResults = document.getElementById("reservationResults");

const reservationCode = document.getElementById("reservationCode");

const reservationApartment = document.getElementById("reservationApartment");

const reservationCheckIn = document.getElementById("reservationCheckIn");

const reservationCheckOut = document.getElementById("reservationCheckOut");

const reservationAdults = document.getElementById("reservationAdults");

const reservationChildren = document.getElementById("reservationChildren");

const reservationNotes = document.getElementById("reservationNotes");

const checkReservation = document.getElementById("checkReservation");

const checkPayment = document.getElementById("checkPayment");

const checkGuest = document.getElementById("checkGuest");

const registerCheckinBtn = document.getElementById("registerCheckinBtn");

const checkinInfo = document.getElementById("checkinInfo");

/*---------- Estadísticas ----------*/

const statUsers = document.getElementById("statUsers");

const statApartments = document.getElementById("statApartments");

const statActiveReservations = document.getElementById("statActiveReservations");

const statEstimatedIncome = document.getElementById("statEstimatedIncome");

/*=========================================
  ESTADÍSTICAS DEL PANEL
=========================================*/

function updateAdminStats() {

    /*---------- Usuarios ----------*/

    const totalUsers =
        users.length;

    /*---------- Apartamentos ----------*/

    const totalApartments =
        typeof apartments !== "undefined"
            ? apartments.length
            : 0;

    /*---------- Reservas ----------*/

    const history =
        JSON.parse(
            localStorage.getItem("reservationHistory")
        ) || [];

    const today =
        new Date();

    today.setHours(0, 0, 0, 0);

    const activeReservations =
        history.filter(reservation => {

            if (!reservation.checkIn || !reservation.checkOut) {
                return false;
            }

            const [inYear, inMonth, inDay] =
                reservation.checkIn.split("-").map(Number);

            const [outYear, outMonth, outDay] =
                reservation.checkOut.split("-").map(Number);

            const checkIn =
                new Date(
                    inYear,
                    inMonth - 1,
                    inDay
                );

            const checkOut =
                new Date(
                    outYear,
                    outMonth - 1,
                    outDay
                );

            return (
                today >= checkIn &&
                today <= checkOut
            );

        }).length;

    /*---------- Ingresos ----------*/

    const estimatedRevenue =
        history.reduce(
            (total, reservation) =>
                total + Number(reservation.total || 0),
            0
        );

    /*---------- Actualizar UI ----------*/

    const statValues =
        document.querySelectorAll(
            ".admin-stats .stat-info h3"
        );

    if (statValues[0]) {

        statValues[0].textContent =
            totalUsers;

    }

    if (statValues[1]) {

        statValues[1].textContent =
            totalApartments;

    }

    if (statValues[2]) {

        statValues[2].textContent =
            activeReservations;

    }

    if (statValues[3]) {

        statValues[3].textContent =
            `$${estimatedRevenue.toLocaleString("es-CO")}`;

    }

}

/*=========================================
  USUARIOS
=========================================*/

let users = [];

function loadUsers() {

    const storedUsers =
        JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

    const history =
        JSON.parse(
            localStorage.getItem("reservationHistory")
        ) || [];

    users = storedUsers.map(usuario => {

        /*---------- Reservas del usuario ----------*/

        const userReservations =
            history.filter(
                reserva =>
                    String(reserva.userId) ===
                    String(usuario.id)
            );

        /*---------- Última reserva ----------*/

        const lastReservation =
            userReservations.length > 0
                ? userReservations[0]
                : null;

        /*---------- Último ingreso ----------*/

        const checkinReservations =
            userReservations.filter(
                reserva =>
                    reserva.accessRegistration &&
                    reserva.accessRegistration.completed
            );

        const lastCheckin =
            checkinReservations.length > 0
                ? checkinReservations[0]
                : null;

        return {

            /*---------- Datos originales ----------*/

            id: usuario.id,

            activo: usuario.activo === true,

            name: usuario.nombre,

            email: usuario.correo,

            /*---------- Datos para la interfaz ----------*/

            position:
                usuario.rol === "admin"
                    ? "Administrador"
                    : usuario.rol === "developer"
                        ? "Desarrollador"
                        : "Usuario",

            role:
                usuario.rol === "admin"
                    ? "Administrador"
                    : usuario.rol === "developer"
                        ? "Desarrollador"
                        : "Usuario",

            registerDate:
                usuario.fechaRegistro
                    ? formatRegisterDate(
                        usuario.fechaRegistro
                    )
                    : "No disponible",

            lastAccess:
                usuario.ultimoAcceso
                    ? formatUserAccess(
                        usuario.ultimoAcceso
                    )
                    : "No disponible",

            lastReservation:
                lastReservation
                    ? lastReservation.reservationCode
                    : "Sin reservas",

            lastCheckin:
                lastCheckin
                    ? lastCheckin.apartmentTitle
                    : "Sin ingresos"

        };

    });

}

function formatRegisterDate(dateString) {

    if (!dateString) {
        return "No disponible";
    }

    const date = new Date(dateString);

    return date.toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}

function formatUserAccess(dateString) {

    if (!dateString) {
        return "No disponible";
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return "No disponible";
    }

    return date.toLocaleString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    }).replace(",", " •");

}

function formatLastAccess(dateString) {

    if (!dateString) {
        return "No disponible";
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return "No disponible";
    }

    const now = new Date();

    const sameDay =
        date.toDateString() === now.toDateString();

    const time =
        date.toLocaleTimeString("es-CO", {
            hour: "numeric",
            minute: "2-digit"
        });

    if (sameDay) {
        return `Hoy • ${time}`;
    }

    return date.toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }) + ` • ${time}`;

}

function renderUsers(list = users) {

    usersContainer
        .querySelectorAll(".user-card")
        .forEach(card => card.remove());


    const visibleUsers =
        list.slice(0, 3);


    if (visibleUsers.length === 0) {

        usersEmpty.style.display = "flex";

        return;

    }


    usersEmpty.style.display = "none";


    visibleUsers.forEach(user => {

        const card =
            document.createElement("article");

        card.className =
            "user-card";

        card.dataset.userId =
            user.id;

        card.innerHTML = `

            <div class="user-avatar">

                <i data-lucide="user-round"></i>

            </div>

            <div class="user-data">

                <h4>${user.name}</h4>

                <span>${user.position}</span>

            </div>

            <i
                class="user-arrow"
                data-lucide="chevron-right">
            </i>

        `;


        usersContainer.appendChild(card);

    });


    lucide.createIcons();

}

/*=========================================
  CARGAR RESERVA
=========================================*/

function loadReservation() {

    currentReservation =
        JSON.parse(localStorage.getItem("currentReservation"));

}

/*=========================================
  VALIDAR PRÓXIMA LLEGADA
=========================================*/

function isUpcomingReservation(checkIn) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const [year, month, day] = checkIn.split("-").map(Number);

    const arrival = new Date(year, month - 1, day);

    arrival.setHours(0, 0, 0, 0);

    return arrival >= today;

}

/*=========================================
  VALIDAR RESERVA VIGENTE
=========================================*/

function isReservationActive(checkOut) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const [year, month, day] = checkOut.split("-").map(Number);

    const departure = new Date(year, month - 1, day);

    departure.setHours(0, 0, 0, 0);

    return today <= departure;

}

/*=========================================
  PRÓXIMAS LLEGADAS
=========================================*/

function loadArrivalPreview() {

    const reservation =
        JSON.parse(localStorage.getItem("currentReservation"));

    arrivalList.innerHTML = "";

    if (
        reservation &&
        (
            !isUpcomingReservation(reservation.checkIn) ||
            reservation.accessRegistration.completed
        )
    ) {

        arrivalList.innerHTML = `
        <div class="arrival-empty">
            No existen reservas próximas.
        </div>
    `;

        return;

    }

    if (!reservation) {

        arrivalList.innerHTML = `
        <div class="arrival-empty">
            No existen reservas próximas.
        </div>
    `;

        return;

    }

    const arrivalStatus =
        getArrivalStatus(reservation.checkIn);

    arrivalList.innerHTML = `

        <div class="arrival-card" data-code="${reservation.reservationCode}">

            <div class="arrival-icon">

                <i data-lucide="calendar-check-2"></i>

            </div>

            <div class="arrival-info">

                <div class="arrival-header">

                    <h4> ${reservation.apartmentTitle} </h4>

                    <span class="arrival-badge ${arrivalStatus.class}">

                        ${arrivalStatus.text}

                    </span>

                </div>

                <span>

                    <strong> Código: </strong>

                    ${reservation.reservationCode}

                </span>

                <span>

                    <strong> Llegada: </strong>

                    ${formatDate(reservation.checkIn)}

                </span>

                <span>

                    <strong> Huéspedes: </strong>

                    ${reservation.adults} adulto${reservation.adults !== 1 ? "s" : ""}

                    ·

                    ${reservation.children} niño${reservation.children !== 1 ? "s" : ""}

                </span>

                <div class="arrival-note">

                    <strong> Observaciones: </strong> <br>

                    ${reservation.guestNotes || "Sin observaciones."}

                </div>

                <div class="arrival-action">

                    <i data-lucide="mouse-pointer-click"></i>

                    Seleccionar reserva

                </div>

            </div>

        </div>

    `;

    lucide.createIcons();

    const arrivalCard =
        arrivalList.querySelector(".arrival-card");

    arrivalCard.addEventListener("click", () => {

        reservationSearch.value =
            reservation.reservationCode;

        filterReservations(reservation.reservationCode);

        saveAdminState();

        document
            .querySelector(".reservation-validation")
            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

    });

}

/*=========================================
  FORMATEAR FECHA
=========================================*/

function formatDate(dateString) {

    const [year, month, day] = dateString.split("-");

    return new Date(year, month - 1, day)
        .toLocaleDateString("es-CO", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}

/*=========================================
  FORMATEAR FECHA Y HORA
=========================================*/

function formatDateTime(date) {

    return date.toLocaleString("es-CO", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
    });

}

/*=========================================
  ESTADO DE LA LLEGADA
=========================================*/

function getArrivalStatus(checkIn) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const [year, month, day] = checkIn.split("-").map(Number);

    const arrival = new Date(year, month - 1, day);

    arrival.setHours(0, 0, 0, 0);

    const diff = Math.floor(
        (arrival - today) / (1000 * 60 * 60 * 24)
    );

    if (diff <= 0) {
        return {
            text: "HOY",
            class: "today"
        };
    }

    if (diff === 1) {
        return {
            text: "MAÑANA",
            class: "tomorrow"
        };
    }

    return {
        text: `FALTAN ${diff} DÍAS`,
        class: "future"
    };

}

/*=========================================
  MOSTRAR USUARIO
=========================================*/

function showUser(user) {

    emptyUser.style.display = "none";

    userDetails.style.display = "block";

    detailName.textContent = user.name;

    detailPosition.textContent = user.position;

    detailEmail.textContent = user.email;

    detailRole.textContent = user.role;

    detailRegister.textContent = user.registerDate;

    detailAccess.textContent = user.lastAccess;

    activityLogin.innerHTML = `
        <i data-lucide="log-in"></i>
        Último inicio de sesión: ${user.lastAccess}
    `;

    activityReservation.innerHTML = `
        <i data-lucide="calendar-check-2"></i>
        Última reserva confirmada: ${user.lastReservation}
    `;

    activityCheckin.innerHTML = `
        <i data-lucide="door-open"></i>
        Último ingreso registrado: ${user.lastCheckin}
    `;

    lucide.createIcons();

}

/*=========================================
  OCULTAR USUARIO
=========================================*/

function hideUser() {

    userDetails.style.display = "none";
    emptyUser.style.display = "flex";

    userDetails.classList.add("hidden");
    emptyUser.classList.remove("hidden");

}

/*=========================================
  SELECCIONAR USUARIO
=========================================*/

function selectUser(card) {

    if (card.classList.contains("active")) {

        card.classList.remove("active");

        hideUser();

        saveAdminState();

        return;

    }

    document
        .querySelectorAll(".user-card")
        .forEach(item => {

            item.classList.remove("active");

        });

    card.classList.add("active");

    const userId =
        card.dataset.userId;

    const user =
        users.find(
            item =>
                String(item.id) === String(userId)
        );

    if (user) {

        showUser(user);

    }

    saveAdminState();

}

/*=========================================
  BUSCAR USUARIO
=========================================*/

function filterUsers(search) {

    const value =
        search
            .toLowerCase()
            .trim();

    // Solo usuarios activos
    const activeUsers =
        users.filter(
            user => user.activo === true
        );

    // Sin búsqueda:
    // mostrar máximo 3 usuarios activos
    if (value === "") {

        renderUsers(
            activeUsers.slice(0, 3)
        );

        return;

    }

    // Buscar por nombre o correo
    const filtered =
        activeUsers.filter(user =>

            user.name
                .toLowerCase()
                .includes(value)

            ||

            user.email
                .toLowerCase()
                .includes(value)

        );

    // Mostrar máximo 3 resultados
    renderUsers(
        filtered.slice(0, 3)
    );

}

/*=========================================
  MOSTRAR RESERVA
=========================================*/

function showReservation(reservation) {

    emptyReservation.style.display = "none";

    reservationResults.style.display = "grid";

    reservationCode.textContent = reservation.reservationCode;

    reservationApartment.textContent = reservation.apartmentTitle;

    reservationCheckIn.textContent = formatDate(reservation.checkIn);

    reservationCheckOut.textContent = formatDate(reservation.checkOut);

    reservationAdults.textContent = reservation.adults;

    reservationChildren.textContent = reservation.children;

    reservationNotes.textContent =

        reservation.guestNotes &&
            reservation.guestNotes.trim() !== ""

            ? reservation.guestNotes

            : "Sin observaciones.";

    updateChecklist(reservation);

    registerCheckinBtn.disabled =
        reservation.accessRegistration.completed
            ? true
            : registerCheckinBtn.disabled;

    /*---------- Ingreso ya registrado ----------*/

    if (reservation.accessRegistration.completed) {

        checkinInfo.textContent =
            `Ingreso registrado el ${reservation.accessRegistration.date} por ${reservation.accessRegistration.registeredBy}.`;

    } else {

        checkinInfo.textContent = "";

    }

}

/*=========================================
  ACTUALIZAR CONFIRMACIÓN
=========================================*/

function updateChecklist(reservation) {

    checkReservation.checked = reservation.reservationFound;

    checkPayment.checked = reservation.payment;

    checkGuest.checked = reservation.guestVerified;

    const canRegister =

        !reservation.accessRegistration.completed &&

        checkReservation.checked &&

        checkPayment.checked &&

        checkGuest.checked;

    registerCheckinBtn.disabled = !canRegister;

}

/*=========================================
  OCULTAR RESERVA
=========================================*/

function hideReservation() {

    reservationResults.style.display = "none";

    emptyReservation.style.display = "flex";

    checkReservation.checked = false;

    checkPayment.checked = false;

    checkGuest.checked = false;

    registerCheckinBtn.disabled = true;

}

/*=========================================
  BUSCAR RESERVA
=========================================*/

function filterReservations(search) {

    const value = search.trim().toLowerCase();

    const history =
        JSON.parse(localStorage.getItem("reservationHistory")) || [];

    const reservation =
        history.find(item =>
            item.reservationCode.toLowerCase() === value
        );

    if (reservation && !isReservationActive(reservation.checkOut)) {

        alert(
            `La reserva ${reservation.reservationCode} ya no se encuentra vigente.\n\n` +
            "El período de alojamiento finalizó y ya no es posible registrar el ingreso del huésped."
        );

        hideReservation();

        return;

    }

    if (reservation) {

        currentReservation = reservation;

        currentReservation.reservationFound = true;

        localStorage.setItem(
            "currentReservation",
            JSON.stringify(currentReservation)
        );

        showReservation(currentReservation);

    } else {

        hideReservation();

    }

}

/*===================================================
  REGISTRAR INGRESO DEL HUESPED (APARTAMENTO FÍSICO)
=====================================================*/

function registerCheckin() {

    if (!currentReservation) return;

    /*---------- Evitar registros duplicados ----------*/

    if (currentReservation.accessRegistration.completed) {

        alert("El ingreso de esta reserva ya fue registrado.");

        return;

    }

    /*---------- Registrar ingreso ----------*/

    currentReservation.accessRegistration.completed = true;

    currentReservation.accessRegistration.date =
        formatDateTime(new Date());

    const sesion =
        JSON.parse(
            localStorage.getItem("sesionActiva")
        );

    currentReservation.accessRegistration.registeredBy =
        sesion
            ? sesion.nombre
            : "Usuario administrativo";

    /*---------- Actualizar historial ----------*/

    const history =
        JSON.parse(localStorage.getItem("reservationHistory")) || [];

    const index =
        history.findIndex(item =>
            item.reservationCode === currentReservation.reservationCode
        );

    if (index !== -1) {

        history[index] = currentReservation;

        localStorage.setItem(
            "reservationHistory",
            JSON.stringify(history)
        );

    }

    /*---------- Actualizar reserva actual ----------*/

    localStorage.setItem(

        "currentReservation",

        JSON.stringify(currentReservation)

    );

    loadArrivalPreview();

    updateChecklist(currentReservation);

    registerCheckinBtn.disabled = true;

    checkinInfo.textContent =
        `Ingreso registrado el ${currentReservation.accessRegistration.date} por ${currentReservation.accessRegistration.registeredBy}.`;

    alert("El ingreso del huésped ha sido registrado correctamente.");

}

/*=========================================
  GUARDAR ESTADO DEL PANEL
=========================================*/

function saveAdminState() {

    const activeCard =
        usersContainer.querySelector(".user-card.active");

    const state = {

        userSearch:
            userSearch.value,

        reservationSearch:
            reservationSearch.value,

        selectedUserId:
            activeCard
                ? activeCard.dataset.userId
                : null

    };

    localStorage.setItem(
        "adminPanelState",
        JSON.stringify(state)
    );

}

/*=========================================
  RESTAURAR ESTADO DEL PANEL
=========================================*/

function restoreAdminState() {

    const state =
        JSON.parse(
            localStorage.getItem("adminPanelState")
        );

    if (!state) return;

    userSearch.value =
        state.userSearch || "";

    reservationSearch.value =
        state.reservationSearch || "";

    filterUsers(userSearch.value);

    filterReservations(reservationSearch.value);


    if (state.selectedUserId) {

        const selectedUser =
            users.find(
                user =>
                    String(user.id) ===
                    String(state.selectedUserId)
            );

        if (selectedUser) {

            const selectedCard =
                usersContainer.querySelector(
                    `.user-card[data-user-id="${state.selectedUserId}"]`
                );

            if (selectedCard) {

                selectedCard.classList.add("active");

                showUser(selectedUser);

            }

        }

    }

}

/*=========================================
  EVENTOS
=========================================*/

usersContainer.addEventListener("click", event => {

    const card =
        event.target.closest(".user-card");

    if (!card) return;

    selectUser(card);

});

userSearch.addEventListener("input", () => {

    filterUsers(userSearch.value);

    saveAdminState();

});

reservationSearch.addEventListener("input", () => {

    filterReservations(reservationSearch.value);

    saveAdminState();

});

/*---------- Checklist ----------*/

checkReservation.addEventListener("change", () => {

    if (!currentReservation) return;

    currentReservation.reservationFound =
        checkReservation.checked;

    localStorage.setItem(

        "currentReservation",

        JSON.stringify(currentReservation)

    );

    updateChecklist(currentReservation);

});

checkPayment.addEventListener("change", () => {

    if (!currentReservation) return;

    currentReservation.payment =
        checkPayment.checked;

    localStorage.setItem(

        "currentReservation",

        JSON.stringify(currentReservation)

    );

    updateChecklist(currentReservation);

});

checkGuest.addEventListener("change", () => {

    if (!currentReservation) return;

    currentReservation.guestVerified =
        checkGuest.checked;

    localStorage.setItem(

        "currentReservation",

        JSON.stringify(currentReservation)

    );

    updateChecklist(currentReservation);

});

/*---------- Registrar ingreso ----------*/

registerCheckinBtn.addEventListener("click", () => {

    registerCheckin();

});

[
    checkReservation,
    checkPayment,
    checkGuest

].forEach(check => {

    check.addEventListener("change", () => {

        updateChecklist(currentReservation);

    });

});

/*=========================================
  INICIALIZACIÓN
=========================================*/

loadUsers();

updateAdminStats();

renderUsers();

loadReservation();

hideUser();

hideReservation();

loadArrivalPreview();

restoreAdminState();