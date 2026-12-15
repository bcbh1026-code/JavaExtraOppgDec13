console.log("script loaded");

const eventSelect = document.getElementById("Valgtevent");
const antallInput = document.getElementById("antall");
const totalEl = document.getElementById("total");
const form = document.getElementById("bookingForm");
const bekreftelse = document.getElementById("bekreftelse");

// function for price
function calculatePrice() {
  const valgt = eventSelect.options[eventSelect.selectedIndex];
  const pris = Number(valgt.dataset.pris);
  const antall = Number(antallInput.value) || 0;
  const total = pris * antall;
  totalEl.textContent = total;
  return total;
}

// for sending the form
function book(e) {
  e.preventDefault(); // stop the page reloading

  const total = calculatePrice(); // calculate BEFORE resetting
  const event = eventSelect.value;
  const antall = antallInput.value;
  const navn = document.getElementById("navn").value;

  bekreftelse.textContent =
    "Takk, " +
    navn +
    "! Skjemaet er sendt. Du har booket " +
    antall +
    " billett(er) til " +
    event +
    ". Totalpris: " +
    total +
    " kr.";

  form.reset();
  calculatePrice(); // total shows the default event again
}

// finally where html connects with javascript
eventSelect.addEventListener("change", calculatePrice);
antallInput.addEventListener("input", calculatePrice);
form.addEventListener("submit", book);

// Show the correct price when the page loads
calculatePrice();
