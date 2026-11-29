const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            filterButton.setAttribute(
                "aria-pressed",
                String(filterButton === button)
            );
        });

        projectCards.forEach((card) => {
            const shouldShow = selectedFilter === "all"
                || card.dataset.category === selectedFilter;

            card.hidden = !shouldShow;
        });
    });
});
