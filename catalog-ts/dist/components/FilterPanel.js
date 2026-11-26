export function initFilterPanel(onChange, onReset) {
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const priceRange = document.getElementById("price-range");
    const priceValue = document.getElementById("price-value");
    const stockCheckbox = document.getElementById("stock-checkbox");
    const resetBtn = document.getElementById("reset-filters-btn");
    if (!searchInput ||
        !categorySelect ||
        !priceRange ||
        !priceValue ||
        !stockCheckbox ||
        !resetBtn) {
        console.error("Не все элементы панели фильтров найдены в DOM");
        return;
    }
    searchInput.addEventListener("input", () => {
        onChange({ searchQuery: searchInput.value.trim().toLowerCase() });
    });
    categorySelect.addEventListener("change", () => {
        onChange({ category: categorySelect.value });
    });
    priceRange.addEventListener("input", () => {
        const val = Number(priceRange.value);
        priceValue.textContent = val.toLocaleString("ru-RU") + " ₽";
        onChange({ maxPrice: val });
    });
    stockCheckbox.addEventListener("change", () => {
        onChange({ onlyInStock: stockCheckbox.checked });
    });
    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        categorySelect.value = "all";
        priceRange.value = "3000";
        priceValue.textContent = "3 000 ₽";
        stockCheckbox.checked = false;
        onReset();
    });
}
