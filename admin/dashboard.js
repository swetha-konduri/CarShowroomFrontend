document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    // Mobile sidebar toggle
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });

    // Close sidebar when clicking outside it on mobile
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

    // Highlight the current menu item
    const currentPath = window.location.pathname;

    document.querySelectorAll(".sidebar-menu .menu-link").forEach(function (link) {
        const linkUrl = new URL(link.href, window.location.href);

        if (linkUrl.pathname === currentPath) {
            document.querySelectorAll(".sidebar-menu .menu-link")
                .forEach(item => item.classList.remove("active"));

            link.classList.add("active");
        }
    });
});