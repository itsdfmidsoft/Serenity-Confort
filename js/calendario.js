const calendar = document.getElementById("calendar");

const today = new Date();

//console.log(today);

const currentDay = today.getDate();
const currentMonth = today.getMonth();
const currentYear = today.getFullYear();

const months = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
];

const weekDays = [
    "L",
    "M",
    "M",
    "J",
    "V",
    "S",
    "D"
];

calendar.innerHTML = `
<h3 class="calendar-title">
${months[currentMonth]} ${currentYear}
</h3>

<div class="weekdays"></div>

<div class="calendar-grid"></div>
`;

const weekdaysContainer = document.querySelector(".weekdays");

weekDays.forEach(day => {

    weekdaysContainer.innerHTML += `
        <div class="weekday">
            ${day}
        </div>
    `;

});

const firstDay = new Date(currentYear, currentMonth, 1).getDay();

const startDay = firstDay === 0 ? 6 : firstDay - 1;

const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
).getDate();

const reservedDates =
    getReservedDates();

//console.log(daysInMonth);

function getReservedDates() {

    const history =
        JSON.parse(
            localStorage.getItem("reservationHistory")
        ) || [];

    const reservedDates = [];

    history.forEach(reservation => {

        if (!reservation.checkIn || !reservation.checkOut) {
            return;
        }

        const start =
            new Date(reservation.checkIn + "T00:00:00");

        const end =
            new Date(reservation.checkOut + "T00:00:00");

        const current =
            new Date(start);

        while (current <= end) {

            const year =
                current.getFullYear();

            const month =
                String(current.getMonth() + 1).padStart(2, "0");

            const day =
                String(current.getDate()).padStart(2, "0");

            reservedDates.push(
                `${year}-${month}-${day}`
            );

            current.setDate(
                current.getDate() + 1
            );

        }

    });

    return reservedDates;

}

const calendarGrid =
    document.querySelector(".calendar-grid");

for (let i = 0; i < startDay; i++) {

    calendarGrid.innerHTML += `
        <div class="empty-day"></div>
    `;

}
for (let day = 1; day <= daysInMonth; day++) {

    const isToday =
        day === currentDay;


    const isoDate =
        `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;


    const isReserved =
        reservedDates.includes(isoDate);


    calendarGrid.innerHTML += `
        <div class="calendar-day
            ${isToday ? "today" : ""}
            ${isReserved ? "reserved" : ""}">
            ${day}
        </div>
    `;

}