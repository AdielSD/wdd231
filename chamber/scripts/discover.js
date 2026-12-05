import { limaPlaces } from "../data/discover-data.mjs";

const container = document.querySelector("#places-container");

limaPlaces.forEach((place, index) => {
  const card = document.createElement("article");
  const figure = document.createElement("figure");
  const img = document.createElement("img");

  img.src = place.image;
  img.alt = place.name;
  img.width = 300;
  img.height = 200;

  let imgPriority = "";
  if (index === 0) {
    imgPriority = 'fetchpriority="high"';
  } else if (index >= 4) {
    imgPriority = 'loading="lazy"';
  }

  figure.appendChild(img);

  card.innerHTML = `
    <h2>${place.name}</h2>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="btn">Learn More</button>
  `;

  card.classList.add(`place${index + 1}`);
  card.prepend(figure);
  container.appendChild(card);
});