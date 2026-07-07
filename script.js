const cars = [
  {
    id: "land-cruiser-2025",
    name: "Land Cruiser 300 series 2025",
    price: 850,
    image: "assets/land-cruiser-2025.jpg",
    category: "Premium SUV",
    tags: ["premium", "suv", "diesel"],
    seats: "7 seater",
    engine: "Diesel",
    mileage: "200km per day",
    excess: "$1/km excess",
    note: "Executive luxury SUV"
  },
  {
    id: "land-cruiser-2023",
    name: "Land Cruiser 300 Series 2023",
    price: 700,
    oldPrice: 800,
    image: "assets/land-cruiser-2023.jpg",
    category: "Premium SUV",
    tags: ["premium", "suv", "diesel"],
    seats: "7 seater",
    engine: "Diesel",
    mileage: "200km per day",
    excess: "$1/km excess",
    note: "Automatic transmission"
  },
  {
    id: "ford-raptor",
    name: "Ford Raptor",
    price: 450,
    image: "assets/ford-raptor.jpg",
    category: "Truck",
    tags: ["truck", "premium", "diesel"],
    seats: "Double cab",
    engine: "3.0L engine",
    mileage: "200km daily",
    excess: "$1/km excess",
    note: "Power, space and comfort"
  },
  {
    id: "hilux",
    name: "Toyota Hilux GD6",
    price: 160,
    image: "assets/hilux.jpg",
    category: "Truck",
    tags: ["truck", "diesel"],
    seats: "Double cab",
    engine: "Diesel",
    mileage: "200km free",
    excess: "70c/km excess",
    note: "Rugged daily rental"
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner GD6",
    price: 160,
    image: "assets/fortuner.jpg",
    category: "SUV",
    tags: ["suv", "diesel"],
    seats: "7 seater",
    engine: "Diesel engine",
    mileage: "200km free",
    excess: "70c/km excess",
    note: "Automatic transmission"
  },
  {
    id: "mazda-cx5",
    name: "Mazda CX5 2018",
    price: 100,
    image: "assets/mazda-cx5.jpg",
    category: "Mid SUV",
    tags: ["suv", "petrol"],
    seats: "5 seater",
    engine: "Petrol",
    mileage: "200km free",
    excess: "70c/km excess",
    note: "Comfortable mid SUV"
  },
  {
    id: "xtrail",
    name: "Nissan X-Trail T32",
    price: 90,
    image: "assets/xtrail.jpg",
    category: "SUV",
    tags: ["suv", "petrol", "budget"],
    seats: "5 seater",
    engine: "Petrol",
    mileage: "200km free",
    excess: "70c/km excess",
    note: "Reliable daily SUV"
  },
  {
    id: "nissan-note",
    name: "Nissan Note",
    price: 40,
    image: "assets/nissan-note.jpg",
    category: "City Car",
    tags: ["budget", "petrol", "city"],
    seats: "5 seater",
    engine: "Petrol",
    mileage: "200km free",
    excess: "60c/km excess",
    note: "Automatic transmission"
  }
];

const filters = [
  { label: "All", value: "all" },
  { label: "Premium", value: "premium" },
  { label: "SUVs", value: "suv" },
  { label: "Trucks", value: "truck" },
  { label: "Budget", value: "budget" }
];

const grid = document.querySelector("#carGrid");
const filterPills = document.querySelector("#filterPills");
const search = document.querySelector("#fleetSearch");
const featureImage = document.querySelector("#featureImage");
const featureBadge = document.querySelector("#featureBadge");
const featureName = document.querySelector("#featureName");
const featurePrice = document.querySelector("#featurePrice");
const featureSpecs = document.querySelector("#featureSpecs");
const featureRequest = document.querySelector("#featureRequest");
const vehicleSelect = document.querySelector("#vehicleSelect");
const bookingForm = document.querySelector("#bookingForm");
const emailDraft = document.querySelector("#emailDraft");
const formNote = document.querySelector("#formNote");

let activeFilter = "all";
let selectedCar = cars[0];

function priceLabel(car) {
  const old = car.oldPrice ? ` <span class="old-price">US$${car.oldPrice}</span>` : "";
  return `US$${car.price}/day${old}`;
}

