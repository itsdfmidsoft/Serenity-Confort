verificarSesion();

/*=========================================
  VARIABLES GLOBALES
=========================================*/

let currentApartment = null;

/*---------- Campos de la reserva ----------*/

const checkInInput =
  document.getElementById("checkInDate");

const checkOutInput =
  document.getElementById("checkOutDate");

/*---------- Resumen ----------*/

const summaryCalculation =
  document.getElementById("summaryCalculation");

const summaryNightPriceLabel =
  document.getElementById("summaryNightPriceLabel");

const summaryNightPrice =
  document.getElementById("summaryNightPrice");

const summaryNights =
  document.getElementById("summaryNights");

const summarySubtotal =
  document.getElementById("summarySubtotal");

const summaryCleaningLabel =
  document.getElementById("summaryCleaningLabel");

const summaryCleaning =
  document.getElementById("summaryCleaning");

const summaryTaxesLabel =
  document.getElementById("summaryTaxesLabel");

const summaryTaxes =
  document.getElementById("summaryTaxes");

const summaryTotalLabel =
  document.getElementById("summaryTotalLabel");

const summaryTotal =
  document.getElementById("summaryTotal");

/*---------- Huéspedes ----------*/

const adultsInput =
  document.getElementById("adultsInput");

const childrenInput =
  document.getElementById("childrenInput");


/*---------- Notas de la reserva por parte del huesped ----------*/

const guestNotesInput =
  document.getElementById("guestNotes");

/*---------- Botones ----------*/

const backButton =
  document.getElementById("backToDetail");

const continueButton =
  document.querySelector(".primary-btn");

/*=========================================
  FORMATEAR PRECIOS
=========================================*/

function formatPrice(value) {

  return `$${value.toLocaleString("es-CO")}`;

}

/*=========================================
  FECHAS RESERVADAS
=========================================*/

function getReservedRanges() {

  if (!currentApartment) return [];

  const history =
    JSON.parse(localStorage.getItem("reservationHistory")) || [];

  return history

    .filter(item => item.apartmentId === currentApartment.id)

    .map(item => {

      const end =
        new Date(item.checkOut);

      return {

        from: item.checkIn,

        // Flatpickr considera "to" inclusivo.
        // Dejamos el checkout también bloqueado.
        to: end.toISOString().split("T")[0]

      };

    });

}

/*=========================================
  VALIDAR DÍA RESERVADO
=========================================*/

function isReserved(date) {

  const ranges = getReservedRanges();

  return ranges.some(range => {

    return date >= range.from &&
      date <= range.to;

  });

}

/*=========================================
  CARGAR RESERVA DEL APARTAMENTO
=========================================*/

