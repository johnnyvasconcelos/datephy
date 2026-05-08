import { week_days_eng, getMonthName } from "./datephy-days.mjs";

// date
const input_date = document.querySelector(".datephy-date");
const datephy_return = document.querySelector(".datephy-return");

function getFirstDayOfWeek(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
}

function getDaysInMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function getLastDayInMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

const datephy = document.querySelector(".datephy");
datephy.innerHTML = `<tr class="datephy__week"></tr>`;

const firstDayofWeek = getFirstDayOfWeek();
const dayInMonth = getDaysInMonth();

const datephy__week = document.querySelector(".datephy__week");

for (let row = 0; row < 6; row++) {
  const tr = document.createElement("tr");
  tr.className = "datephy__days";

  for (let col = 0; col < 7; col++) {
    const td = document.createElement("td");
    td.className = "datephy__day";
    tr.appendChild(td);
  }

  datephy.appendChild(tr);
}

const datephy__day = document.querySelectorAll(".datephy__days .datephy__day");

for (let i = 0; i < datephy__day.length; i++) {
  datephy__day[i].addEventListener("click", () => {
    for (let b = 0; b < datephy__day.length; b++) {
      datephy__day[b].classList.remove("datephy__day--active");
    }
    datephy__day[i].classList.add("datephy__day--active");
    input_date.value = datephy__day[i].dataset.date;
    const d = new Date(datephy__day[i].dataset.date + "T00:00:00");
    datephy_return.innerHTML = `${getMonthName(d.getMonth(), "eng")} ${d.getDate()}, ${d.getFullYear()}`;
  });
}

for (let i = 0; i < 7; i++) {
  datephy__week.innerHTML += '<th class="datephy__day"></th>';
}

const datephy__week__day = document.querySelectorAll(
  ".datephy__week .datephy__day",
);

function renderCalendar(date = new Date()) {
  const firstDayofWeek = new Date(
    date.getFullYear(),
    date.getMonth(),
    1,
  ).getDay();
  const dayInMonth = getLastDayInMonth(date);
  const prevLastDay = getLastDayInMonth(
    new Date(date.getFullYear(), date.getMonth() - 1),
  );

  for (let i = 0; i < datephy__day.length; i++) {
    if (i < firstDayofWeek) {
      datephy__day[i].innerText = prevLastDay - firstDayofWeek + 1 + i;
      datephy__day[i].classList.add("datephy__day--inactive");
      datephy__day[i].dataset.date = new Date(
        date.getFullYear(),
        date.getMonth() - 1,
        prevLastDay - firstDayofWeek + 1 + i,
      )
        .toISOString()
        .split("T")[0];
    } else if (i < firstDayofWeek + dayInMonth) {
      datephy__day[i].innerText = i - firstDayofWeek + 1;
      datephy__day[i].classList.add("datephy__day--current");
      datephy__day[i].dataset.date = new Date(
        date.getFullYear(),
        date.getMonth(),
        i - firstDayofWeek + 1,
      )
        .toISOString()
        .split("T")[0];
    } else {
      datephy__day[i].innerText = i - (firstDayofWeek + dayInMonth) + 1;
      datephy__day[i].classList.add("datephy__day--inactive");
      datephy__day[i].dataset.date = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        i - (firstDayofWeek + dayInMonth) + 1,
      )
        .toISOString()
        .split("T")[0];
    }
  }
}

renderCalendar();

for (let i = 0; i < datephy__week__day.length; i++) {
  datephy__week__day[i].innerText = week_days_eng[i];
}
