console.log("script loaded");

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const eventSelect = document.getElementById("Valgtevent");
  const antallInput = document.getElementById("antall");
  const totalEl = document.getElementById("total");
  const summary = document.getElementById("summary");
  const newBookingBtn = document.getElementById("newBookingBtn");

  // 1. Calculate the live price
  function calculatePrice() {
    const valgt = eventSelect.options[eventSelect.selectedIndex];
    const pris = Number(valgt.dataset.pris) || 0;
    const antall = Number(antallInput.value) || 0;
    const total = pris * antall;
    totalEl.textContent = total;
    return total;
  }

  // 2. Fill the summary after sending
  function showSummary(total) {
    document.getElementById("sumEvent").textContent = eventSelect.value;
    document.getElementById("sumAntall").textContent = antallInput.value;
    document.getElementById("sumNavn").textContent =
      document.getElementById("navn").value;
    document.getElementById("sumEpost").textContent =
      document.getElementById("epost").value;
    document.getElementById("sumTotal").textContent = total;
    document.getElementById("bekreftelse").textContent =
      "Takk! Bookingen er sendt.";

    summary.hidden = false; // show the summary box
    form.hidden = true; // hide the form while the summary is shown
    summary.scrollIntoView({ behavior: "smooth" });
  }

  // 3. Send the form
  function book(e) {
    e.preventDefault();
    const total = calculatePrice();
    showSummary(total);
  }

  // 4. Reset for a new booking
  function newBooking() {
    form.reset(); // clears name, email, tickets and event
    calculatePrice(); // total matches the default event again
    summary.hidden = true;
    form.hidden = false;
    document.getElementById("navn").focus();
  }

  // Connect events
  eventSelect.addEventListener("change", calculatePrice);
  antallInput.addEventListener("input", calculatePrice);
  form.addEventListener("submit", book);
  newBookingBtn.addEventListener("click", newBooking);

  calculatePrice();
});
