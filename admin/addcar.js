document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("addCarForm");
    const message = document.getElementById("formMessage");
    const imageUrl = document.getElementById("imageUrl");
    const previewImage = document.getElementById("previewImage");
    const resetBtn = document.getElementById("resetBtn");
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    const fields = {
        name: document.getElementById("carName"),
        brand: document.getElementById("brand"),
        price: document.getElementById("price"),
        rent: document.getElementById("rent"),
        fuel: document.getElementById("fuel"),
        transmission: document.getElementById("transmission"),
        speed: document.getElementById("speed"),
        mileage: document.getElementById("mileage"),
        category: document.getElementById("category"),
        description: document.getElementById("description")
    };

    function formatPrice(value) {
        return "₹" + Number(value || 0).toLocaleString("en-IN");
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "form-message " + type;
    }

    // Update preview while entering details
    function updatePreview() {
        document.getElementById("previewName").textContent =
            fields.name.value.trim() || "Your Car Name";

        document.getElementById("previewCategory").textContent =
            fields.category.value || "YOUR CAR CATEGORY";

        document.getElementById("previewPrice").textContent =
            formatPrice(fields.price.value);

        document.getElementById("previewFuel").textContent =
            fields.fuel.value || "Fuel type";

        document.getElementById("previewSpeed").textContent =
            fields.speed.value ? fields.speed.value + " km/h" : "Top speed";

        document.getElementById("previewTransmission").textContent =
            fields.transmission.value || "Transmission";

        document.getElementById("previewDescription").textContent =
            fields.description.value.trim() ||
            "Your car description will appear here.";
    }

    Object.values(fields).forEach(function (field) {
        field.addEventListener("input", updatePreview);
        field.addEventListener("change", updatePreview);
    });

    // Check image URL and update preview
    imageUrl.addEventListener("input", function () {
        const url = imageUrl.value.trim();

        if (url.startsWith("https://") || url.startsWith("http://")) {
            previewImage.src = url;
        }
    });

    previewImage.addEventListener("error", function () {
        previewImage.alt = "Image could not be loaded. Check the image URL.";
    });

    previewImage.addEventListener("load", function () {
        previewImage.alt = "Preview of " +
            (fields.name.value.trim() || "selected car");
    });

    // Reset form and preview
    resetBtn.addEventListener("click", function () {
        setTimeout(function () {
            form.querySelector(".save-btn").disabled = false;
            form.querySelector(".save-btn").innerHTML =
                '<i class="fa-solid fa-plus"></i> Add Car to Inventory';

            previewImage.src =
                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80";

            updatePreview();

            message.textContent = "";
            message.className = "form-message";
        }, 0);
    });

    // Save car
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const car = {
            id: Date.now(),
            name: fields.name.value.trim(),
            brand: fields.brand.value,
            price: Number(fields.price.value),
            rent: fields.rent.value ? Number(fields.rent.value) : 0,
            fuel: fields.fuel.value,
            transmission: fields.transmission.value,
            speed: fields.speed.value ? Number(fields.speed.value) : "",
            mileage: fields.mileage.value.trim(),
            category: fields.category.value,
            image: imageUrl.value.trim(),
            description: fields.description.value.trim(),
            createdAt: new Date().toISOString()
        };

        if (!car.name || !car.brand || !car.fuel || !car.image || car.price <= 0) {
            showMessage("Please fill in all required fields correctly.", "error");
            return;
        }

        if (car.rent < 0 || car.speed < 0) {
            showMessage("Rent and speed cannot be negative.", "error");
            return;
        }

        try {
            const savedData = localStorage.getItem("cars");
            const cars = savedData ? JSON.parse(savedData) : [];

            if (!Array.isArray(cars)) {
                throw new Error("Invalid car data");
            }

            const duplicate = cars.some(function (existingCar) {
                return (
                    existingCar.name &&
                    existingCar.name.trim().toLowerCase() ===
                    car.name.toLowerCase()
                );
            });

            if (duplicate) {
                showMessage(
                    "A car with this name already exists in your saved inventory.",
                    "error"
                );
                return;
            }

            cars.push(car);

            localStorage.setItem("cars", JSON.stringify(cars));

            showMessage(
                car.name + " was saved to this browser's car inventory.",
                "success"
            );

            const saveButton = form.querySelector(".save-btn");
            saveButton.disabled = true;
            saveButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Car Saved';

        } catch (error) {
            showMessage(
                "Unable to save car details. Please check browser storage.",
                "error"
            );
        }
    });

    // Mobile sidebar
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });

    document.addEventListener("click", function (event) {
        if (
            window.innerWidth <= 850 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }
    });

    updatePreview();
});