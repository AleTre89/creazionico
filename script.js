// ================================================================
// 1. ANNO NEL FOOTER
// Scrive l'anno corrente, così non va aggiornato a mano.
// ================================================================
document.getElementById("anno").textContent = new Date().getFullYear();


// ================================================================
// 2. MENU SU SMARTPHONE
// Al click sull'hamburger aggiunge/toglie la classe "aperto" al menu.
// ================================================================
const bottoneMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav");

bottoneMenu.addEventListener("click", () => {
  const aperto = menu.classList.toggle("aperto");
  bottoneMenu.setAttribute("aria-expanded", aperto);
});

// Quando si clicca una voce, il menu si richiude
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("aperto"));
});


// ================================================================
// 3. FILTRI DELLA GALLERIA
// Ogni bottone ha data-filtro="...", ogni lavoro data-categoria="...".
// Mostriamo solo i lavori la cui categoria corrisponde al filtro.
// ================================================================
const filtri = document.querySelectorAll(".filtro");
const lavori = document.querySelectorAll(".lavoro");

filtri.forEach((bottone) => {
  bottone.addEventListener("click", () => {
    // sposta l'evidenziazione sul bottone cliccato
    filtri.forEach((b) => b.classList.remove("attivo"));
    bottone.classList.add("attivo");

    const scelto = bottone.dataset.filtro;

    lavori.forEach((lavoro) => {
      const daMostrare = scelto === "tutti" || lavoro.dataset.categoria === scelto;
      lavoro.classList.toggle("nascosto", !daMostrare);
    });
  });
});


// ================================================================
// 4. ANIMAZIONE DI COMPARSA
// IntersectionObserver "osserva" i lavori: quando uno entra nello
// schermo gli aggiunge la classe "visibile" (il CSS fa il resto).
// ================================================================
const osservatore = new IntersectionObserver(
  (voci) => {
    voci.forEach((voce) => {
      if (voce.isIntersecting) {
        voce.target.classList.add("visibile");
        osservatore.unobserve(voce.target); // basta una volta
      }
    });
  },
  { threshold: 0.15 } // scatta quando ne è visibile il 15%
);

lavori.forEach((lavoro) => osservatore.observe(lavoro));
