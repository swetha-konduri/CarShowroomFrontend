
const STORAGE_KEY = "cars";

const tableBody = document.getElementById("carTableBody");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");

function loadCars() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveCars(cars) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
}

function money(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "—";

    return "₹" + number.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function safeText(value) {
    return String(value ?? "");
}

function makeCell(text, className = "") {
    const td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
}

function renderCars() {
    const cars = loadCars();
    const query = searchInput.value.trim().toLowerCase();

    const filtered = cars
        .map((car, index) => ({ car, index }))
        .filter(({ car }) =>
            safeText(car.name ?? car.carName ?? car.title)
                .toLowerCase().includes(query)
        );

    tableBody.replaceChildren();

    filtered.forEach(({ car, index }) => {
        const row = document.createElement("tr");
        const name = safeText(car.name ?? car.carName ?? car.title ?? "Unnamed Car");
        const price = car.price ?? 0;
        const rent = car.rent ?? car.rentPerDay ?? car.rentPrice ?? 0;
        const fuel = safeText(car.fuel ?? car.fuelType ?? "Not specified");
        const imageUrl = safeText(car.image ?? car.imageUrl ?? car.img ?? "");
        const description = safeText(car.description ?? "");

        const detailCell = document.createElement("td");
        const info = document.createElement("div");
        info.className = "car-info";

        if (imageUrl) {
            const image = document.createElement("img");
            image.className = "car-image";
            image.src = imageUrl;
            image.alt = name;
            image.loading = "lazy";
            image.addEventListener("error", () => {
                const placeholder = document.createElement("div");
                placeholder.className = "car-image-placeholder";
                placeholder.innerHTML = '<i class="fa-solid fa-car-side"></i>';
                image.replaceWith(placeholder);
            });
            info.appendChild(image);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "car-image-placeholder";
            placeholder.innerHTML = '<i class="fa-solid fa-car-side"></i>';
            info.appendChild(placeholder);
        }

        const textBox = document.createElement("div");
        const nameElement = document.createElement("div");
        nameElement.className = "car-name";
        nameElement.textContent = name;

        const descElement = document.createElement("div");
        descElement.className = "car-description";
        descElement.textContent = description || "Showroom vehicle";

        textBox.append(nameElement, descElement);
        info.appendChild(textBox);
        detailCell.appendChild(info);
        row.appendChild(detailCell);

        row.appendChild(makeCell(money(price), "price-cell"));
        row.appendChild(makeCell(money(rent), "price-cell"));
        row.appendChild(makeCell(fuel));

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "status";
        status.textContent = "Available";
        statusCell.appendChild(status);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "actions";

        const editButton = document.createElement("button");
        editButton.className = "action-btn edit-btn";
        editButton.type = "button";
        editButton.title = "Edit car";
        editButton.setAttribute("aria-label", "Edit " + name);
        editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editButton.addEventListener("click", () => openEditModal(index));

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.type = "button";
        deleteButton.title = "Delete car";
        deleteButton.setAttribute("aria-label", "Delete " + name);
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteButton.addEventListener("click", () => deleteCar(index));

        actions.append(editButton, deleteButton);
        actionCell.appendChild(actions);
        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });

    document.getElementById("totalCars").textContent = cars.length;
    document.getElementById("availableCars").textContent = cars.length;

    const totalValue = cars.reduce((sum, car) => {
        const value = Number(car.price) || 0;
        return sum + value;
    }, 0);

    document.getElementById("inventoryValue").textContent = money(totalValue);
    document.getElementById("showingCount").textContent =
        `Showing ${filtered.length} of ${cars.length} cars`;

    emptyState.hidden = filtered.length > 0;
}

function openEditModal(index) {
    const cars = loadCars();
    const car = cars[index];
    if (!car) return;

    document.getElementById("editIndex").value = index;
    document.getElementById("editName").value =
        car.name ?? car.carName ?? car.title ?? "";

    document.getElementById("editPrice").value = car.price ?? 0;
    document.getElementById("editRent").value =
        car.rent ?? car.rentPerDay ?? car.rentPrice ?? 0;

    document.getElementById("editFuel").value =
        car.fuel ?? car.fuelType ?? "Petrol";

    document.getElementById("editImage").value =
        car.image ?? car.imageUrl ?? car.img ?? "";

    document.getElementById("editDescription").value =
        car.description ?? "";

    editModal.hidden = false;
}

function closeEditModal() {
    editModal.hidden = true;
}

editForm.addEventListener("submit", event => {
    event.preventDefault();

    const cars = loadCars();
    const index = Number(document.getElementById("editIndex").value);

    if (!Number.isInteger(index) || !cars[index]) {
        alert("Car not found. Please refresh the page.");
        closeEditModal();
        renderCars();
        return;
    }

    const car = cars[index];

    car.name = document.getElementById("editName").value.trim();
    car.price = Number(document.getElementById("editPrice").value);
    car.rent = Number(document.getElementById("editRent").value);
    car.fuel = document.getElementById("editFuel").value;
    car.image = document.getElementById("editImage").value.trim();
    car.description = document.getElementById("editDescription").value.trim();

    // Keep older property names in sync, if the existing website uses them.
    if ("carName" in car) car.carName = car.name;
    if ("title" in car) car.title = car.name;
    if ("rentPerDay" in car) car.rentPerDay = car.rent;
    if ("rentPrice" in car) car.rentPrice = car.rent;
    if ("fuelType" in car) car.fuelType = car.fuel;
    if ("imageUrl" in car) car.imageUrl = car.image;
    if ("img" in car) car.img = car.image;

    saveCars(cars);
    closeEditModal();
    renderCars();
    alert("Car details updated successfully!");
});

function deleteCar(index) {
    const cars = loadCars();
    if (!cars[index]) return;

    const name = cars[index].name ?? cars[index].carName ?? "this car";

    if (!confirm(`Are you sure you want to delete ${name}?`)) return;

    cars.splice(index, 1);
    saveCars(cars);
    renderCars();
}

document.getElementById("closeModal").addEventListener("click", closeEditModal);
document.getElementById("cancelEdit").addEventListener("click", closeEditModal);

editModal.addEventListener("click", event => {
    if (event.target === editModal) closeEditModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeEditModal();
});

searchInput.addEventListener("input", renderCars);

document.getElementById("clearSearch").addEventListener("click", () => {
    searchInput.value = "";
    renderCars();
});

window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) renderCars();
});

renderCars();
