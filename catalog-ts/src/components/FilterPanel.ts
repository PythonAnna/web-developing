import { FilterState } from "../types/product.js";

export type OnFilterChange = (patch: Partial<FilterState>) => void;

export function initFilterPanel(
  onChange: OnFilterChange,
  onReset: () => void,
): void {
  const searchInput = document.getElementById(
    "search-input",
  ) as HTMLInputElement | null;
  const categorySelect = document.getElementById(
    "category-select",
  ) as HTMLSelectElement | null;
  const priceRange = document.getElementById(
    "price-range",
  ) as HTMLInputElement | null;
  const priceValue = document.getElementById("price-value");
  const stockCheckbox = document.getElementById(
    "stock-checkbox",
  ) as HTMLInputElement | null;
  const resetBtn = document.getElementById("reset-filters-btn");

  if (
    !searchInput ||
    !categorySelect ||
    !priceRange ||
    !priceValue ||
    !stockCheckbox ||
    !resetBtn
  ) {
    console.error("Не все элементы панели фильтров найдены в DOM");
    return;
  }

  searchInput.addEventListener("input", () => {
    onChange({ searchQuery: searchInput.value.trim().toLowerCase() });
  });

  categorySelect.addEventListener("change", () => {
    onChange({ category: categorySelect.value as FilterState["category"] });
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