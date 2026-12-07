const tourGrid = document.getElementById("tour-grid");

const destinationFilter = document.getElementById("destination-filter");
const priceFilter = document.getElementById("price-filter");

const resultsCount = document.getElementById("results-count");

function displayTours(tourList) {
  tourGrid.innerHTML = "";

  if (tourList.length === 0) {
    tourGrid.innerHTML = "<p>No tours found. Try another filter.</p>";
  }

  tourList.forEach((tour) => {
    const card = document.createElement("article");
    card.className = "tour-card";

    card.innerHTML = `
      <div class="tour-card__image">
        <img src="${tour.image}" alt="${tour.name}">
      </div>
      <div class="tour-card__content">
        <p class="tour-card__category">${tour.category}</p>
        <h3 class="tour-card__name">${tour.name}</h3>
        <p class="tour-card__destination">📍 ${tour.location}</p>
        <div class="tour-card__footer">
          <p class="tour-card__price">$${tour.price}<span>/ person</span></p>
          <a href="#booking" class="tour-card__link">Explore →</a>
        </div>
      </div>
    `;

    tourGrid.appendChild(card);
  });

  resultsCount.textContent =
    `Showing ${tourList.length} of ${tours.length} tours`;
}

function filterTours() {
  const selectedDestination = destinationFilter.value;
  const selectedPrice = priceFilter.value;

  const filteredTours = tours.filter((tour) => {
    const matchesDestination =
      selectedDestination === "all" ||
      tour.destination === selectedDestination;

    let matchesPrice = true;

    if (selectedPrice === "budget") {
      matchesPrice = tour.price < 1000;
    } else if (selectedPrice === "mid") {
      matchesPrice = tour.price >= 1000 && tour.price <= 1500;
    } else if (selectedPrice === "premium") {
      matchesPrice = tour.price > 1500;
    }

    return matchesDestination && matchesPrice;
  });

  displayTours(filteredTours);
}

destinationFilter.addEventListener("change", filterTours);
priceFilter.addEventListener("change", filterTours);

// Display all tours when page loads
filterTours();