
const searchInput = document.getElementById("searchInput");
const fileCards = document.querySelectorAll(".file-card");
const noResults = document.getElementById("noResults");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase();
        let visibleCount = 0;

        fileCards.forEach(function (card) {
            const cardText = card.innerText.toLowerCase();

            if (cardText.includes(searchText)) {
                card.style.display = "";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    });
}

// Reveal cards gently as they enter the viewport
const revealItems = document.querySelectorAll('.file-card, .interest-card');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
}
