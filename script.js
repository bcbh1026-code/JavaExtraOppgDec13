console.log("script loaded");

const form = document.getElementById("bookingForm");
const eventSelect = document.getElementById("Valgtevent");
const antallInput = document.getElementById("antall");
const total = document.getElementById("total");
const summary = document.getElementById("summary");
const newBookingBtn = document.getElementById("newBookingBtn");

//  Show the price
function showPrice() {
  const chosen = eventSelect.options[eventSelect.selectedIndex];
  const price = Number(chosen.dataset.pris);
  const tickets = Number(antallInput.value);
  total.textContent = price * tickets;
}

// Send the booking
function sendBooking(e) {
  e.preventDefault(); // reloading prevention

  document.getElementById("sumEvent").textContent = eventSelect.value;
  document.getElementById("sumAntall").textContent = antallInput.value;
  document.getElementById("sumNavn").textContent =
    document.getElementById("navn").value;
  document.getElementById("sumEpost").textContent =
    document.getElementById("epost").value;
  document.getElementById("sumTotal").textContent = total.textContent;
  document.getElementById("bekreftelse").textContent =
    "Takk! Bookingen er sendt.";

  form.hidden = true; // hide the form when clicked
  summary.hidden = false; // show the summary
}

// Start a new booking
function newBooking() {
  form.reset(); // clear form
  showPrice(); // price for the first event again
  summary.hidden = true; // hide the summary
  form.hidden = false; // show the form
}

// Connect the HTML to the functions, java and html conections
eventSelect.addEventListener("change", showPrice);
antallInput.addEventListener("input", showPrice);
form.addEventListener("submit", sendBooking);
newBookingBtn.addEventListener("click", newBooking);

//  Run once when the page opens
showPrice();
