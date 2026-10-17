verificarSesion();

/*=========================================
  CONTENEDOR DEL CATÁLOGO
=========================================*/

const apartmentsGrid = document.getElementById("apartmentsGrid");

/*=========================================
  CREAR TARJETA DE APARTAMENTO
=========================================*/

function createApartmentCard(apartment) {

    return `

        <div class="apartment-card">

            <img
                src="${apartment.coverImage}"
                class="apartment-image"
                alt="${apartment.title}">

            <div class="card-content">

                <div class="card-header">

                    <h4 class="card-title">
                        ${apartment.title}
                    </h4>

                    <span class="card-price">
                        ${apartment.priceLabel}
                    </span>

                </div>

                <p class="card-description">
                    ${apartment.description}
                </p>

                <a
                    href="Detalle_apartamento.html?id=${apartment.id}"
                    class="details-btn">

                    Ver más

                </a>

            </div>

        </div>

    `;

}

/*=========================================
  RENDERIZAR CATÁLOGO
=========================================*/

function renderApartments(apartmentsList) {

    apartmentsGrid.innerHTML = "";

    apartmentsList.forEach(apartment => {

        apartmentsGrid.innerHTML += createApartmentCard(apartment);

    });

}

/*=========================================
  CARGAR CATÁLOGO
=========================================*/

function loadCatalog() {

    if (!apartmentsGrid) return;

    renderApartments(apartments);

}

/*=========================================
  INICIALIZAR MÓDULO
=========================================*/

loadCatalog();

/*=========================================
  FILTROS DEL CATÁLOGO
=========================================*/

const filterType = document.getElementById("filterType");

const filterCity = document.getElementById("filterCity");

const filterPrice = document.getElementById("filterPrice");

const applyFilters = document.getElementById("applyFilters");


function filterApartments() {

    let filteredApartments = apartments;

    console.log("Apartamentos originales:", apartments);

    // FILTRO POR TIPO

    if (filterType && filterType.value !== "all") {

        filteredApartments =
            filteredApartments.filter(apartment =>
                apartment.type === filterType.value
            );

    }

    // FILTRO POR CIUDAD

    if (filterCity && filterCity.value !== "all") {

        filteredApartments =
            filteredApartments.filter(apartment =>
                apartment.city === filterCity.value
            );

    }

    // FILTRO POR PRECIO

    if (filterPrice && filterPrice.value !== "all") {

        filteredApartments =
            filteredApartments.filter(apartment =>
                apartment.price <= Number(filterPrice.value)
            );

    }

    console.log("Filtro precio:", filterPrice.value);

    console.log("Resultado:", filteredApartments);

    renderApartments(filteredApartments);

}


if (applyFilters) {

    applyFilters.addEventListener(
        "click",
        filterApartments
    );

}

/*=========================================
  LIMPIAR FILTROS DEL CATÁLOGO
=========================================*/

const clearFilters =
    document.getElementById("clearFilters");


if (clearFilters) {

    clearFilters.addEventListener(
        "click",
        () => {


            filterType.value = "all";

            filterCity.value = "all";

            filterPrice.value = "all";


            renderApartments(apartments);


        }
    );

}