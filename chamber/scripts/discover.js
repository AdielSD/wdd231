import { limaPlaces } from "../data/discover-data.mjs";

const container = document.querySelector("#places-container");

const cards = [];

const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
  visitMessage.textContent =
    "Welcome! There's something new to discover around Lima.🗺";
} else {
  const daysSinceLastVisit = Math.floor(
    (currentVisit - Number(lastVisit)) / (1000 * 60 * 60 * 24)
  );

  if (daysSinceLastVisit === 0) {
    visitMessage.textContent = "Back so soon? The neighborhood is happy to see you!🎊";
  } else if (daysSinceLastVisit === 1) {
    visitMessage.textContent = "You last visited 1 day ago. Welcome back!🌒";
  } else {
    visitMessage.textContent =
      `You last visited ${daysSinceLastVisit} days ago. Welcome back!`;
  }
}

localStorage.setItem("lastVisit", currentVisit);

limaPlaces.forEach((place, index) => {
  const card = document.createElement("article");
  const figure = document.createElement("figure");
  const img = document.createElement("img");

  if (index === 0) {
    img.fetchPriority = "high";
  } else if (index >= 4) {
    img.loading = "lazy";
  }

  img.alt = place.name;
  img.width = 300;
  img.height = 200;
  img.src = place.image;

  figure.appendChild(img);

  card.innerHTML = `
    <h2>${place.name}</h2>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="btn">Learn More</button>
  `;

  card.classList.add(`place${index + 1}`);
  card.prepend(figure);
  cards.push(card);
});

container.replaceChildren(...cards);
container.setAttribute("aria-busy", "false");