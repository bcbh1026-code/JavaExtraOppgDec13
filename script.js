let pris = 0;

function velg(n, p) {
  event.value = n;
  pris = p;
  oppdater();
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
}

function oppdater() {
  let a = +antall.value || 0;
  total.textContent = pris * a;
  oppsummering.textContent = event.value
    ? `${event.value} – ${a} billett(er), ${pris * a} kr`
    : "Velg et event for å starte.";
}

function book(e) {
  e.preventDefault();
  bekreftelse.style.display = "block";
  bekreftelse.textContent = `Takk, ${navn.value}! Bookingen er bekreftet. Bekreftelse sendt til ${epost.value}.`;
  e.target.reset();
  pris = 0;
  total.textContent = 0;
  oppsummering.textContent = "Ny booking kan startes.";
}

let valgtPris = 0;

function velgEvent(kort) {
  // highlight the chosen card
  document
    .querySelectorAll(".event")
    .forEach((e) => e.classList.remove("valgt"));
  kort.classList.add("valgt");

  // fill the form
  document.getElementById("event").value = kort.dataset.navn;
  valgtPris = Number(kort.dataset.pris);
  oppdater();

  // scroll down to the booking form
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

function oppdater() {
  const antall = Number(document.getElementById("antall").value) || 0;
  document.getElementById("total").textContent = antall * valgtPris;
}

function book(e) {
  e.preventDefault(); // stop the page from reloading
  const navn = document.getElementById("navn").value;
  const event = document.getElementById("event").value;
  const antall = document.getElementById("antall").value;
  alert(
    "Takk, " +
      navn +
      "! Du har booket " +
      antall +
      " billett(er) til " +
      event +
      ".",
  );
  e.target.reset();
  valgtPris = 0;
  oppdater();
  document
    .querySelectorAll(".event")
    .forEach((el) => el.classList.remove("valgt"));
}
