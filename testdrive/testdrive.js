document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("bookingModal");
    const form = document.getElementById("bookingForm");
    const selectedCarInput = document.getElementById("selectedCar");
    const dateInput = document.getElementById("testDriveDate");
    const message = document.getElementById("bookingMessage");
    const closeButton = document.getElementById("closeModal");
    const searchInput = document.getElementById("carSearch");
    const noResults = document.getElementById("noResults");
    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");

    let selectedCar = "";

    function getLocalDate() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    dateInput.min = getLocalDate();

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "booking-message " + type;
    }

    // Open the common booking form for the selected car
    document.querySelectorAll(".book-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            selectedCar = button.dataset.car;

            if (!selectedCar) {
                alert("Please select a car.");
                return;
            }

            form.reset();

            selectedCarInput.value = selectedCar;
            dateInput.min = getLocalDate();
            dateInput.value = getLocalDate();

            message.textContent = "";
            message.className = "booking-message";

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            document.getElementById("customerName").focus();
        });
    });

    function closeModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        form.reset();
        selectedCar = "";

        const submitButton = form.querySelector(".confirm-btn");
        submitButton.disabled = false;
        submitButton.innerHTML =
            'Submit Test Drive Request <i class="fa-solid fa-arrow-right"></i>';

        message.textContent = "";
        message.className = "booking-message";
    }

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    // Search for cars
    searchInput.addEventListener("input", function () {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        document.querySelectorAll(".car-card").forEach(function (card) {
            const name = card.dataset.name.toLowerCase();
            const isVisible = name.includes(query);

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        noResults.hidden = visibleCount !== 0;
    });

    // Mobile navigation
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });
    });

    // Submit test drive request
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const email =
            document.getElementById("customerEmail").value.trim();

        const date = dateInput.value;

        const time =
            document.getElementById("testDriveTime").value;

        const location =
            document.getElementById("preferredLocation").value.trim();

        if (!selectedCar) {
            showMessage("Please select a car first.", "error");
            return;
        }

        if (!customerName) {
            showMessage("Please enter your full name.", "error");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
            showMessage(
                "Enter a valid 10-digit Indian mobile number.",
                "error"
            );
            return;
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        if (!date || date < getLocalDate()) {
            showMessage("Select today or a future date.", "error");
            return;
        }

        if (!time) {
            showMessage("Please select a preferred time.", "error");
            return;
        }

        const booking = {
            id: Date.now(),
            customerName: customerName,
            phone: phone,
            email: email,
            car: selectedCar,
            date: date,
            time: time,
            location: location,
            status: "Pending Confirmation",
            createdAt: new Date().toISOString()
        };

        try {
            const saved = localStorage.getItem("testDriveBookings");
            const bookings = saved ? JSON.parse(saved) : [];

            if (!Array.isArray(bookings)) {
                throw new Error("Invalid booking data");
            }

            bookings.push(booking);

            localStorage.setItem(
                "testDriveBookings",
                JSON.stringify(bookings)
            );

            showMessage(
                "Test drive request submitted for " + selectedCar +
                "! Your request is pending confirmation.",
                "success"
            );

            const submitButton = form.querySelector(".confirm-btn");
            submitButton.disabled = true;
            submitButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Request Submitted';

        } catch (error) {
            showMessage(
                "Unable to save the request. Please check browser storage.",
                "error"
            );
        }
    });
});