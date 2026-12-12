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
