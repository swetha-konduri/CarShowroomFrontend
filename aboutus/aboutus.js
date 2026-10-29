
// Automatically update the footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Smooth entrance animation for sections
const sections = document.querySelectorAll(
    ".intro, .stat-box, .service-box, .review-box"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}