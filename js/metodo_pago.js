verificarSesion();

/*=========================================
  VARIABLES GLOBALES
=========================================*/

let currentApartment = null;
let currentReservation = null;

/*---------- Resumen del pago ----------*/

const paymentApartmentTitle =
    document.getElementById("paymentApartmentTitle");

const paymentApartmentType =
    document.getElementById("paymentApartmentType");

const paymentApartmentAddress =
    document.getElementById("paymentApartmentAddress");

const paymentPriceLabel =
    document.getElementById("paymentPriceLabel");

const paymentPrice =
    document.getElementById("paymentPrice");

const paymentDurationLabel =
    document.getElementById("paymentDurationLabel");

const paymentSubtotal =
    document.getElementById("paymentSubtotal");

const paymentCleaning =
    document.getElementById("paymentCleaning");

const paymentTaxes =
    document.getElementById("paymentTaxes");

const paymentTotal =
    document.getElementById("paymentTotal");

const paymentInputs =
    document.querySelectorAll('input[name="payment"]');

const btnContinuePayment =
    document.getElementById("btnContinuePayment");

/*=========================================
  FORMATEAR PRECIOS
=========================================*/

function formatPrice(value) {

    return `$${value.toLocaleString("es-CO")}`;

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
  SELECCIÓN DEL MÉTODO DE PAGO
=========================================*/

let selectedPayment = null;

paymentInputs.forEach(input => {

    input.addEventListener("click", function () {

        if (selectedPayment === this) {

            this.checked = false;
            selectedPayment = null;
            return;

        }

        selectedPayment = this;

    });

});

/*=========================================
  VOLVER A MENÚ DE RESERVA
=========================================*/

const btnBackPayment =
    document.querySelector("#btnBackPayment");


if (btnBackPayment) {

    btnBackPayment.addEventListener("click", (event) => {

        event.preventDefault();

        const reservation =
            JSON.parse(localStorage.getItem("currentReservation"));


        if (reservation && reservation.apartmentId) {

            window.location.href =
                `Menu_de_reserva.html?id=${reservation.apartmentId}`;

        } else {

            window.location.href =
                "SerenityPlaces.html";

        }

    });

}

/*=========================================
  VALIDAR MÉTODO DE PAGO
=========================================*/

btnContinuePayment.addEventListener(
    "click",
    validatePaymentMethod
);

function validatePaymentMethod(event) {

    event.preventDefault();

    const selectedPayment =
        document.querySelector('input[name="payment"]:checked');

    if (!selectedPayment) {

        alert("Selecciona un método de pago para continuar.");
        return;

    }

    const reservation =
        JSON.parse(localStorage.getItem("currentReservation"));

    reservation.paymentMethod =
        selectedPayment.value;

    localStorage.setItem(
        "currentReservation",
        JSON.stringify(reservation)
    );

    // Temporalmente se envia a la página de confirmación

    window.location.href =
        "Confirmación_Pago.html";

}

/*=========================================
  CARGAR RESERVA
=========================================*/

function loadReservation() {

    const reservation = JSON.parse(
        localStorage.getItem("currentReservation")
    );

    if (!reservation) {

        window.location.href = "SerenityPlaces.html";
        return;

    }

    currentReservation = reservation;

    if (currentReservation.paymentMethod) {

        const selectedInput = document.querySelector(
            `input[value="${currentReservation.paymentMethod}"]`
        );

        if (selectedInput) {

            selectedInput.checked = true;
            selectedPayment = selectedInput;

        }

    }

}

/*=========================================
  CARGAR APARTAMENTO
=========================================*/

function loadApartment() {

    currentApartment = apartments.find(

        apartment => apartment.id === currentReservation.apartmentId

    );

    if (!currentApartment) {

        window.location.href = "SerenityPlaces.html";
        return;

    }

}

/*=========================================
  ACTUALIZAR RESUMEN DEL PAGO
=========================================*/

function updatePaymentSummary() {

    paymentApartmentTitle.textContent =
        currentReservation.apartmentTitle;

    paymentApartmentType.textContent =
        currentReservation.apartmentType;

    paymentApartmentAddress.textContent =
        currentReservation.apartmentAddress;

    paymentPriceLabel.textContent =
        "Tarifa por día";

    paymentPrice.textContent =
        formatPrice(currentReservation.pricePerNight);

    paymentDurationLabel.textContent =
        `Duración · ${currentReservation.nights} día${currentReservation.nights !== 1 ? "s" : ""}`;

    paymentSubtotal.textContent =
        formatPrice(currentReservation.subtotal);

    paymentCleaning.textContent =
        formatPrice(currentReservation.cleaning);

    paymentTaxes.textContent =
        formatPrice(currentReservation.taxes);

    paymentTotal.textContent =
        formatPrice(currentReservation.total);

}

/*=========================================
  INICIALIZAR MODULO
=========================================*/

function initPayment() {

    if (!validateReservation()) return;

    loadReservation();

    loadApartment();

    updatePaymentSummary();

}

initPayment();