function carMatches(car, query) {
  const searchable = [car.name, car.category, car.seats, car.engine, car.mileage, car.excess, car.note, ...car.tags]
    .join(" ")
    .toLowerCase();
  const filterMatches = activeFilter === "all" || car.tags.includes(activeFilter);
  return filterMatches && searchable.includes(query.toLowerCase().trim());
}

function renderFilters() {
  filterPills.innerHTML = filters
    .map(
      (filter) =>
        `<button class="filter-pill ${filter.value === activeFilter ? "active" : ""}" type="button" data-filter="${filter.value}">${filter.label}</button>`
    )
    .join("");
}

function renderCars() {
  const query = search.value || "";
  const visibleCars = cars.filter((car) => carMatches(car, query));

  if (!visibleCars.length) {
    grid.innerHTML = '<div class="empty-state">No vehicles match that search yet. Try another model, fuel type or category.</div>';
    return;
  }

  grid.innerHTML = visibleCars
    .map(
      (car, index) => `
        <button class="car-card" type="button" data-id="${car.id}" style="animation-delay:${index * 70}ms">
          <img src="${car.image}" alt="${car.name}">
          <span class="sr-only">View ${car.name}</span>
          <div class="car-card-content">
            <div class="car-card-topline">
              <span class="car-card-tag">${car.category}</span>
              <span class="car-card-price">US$${car.price}/day</span>
            </div>
            <h3>${car.name}</h3>
            <div class="car-card-meta">
              <span>${car.seats}</span>
              <span>${car.engine}</span>
              <span>${car.mileage}</span>
            </div>
          </div>
        </button>`
    )
    .join("");
}

function setFeature(car) {
  selectedCar = car;
  featureImage.src = car.image;
  featureImage.alt = car.name;
  featureBadge.textContent = car.category;
  featureName.textContent = car.name;
  featurePrice.innerHTML = priceLabel(car);
  featureSpecs.innerHTML = [
    ["Seats", car.seats],
    ["Engine", car.engine],
    ["Mileage", car.mileage],
    ["Excess", car.excess],
    ["Note", car.note]
  ]
    .map(([label, value]) => `<li><strong>${label}</strong><span>${value}</span></li>`)
    .join("");
  vehicleSelect.value = car.id;
}

function renderVehicleOptions() {
  vehicleSelect.innerHTML = cars.map((car) => `<option value="${car.id}">${car.name} - US$${car.price}/day</option>`).join("");
}

function selectedFormCar() {
  return cars.find((car) => car.id === vehicleSelect.value) || selectedCar;
}

function bookingMessage() {
  const data = new FormData(bookingForm);
  const car = selectedFormCar();
  return [
    "Hello Luxe Car Rental, I would like to make a booking request.",
    "",
    `Name: ${data.get("name") || ""}`,
    `Contact: ${data.get("contact") || ""}`,
    `Vehicle: ${car.name} - US$${car.price}/day`,
    `Pickup date: ${data.get("date") || "To be confirmed"}`,
    `Trip details: ${data.get("details") || "To be confirmed"}`
  ].join("\n");
}

filterPills.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilters();
  renderCars();
});

search.addEventListener("input", renderCars);

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-id]");
  if (!card) return;
  const car = cars.find((item) => item.id === card.dataset.id);
  setFeature(car);
  document.querySelector(".feature-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

featureRequest.addEventListener("click", () => {
  vehicleSelect.value = selectedCar.id;
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  formNote.textContent = `${selectedCar.name} added to your request.`;
});

vehicleSelect.addEventListener("change", () => {
  setFeature(selectedFormCar());
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const message = encodeURIComponent(bookingMessage());
  formNote.textContent = "Opening WhatsApp with your booking request.";
  window.open(`https://wa.me/263782491266?text=${message}`, "_blank", "noopener,noreferrer");
});

emailDraft.addEventListener("click", () => {
  if (!bookingForm.reportValidity()) return;
  const subject = encodeURIComponent(`Booking request: ${selectedFormCar().name}`);
  const body = encodeURIComponent(bookingMessage());
  formNote.textContent = "Opening your email app with the draft.";
  window.location.href = `mailto:luxecarental@gmail.com?subject=${subject}&body=${body}`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".section-reveal").forEach((item) => revealObserver.observe(item));

renderFilters();
renderCars();
renderVehicleOptions();
setFeature(cars[0]);