function loadReservation() {

  const params =
    new URLSearchParams(window.location.search);

  const id =
    Number(params.get("id"));

  // VALIDAR QUE EXISTA EL ID

  if (!id) {

    window.location.href =
      "SerenityPlaces.html";

    return;

  }

  const apartment =
    apartments.find(item => item.id === id);

  // VALIDAR QUE EL APARTAMENTO EXISTA

  if (!apartment) {

    window.location.href =
      "SerenityPlaces.html";

    return;

  }

  currentApartment = apartment;

  adultsInput.max = apartment.adults;
  childrenInput.max = apartment.children;

  adultsInput.value = 1;
  childrenInput.value = 0;


  // IMAGEN PORTADA APARTAMENTO
  document.getElementById("reservationImage").src =
    apartment.coverImage;

  // TITULO APARTAMENTO IMAGEN
  document.getElementById("reservationImage").alt =
    apartment.title;

  // TITULO APARTAMENTO RESERVADO
  document.getElementById("reservationTitle").textContent =
    apartment.title;

  // CAPACIDAD MÁXIMA DE HUESPEDES
  document.getElementById("reservationCapacity").textContent =
    `Ideal para ${apartment.capacity} huéspedes`;

  // NOTA DE CAPACIDAD DE HUÉSPEDES

  const childrenText = apartment.children > 0

    ? ` y <strong>${apartment.children} niño${apartment.children !== 1 ? "s" : ""}</strong>.`

    : ".";

  document.getElementById("reservationNote").innerHTML =

    `Este apartamento admite hasta 
    <strong>${apartment.adults} adulto${apartment.adults !== 1 ? "s" : ""}</strong>${childrenText}`;

  // DIRECCIÓN DEL LUGAR (APARTAMENTO)
  document.getElementById("reservationAddress").textContent =
    apartment.address;

  // RATING DEL APARTAMENTO
  document.getElementById("reservationRating").textContent =

    apartment.reviews === 0

      ? "Nuevo alojamiento · Sin reseñas aún"

      : `${apartment.rating} ★ · ${apartment.reviews} reseñas`;

  // CARACTERISTICAS
  document.getElementById("reservationBedrooms").textContent =
    `${apartment.bedrooms} Habitación${apartment.bedrooms > 1 ? "es" : ""}`;

  document.getElementById("reservationBathrooms").textContent =
    `${apartment.bathrooms} Baño${apartment.bathrooms > 1 ? "s" : ""}`;

  document.getElementById("reservationAdults").textContent =
    `${apartment.adults} Adultos máximo`;

  document.getElementById("reservationChildren").textContent =

    apartment.children > 0

      ? `${apartment.children} Niño${apartment.children !== 1 ? "s" : ""} máximo`

      : "No se permiten niños";

  // MASCOTAS

  const petPolicy = apartment.petsAllowed

    ? "Se permiten mascotas"

    : "No se permiten mascotas";


  document.getElementById("reservationPets").textContent =
    petPolicy;

  document.getElementById("reservationPetPolicy").textContent =
    petPolicy;

}

/*=========================================
  CONFIGURAR FECHAS
=========================================*/

function setupReservationDates() {

  const today = new Date();

  const reservedRanges =
    getReservedRanges();

  flatpickr(checkInInput, {

    locale: "es",

    static: true,

    altInput: true,
    dateFormat: "Y-m-d",
    altFormat: "d M Y",

    monthSelectorType: "static",

    minDate: today,

    disable: [

      function (date) {

        const iso =
          date.toISOString().split("T")[0];

        if (isReserved(iso)) {

          date.title = "No disponible";

          return true;

        }

        return false;

      }

    ],

    onReady(selectedDates, dateStr, instance) {

      instance.altInput.classList.add("reservation-date-input");

    },

    onDayCreate(dObj, dStr, fp, dayElem) {

      const iso =
        dayElem.dateObj.toISOString().split("T")[0];

      if (isReserved(iso)) {

        dayElem.classList.add("reserved-day");

        dayElem.title =
          "Apartamento reservado";

      }

    },

    onChange(selectedDates) {

      if (!selectedDates.length) return;

      const nextDay = new Date(selectedDates[0]);
      nextDay.setDate(nextDay.getDate() + 1);
      nextDay.setHours(0, 0, 0, 0);

      window.checkOutPicker.set("minDate", nextDay);

      const selectedDate = new Date(selectedDates[0]);
      selectedDate.setHours(0, 0, 0, 0);

      if (checkOutInput.value) {

        const checkOutDate = new Date(checkOutInput.value);
        checkOutDate.setHours(0, 0, 0, 0);

        if (checkOutDate <= selectedDate) {

          window.checkOutPicker.clear();

        }

      }

      updateReservationSummary();

    }

  });

  window.checkOutPicker = flatpickr(checkOutInput, {

    locale: "es",

    static: true,

    altInput: true,
    dateFormat: "Y-m-d",
    altFormat: "d M Y",

    monthSelectorType: "static",

    minDate: today,

    disable: [

      function (date) {

        const iso =
          date.toISOString().split("T")[0];

        if (isReserved(iso)) {

          date.title = "No disponible";

          return true;

        }

        return false;

      }

    ],

    onReady(selectedDates, dateStr, instance) {

      instance.altInput.classList.add("reservation-date-input");

    },

    onDayCreate(dObj, dStr, fp, dayElem) {

      const iso =
        dayElem.dateObj.toISOString().split("T")[0];

      if (isReserved(iso)) {

        dayElem.classList.add("reserved-day");

        dayElem.title =
          "Apartamento reservado";

      }

    },

    onChange() {

      updateReservationSummary();

    }

  });

}

