document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("bookingModal");
    const closeModalBtn = document.getElementById("closeModal");
    const bookingForm = document.getElementById("bookingForm");

    const selectedCarInput = document.getElementById("selectedCar");
    const customerNameInput = document.getElementById("customerName");
    const customerPhoneInput = document.getElementById("customerPhone");
    const bookingDateInput = document.getElementById("bookingDate");
    const rentalDaysInput = document.getElementById("rentalDays");

    const estimatedTotal = document.getElementById("estimatedTotal");
    const bookingMessage = document.getElementById("bookingMessage");

    const carSearch = document.getElementById("carSearch");
    const noResults = document.getElementById("noResults");

    // Rental prices per day
    const carPrices = {
        "BMW M4": 15000,
        "Audi R8": 25000,
        "Mercedes AMG GT": 20000,
        "Lamborghini Huracan": 50000,
        "Ferrari 488": 45000,
        "Mahindra Thar": 5000,
        "Toyota Fortuner": 8000,
        "Range Rover Sport": 30000
    };

    // Set today's date as the earliest pickup date
    function getLocalDateString() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    bookingDateInput.min = getLocalDateString();
    bookingDateInput.value = getLocalDateString();

    // Format prices in Indian Rupees
    function formatPrice(amount) {
        return "₹" + amount.toLocaleString("en-IN");
    }

    // Calculate estimated rental amount
    function updateTotal() {
        const carName = selectedCarInput.value;
        const days = Number(rentalDaysInput.value);
        const price = carPrices[carName];

        if (price && days >= 1 && days <= 30) {
            estimatedTotal.textContent = formatPrice(price * days);
        } else {
            estimatedTotal.textContent = "₹0";
        }
    }

    // Open booking form for the selected car
    document.querySelectorAll(".book-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const carName = button.dataset.car;

            if (!carPrices[carName]) {
                alert("Details for this car are unavailable.");
                return;
            }

            bookingForm.reset();

            selectedCarInput.value = carName;
            bookingDateInput.min = getLocalDateString();
            bookingDateInput.value = getLocalDateString();
            rentalDaysInput.value = 1;

            bookingMessage.textContent = "";
            bookingMessage.className = "booking-message";

            updateTotal();

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            customerNameInput.focus();
        });
    });

    // Update estimated amount when rental days change
    rentalDaysInput.addEventListener("input", updateTotal);

    // Close booking modal
    function closeBookingModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    closeModalBtn.addEventListener("click", closeBookingModal);

    // Close when clicking outside the form
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeBookingModal();
        }
    });

    // Close when Escape is pressed
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeBookingModal();
        }
    });

    // Search/filter cars
    carSearch.addEventListener("input", function () {
        const searchText = carSearch.value.trim().toLowerCase();
        let visibleCars = 0;

        document.querySelectorAll(".rental-card").forEach(function (card) {
            const carName = card.dataset.name.toLowerCase();
            const matches = carName.includes(searchText);

            card.hidden = !matches;

            if (matches) {
                visibleCars++;
            }
        });

        noResults.hidden = visibleCars !== 0;
    });

    // Submit booking request
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const carName = selectedCarInput.value;
        const customerName = customerNameInput.value.trim();
        const phone = customerPhoneInput.value.trim();
        const date = bookingDateInput.value;
        const days = Number(rentalDaysInput.value);

        if (!carPrices[carName]) {
            showMessage("Please select a valid car.", "error");
            return;
        }

        if (!customerName) {
            showMessage("Please enter your full name.", "error");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            showMessage("Please enter a valid 10-digit Indian mobile number.", "error");
            return;
        }

        if (!date || date < getLocalDateString()) {
            showMessage("Please select today or a future pickup date.", "error");
            return;
        }

        if (!Number.isInteger(days) || days < 1 || days > 30) {
            showMessage("Rental duration must be between 1 and 30 days.", "error");
            return;
        }

        const booking = {
            id: Date.now(),
            car: carName,
            customerName: customerName,
            phone: phone,
            date: date,
            days: days,
            pricePerDay: carPrices[carName],
            total: carPrices[carName] * days,
            status: "Request Submitted",
            createdAt: new Date().toISOString()
        };

        // Save booking requests in this browser
        try {
            const existingBookings = JSON.parse(
                localStorage.getItem("rentalBookings") || "[]"
            );

            if (!Array.isArray(existingBookings)) {
                throw new Error("Invalid booking data");
            }

            existingBookings.push(booking);

            localStorage.setItem(
                "rentalBookings",
                JSON.stringify(existingBookings)
            );

            showMessage(
                "Booking request saved! Car: " + booking.car +
                ". Estimated total: " + formatPrice(booking.total) +
                ". Your request is not yet confirmed.",
                "success"
            );

            // Prevent accidental duplicate submissions
            bookingForm.querySelector(".submit-btn").disabled = true;
            bookingForm.querySelector(".submit-btn").textContent = "Request Saved";

        } catch (error) {
            showMessage(
                "Could not save the request in this browser. Please check browser storage settings.",
                "error"
            );
        }
    });

    function showMessage(message, type) {
        bookingMessage.textContent = message;
        bookingMessage.className = "booking-message " + type;
    }
});