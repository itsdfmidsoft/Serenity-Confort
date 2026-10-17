verificarSesion();

/*=========================================
  CARGAR DETALLE DEL APARTAMENTO
=========================================*/

function loadApartment() {

    const params = new URLSearchParams(window.location.search);

    const id = Number(params.get("id"));

    const apartment = apartments.find(item => item.id === id);

    // VALIDACIÓN DEL ID
    if (!apartment) {

        window.location.href = "SerenityPlaces.html";
        return;

    }

    // TÍTULO

    document.getElementById("propertyTitle").textContent =
        apartment.title;


    // UBICACIÓN

    document.getElementById("propertyLocation").textContent =
        `${apartment.city}, ${apartment.country}`;


    // PRECIO

    document.getElementById("propertyPrice").textContent =
        apartment.priceLabel;


    // DESCRIPCIÓN

    document.getElementById("propertyDescription").textContent =
        apartment.description;


    // IMÁGENES PRINCIPALES

    document.getElementById("mainImage").src =
        apartment.coverImage;

    document.getElementById("secondaryImage").src =
        apartment.gallery?.[1] || apartment.coverImage;


    // DIRECCIÓN

    document.getElementById("propertyAddress").textContent =
        apartment.address;


    // RATING

    document.getElementById("ratingScore").textContent =
        `★ ${apartment.rating}`;

    document.getElementById("ratingText").textContent =
        `${apartment.reviews} reseñas`;


    // MAPA

    document.getElementById("propertyMap").src =
        apartment.map;


    // CARGAR COMPONENTES

    loadServices(apartment);

    loadGallery(apartment);

}

/*=========================================
  CARGAR SERVICIOS
=========================================*/

function loadServices(apartment) {

    const servicesList =
        document.getElementById("servicesList");

    if (!servicesList) return;

    servicesList.innerHTML = "";

    apartment.services.forEach(service => {

        servicesList.innerHTML += `
            <li>${service}</li>
        `;

    });

}

/*=========================================
  CARGAR GALERÍA
=========================================*/

function loadGallery(apartment) {

    const galleryGrid =
        document.getElementById("galleryGrid");

    if (!galleryGrid) return;

    galleryGrid.innerHTML = "";

    apartment.gallery.forEach(image => {

        galleryGrid.innerHTML += `
            <img src="${image}" alt="${apartment.title}">
        `;

    });

}

/*=========================================
  CONFIGURAR BOTÓN DE RESERVA
=========================================*/

function setupReservationButton() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    const reserveBtn =
        document.querySelector(".reserve-btn");

    if (!reserveBtn || !id) return;


    reserveBtn.href =
        `Menu_de_reserva.html?id=${id}`;

}

/*=========================================
  MODAL DE GALERÍA
=========================================*/

function openGalleryModal() {

    document.getElementById("galleryModal").style.display = "flex";

}

function closeGalleryModal() {

    document.getElementById("galleryModal").style.display = "none";

}

window.addEventListener("click", (event) => {

    const modal = document.getElementById("galleryModal");

    if (event.target === modal) {

        closeGalleryModal();

    }

});

/*=========================================
  PESTAÑAS DEL APARTAMENTO
=========================================*/

const tabs = document.querySelectorAll(".tab-btn");

const panels = document.querySelectorAll(".tab-panel");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => btn.classList.remove("active"));

        panels.forEach(panel => panel.classList.remove("active"));

        tab.classList.add("active");

        const targetPanel = document.getElementById(tab.dataset.tab);

        if (targetPanel) {

            targetPanel.classList.add("active");

        }

    });

});

/*=========================================
  INICIALIZAR EVENTOS
=========================================*/

const moreImages =
    document.getElementById("moreImages");

if (moreImages) {

    moreImages.addEventListener(
        "click",
        openGalleryModal
    );

}

/*=========================================
  INICIALIZAR MÓDULO
=========================================*/

function initDetailApartment() {

    loadApartment();

    setupReservationButton();

}

initDetailApartment();