/*=========================================
  CALCULAR NOCHES
=========================================*/

function calculateNights() {

  if (!checkInInput.value || !checkOutInput.value) {

    return 0;

  }

  const checkIn =
    new Date(checkInInput.value);

  const checkOut =
    new Date(checkOutInput.value);

  const difference =
    checkOut - checkIn;

  return difference / (1000 * 60 * 60 * 24);

}

/*=========================================
  VALIDAR DISPONIBILIDAD DEL RANGO
=========================================*/

function isDateRangeAvailable(checkIn, checkOut) {

  if (!currentApartment) return false;

  const history =
    JSON.parse(localStorage.getItem("reservationHistory")) || [];

  const start =
    new Date(checkIn);

  const end =
    new Date(checkOut);

  return !history.some(reservation => {

    /*-----------------------------------------
      SOLO COMPARAR RESERVAS DEL MISMO APARTAMENTO
    -----------------------------------------*/

    if (
      reservation.apartmentId !== currentApartment.id
    ) {

      return false;

    }

    const reservedStart =
      new Date(reservation.checkIn);

    const reservedEnd =
      new Date(reservation.checkOut);

    return (
      start <= reservedEnd &&
      end >= reservedStart
    );

  });

}

/*=========================================
  ACTUALIZAR RESUMEN DE LA RESERVA
=========================================*/

function updateReservationSummary() {

  if (!currentApartment) return;

  const nights =
    calculateNights();

  if (nights <= 0) {

    summaryCalculation.style.display = "none";

    summaryNightPriceLabel.style.display = "";
    summaryNightPrice.textContent =
      formatPrice(currentApartment.price);

    summaryNights.textContent = "--";

    summarySubtotal.textContent = "--";

    summaryCleaningLabel.style.display = "none";
    summaryCleaning.textContent = "--";

    summaryTaxesLabel.style.display = "none";
    summaryTaxes.textContent = "--";

    summaryTotalLabel.style.display = "none";
    summaryTotal.textContent = "--";

    return;

  }

  summaryCalculation.style.display = "";

  summaryNightPriceLabel.style.display = "";
  summaryNightPriceLabel.textContent =
    "Tarifa por día";

  summaryCleaningLabel.style.display = "";
  summaryCleaningLabel.textContent =
    "Limpieza";

  summaryTaxesLabel.style.display = "";
  summaryTaxesLabel.textContent =
    "Impuestos";

  summaryTotalLabel.style.display = "";
  summaryTotalLabel.textContent =
    "Total";

  const subtotal =
    nights * currentApartment.price;

  const cleaning =
    currentApartment.cleaningFee;

  const taxes =
    Math.round(subtotal * currentApartment.taxRate);

  const total =
    subtotal + cleaning + taxes;


  summaryNightPrice.textContent =
    formatPrice(currentApartment.price);

  summaryNights.textContent =
    `Duración · ${nights} día${nights !== 1 ? "s" : ""}`;

  summarySubtotal.textContent =
    formatPrice(subtotal);

  summaryCleaning.textContent =
    formatPrice(cleaning);

  summaryTaxes.textContent =
    formatPrice(taxes);

  summaryTotal.textContent =
    formatPrice(total);

}

/*=========================================
  VALIDAR HUÉSPEDES
=========================================*/

