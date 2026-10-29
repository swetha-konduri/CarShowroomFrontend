document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("bookingModal");
    const bookingForm = document.getElementById("bookingForm");
    const message = document.getElementById("bookingMessage");
    const serviceName = document.getElementById("serviceName");
    const servicePrice = document.getElementById("servicePrice");
    const serviceDate = document.getElementById("serviceDate");
    const closeModalBtn = document.getElementById("closeModal");
    const searchInput = document.getElementById("serviceSearch");
    const noResults = document.getElementById("noResults");
    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");

    let selectedService = "";
    let selectedPrice = 0;

    function localDateString() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function formatPrice(amount) {
        return "₹" + Number(amount).toLocaleString("en-IN");
    }

    serviceDate.min = localDateString();

    // Open the same booking form for every service
    document.querySelectorAll(".book-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            selectedService = button.dataset.service;
            selectedPrice = Number(button.dataset.price);

            if (!selectedService || !Number.isFinite(selectedPrice)) {
                alert("Service details are unavailable.");
                return;
            }

            bookingForm.reset();

            serviceName.value = selectedService;
            servicePrice.textContent = formatPrice(selectedPrice);
            serviceDate.min = localDateString();
            serviceDate.value = localDateString();

            message.textContent = "";
            message.className = "booking-message";

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            document.getElementById("customerName").focus();
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    closeModalBtn.addEventListener("click", closeModal);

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

    // Search services
    searchInput.addEventListener("input", function () {
        const query = searchInput.value.trim().toLowerCase();
        let count = 0;

        document.querySelectorAll(".wash-card").forEach(function (card) {
            const name = card.dataset.name.toLowerCase();
            const visible = name.includes(query);

            card.hidden = !visible;

            if (visible) {
                count++;
            }
        });

        noResults.hidden = count !== 0;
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

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "booking-message " + type;
    }

    // Submit booking request
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const customerName = document
            .getElementById("customerName").value.trim();

        const phone = document
            .getElementById("customerPhone").value.trim();

        const carModel = document
            .getElementById("carModel").value.trim();

        const date = serviceDate.value;

        const time = document
            .getElementById("serviceTime").value;

        if (!selectedService || selectedPrice <= 0) {
            showMessage("Please select a service first.", "error");
            return;
        }

        if (!customerName || !carModel) {
            showMessage("Please enter your name and car model.", "error");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
            showMessage(
                "Please enter a valid 10-digit Indian mobile number.",
                "error"
            );
            return;
        }

        if (!date || date < localDateString()) {
            showMessage("Please select today or a future date.", "error");
            return;
        }

        if (!time) {
            showMessage("Please select a preferred service time.", "error");
            return;
        }

        const booking = {
            id: Date.now(),
            customerName: customerName,
            phone: phone,
            carModel: carModel,
            service: selectedService,
            price: selectedPrice,
            date: date,
            time: time,
            status: "Request Submitted",
            createdAt: new Date().toISOString()
        };

        try {
            const saved = localStorage.getItem("carWashBookings");
            const bookings = saved ? JSON.parse(saved) : [];

            if (!Array.isArray(bookings)) {
                throw new Error("Invalid booking data");
            }

            bookings.push(booking);

            localStorage.setItem(
                "carWashBookings",
                JSON.stringify(bookings)
            );

            showMessage(
                "Service request saved! " +
                selectedService + " — " + formatPrice(selectedPrice) +
                ". Your booking is awaiting confirmation.",
                "success"
            );

            const submitButton = bookingForm.querySelector(".confirm-btn");
            submitButton.disabled = true;
            submitButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Request Saved';

        } catch (error) {
            showMessage(
                "Could not save your request. Please check your browser storage.",
                "error"
            );
        }
    });

    // Reset the form when the modal is closed
    closeModalBtn.addEventListener("click", function () {
        bookingForm.reset();

        const submitButton = bookingForm.querySelector(".confirm-btn");
        submitButton.disabled = false;
        submitButton.innerHTML =
            'Submit Booking Request <i class="fa-solid fa-arrow-right"></i>';
    });
});