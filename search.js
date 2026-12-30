const searchInput = document.querySelector("#product-search");
const productCards = document.querySelectorAll("#products .card");
const categoryLinks = document.querySelectorAll(".category-link");
let selectedCategory = "all";

function filterProducts() {
    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();

    productCards.forEach((card) => {
        const productText = card.textContent.toLowerCase();
        const matchesSearch = productText.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";
    });
}

if (searchInput) {
    searchInput.addEventListener("input", () => {
        selectedCategory = "all";
        categoryLinks.forEach((item) => item.classList.remove("active-category"));
        filterProducts();
    });
    searchInput.addEventListener("search", filterProducts);
}

categoryLinks.forEach((link) => {
    link.addEventListener("click", () => {
        selectedCategory = link.dataset.category;

        categoryLinks.forEach((item) => item.classList.remove("active-category"));
        link.classList.add("active-category");

        filterProducts();
    });
});