function validateGuests() {

  if (!currentApartment) return;

  // ADULTOS

  if (Number(adultsInput.value) > currentApartment.adults) {

    adultsInput.value =
      currentApartment.adults;

  }

  if (Number(adultsInput.value) < 1) {

    adultsInput.value = 1;

  }

  // NIÑOS

  if (Number(childrenInput.value) > currentApartment.children) {

    childrenInput.value =
      currentApartment.children;

  }

  if (Number(childrenInput.value) < 0) {

    childrenInput.value = 0;

  }

}

/*=========================================
  VALIDAR RESERVA
=========================================*/

function validateReservation() {

  if (!checkInInput.value) {

    alert("Selecciona la fecha de llegada.");
    checkInInput.focus();
    return false;

  }

  if (!checkOutInput.value) {

    alert("Selecciona la fecha de salida.");
    checkOutInput.focus();
    return false;

  }

  if (calculateNights() <= 0) {

    alert("La fecha de salida debe ser posterior a la fecha de llegada.");
    checkOutInput.focus();
    return false;

  }

  if (

    !isDateRangeAvailable(

      checkInInput.value,

      checkOutInput.value

    )

  ) {

    alert(

      "Las fechas seleccionadas ya se encuentran ocupadas. Selecciona otro período."

    );

    return false;

  }

  return true;

}

/*=========================================
  GUARDAR RESERVA TEMPORAL
=========================================*/

function saveReservation() {

  if (!currentApartment) return;

  const nights = calculateNights();

  const subtotal = nights * currentApartment.price;

  const cleaning = currentApartment.cleaningFee;

  const taxes = Math.round(subtotal * currentApartment.taxRate);

  const total = subtotal + cleaning + taxes;

  const sesion =
    JSON.parse(
      localStorage.getItem("sesionActiva")
    );

  const reservation = {

    /*---------- Usuario ----------*/

    userId:
      sesion
        ? sesion.id
        : null,

    /*---------- Apartamento ----------*/

    apartmentId: currentApartment.id,

    apartmentTitle: currentApartment.title,

    apartmentType: currentApartment.type,

    apartmentAddress: currentApartment.address,

    apartmentCity: currentApartment.city,

    apartmentRegion: currentApartment.region,

    apartmentLocation: `${currentApartment.city}, ${currentApartment.region}`,

    apartmentImage: currentApartment.coverImage,

    /*---------- Reserva ----------*/

    checkIn: checkInInput.value,

    checkOut: checkOutInput.value,

    nights,

    adults: Number(adultsInput.value),

    children: Number(childrenInput.value),

    guestNotes: guestNotesInput.value,

    /*---------- Pago ----------*/

    pricePerNight: currentApartment.price,

    subtotal,

    cleaning,

    taxes,

    total
  };

  localStorage.setItem(
    "currentReservation",
    JSON.stringify(reservation)
  );

}

/*=========================================
  EVENTOS
=========================================*/

adultsInput.addEventListener("change", () => {

  validateGuests();

  updateReservationSummary();

});

childrenInput.addEventListener("change", () => {

  validateGuests();

  updateReservationSummary();

});

/*=========================================
  VOLVER A DETALLE DE APARTAMENTO
=========================================*/

backButton.addEventListener("click", (event) => {

  event.preventDefault();


  if (!currentApartment) return;


  window.location.href =
    `Detalle_apartamento.html?id=${currentApartment.id}`;


});

/*=========================================
  CONTINUAR AL PAGO
=========================================*/

continueButton.addEventListener("click", (event) => {

  event.preventDefault();

  if (!validateReservation()) return;

  saveReservation();


  window.location.href =
    `Metodo_de_pago.html?id=${currentApartment.id}`;


});

/*=========================================
  INICIALIZAR MÓDULO
=========================================*/

function initReservation() {

  loadReservation();

  setupReservationDates();

  validateGuests();

  updateReservationSummary();

}

initReservation();