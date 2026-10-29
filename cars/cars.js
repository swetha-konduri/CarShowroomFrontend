const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const maxPriceFilter = document.getElementById("maxPriceFilter");
const sortOrder = document.getElementById("sortOrder");
const savedCarsToggle = document.getElementById("savedCarsToggle");
const resetFilters = document.getElementById("resetFilters");
const carsContainer = document.getElementById("carsContainer");
const resultsSummary = document.getElementById("resultsSummary");
const emptyState = document.getElementById("emptyState");
const savedCarsKey = "swethaLuxurySavedCars";
const cars = Array.from(carsContainer.querySelectorAll(".car-card")).map((card, index) => {
    const name = card.querySelector("h2").textContent.trim();
    const priceText = Array.from(card.querySelectorAll("p"))
        .find((paragraph) => paragraph.textContent.includes("Price:"))?.textContent ?? "";
    const price = Number(priceText.replace(/[^\d]/g, ""));

    return {
        card,
        name,
        brand: name.split(" ")[0],
        price,
        index
    };
});

let storageMessage = "";
let savedCars = loadSavedCars();
let showSavedCars = false;

function loadSavedCars() {
    try {
        const storedCars = JSON.parse(localStorage.getItem(savedCarsKey) ?? "[]");
        return Array.isArray(storedCars)
            ? storedCars.filter((name) => typeof name === "string")
            : [];
    } catch (error) {
        console.error("Could not load saved cars.", error);
        storageMessage = " Saved cars could not be loaded from this browser.";
        return [];
    }
}

function saveCars() {
    try {
        localStorage.setItem(savedCarsKey, JSON.stringify(savedCars));
    } catch (error) {
        console.error("Could not save cars.", error);
        storageMessage = " Could not save your cars. Check your browser storage settings.";
        resultsSummary.textContent += storageMessage;
        return false;
    }
    storageMessage = "";
    return true;
}

function showDetails(button) {
    const card = button.closest(".car-card");
    const carName = card.querySelector("h2").textContent.trim();
    const details = card.querySelectorAll("p");

    alert(
        "🚗 " + carName +
        "\n\n" + details[0].textContent +
        "\n" + details[1].textContent +
        "\n\nAvailable for Booking"
    );
}

function addFavoriteButtons() {
    const brands = [...new Set(cars.map((car) => car.brand))].sort((a, b) => a.localeCompare(b));

    brands.forEach((brand) => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });

    cars.forEach(({ card, name }) => {
        const detailsButton = card.querySelector("button");
        const favoriteButton = document.createElement("button");
        favoriteButton.type = "button";
        favoriteButton.className = "favorite-button";
        favoriteButton.addEventListener("click", () => toggleSavedCar(name));
        card.insertBefore(favoriteButton, detailsButton);
        updateFavoriteButton(favoriteButton, name);
    });
}

function updateFavoriteButton(button, name) {
    const isSaved = savedCars.includes(name);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", `${isSaved ? "Remove" : "Save"} ${name} ${isSaved ? "from" : "to"} saved cars`);
    button.textContent = isSaved ? "♥ Saved" : "♡ Save";
}

function toggleSavedCar(name) {
    const wasSaved = savedCars.includes(name);
    savedCars = wasSaved
        ? savedCars.filter((savedName) => savedName !== name)
        : [...savedCars, name];

    if (!saveCars()) {
        savedCars = wasSaved
            ? [...savedCars, name]
            : savedCars.filter((savedName) => savedName !== name);
        return;
    }

    renderCars();
}

function renderCars() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedBrand = brandFilter.value;
    const maxPrice = Number(maxPriceFilter.value);
    const hasMaxPrice = maxPriceFilter.value !== "";
    const filteredCars = cars.filter(({ name, brand, price }) => {
        const matchesSearch = name.toLowerCase().includes(query);
        const matchesBrand = !selectedBrand || brand === selectedBrand;
        const matchesPrice = !hasMaxPrice || price <= maxPrice;
        const matchesSaved = !showSavedCars || savedCars.includes(name);
        return matchesSearch && matchesBrand && matchesPrice && matchesSaved;
    });

    filteredCars.sort((first, second) => {
        if (sortOrder.value === "price-low") return first.price - second.price;
        if (sortOrder.value === "price-high") return second.price - first.price;
        if (sortOrder.value === "name") return first.name.localeCompare(second.name);
        return first.index - second.index;
    });

    filteredCars.forEach(({ card }) => carsContainer.appendChild(card));
    cars.forEach(({ card }) => {
        card.hidden = !filteredCars.some((car) => car.card === card);
    });

    resultsSummary.textContent = `Showing ${filteredCars.length} of ${cars.length} cars${storageMessage}`;
    emptyState.hidden = filteredCars.length !== 0;
    savedCarsToggle.setAttribute("aria-pressed", String(showSavedCars));
    savedCarsToggle.textContent = showSavedCars ? "♥ Showing saved" : "♡ Saved cars";
}

function resetCarFilters() {
    searchInput.value = "";
    brandFilter.value = "";
    maxPriceFilter.value = "";
    sortOrder.value = "featured";
    showSavedCars = false;
    renderCars();
}

searchInput.addEventListener("input", renderCars);
brandFilter.addEventListener("change", renderCars);
maxPriceFilter.addEventListener("input", renderCars);
sortOrder.addEventListener("change", renderCars);
savedCarsToggle.addEventListener("click", () => {
    showSavedCars = !showSavedCars;
    renderCars();
});
resetFilters.addEventListener("click", resetCarFilters);

addFavoriteButtons();
renderCars();