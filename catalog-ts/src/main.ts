console.log("Модуль успешно запущен!");

import { products } from "./data/mockProducts.js";
import { FilterState } from "./types/product.js";
import { renderCatalog } from "./utils/renderCatalog.js";
import { filterProducts, sortProducts } from "./utils/filterLogic.js";
import { initFilterPanel } from "./components/FilterPanel.js";
import { ProductModal } from "./components/Modal.js";

const gridContainer = document.querySelector<HTMLDivElement>("#catalog-grid");
const counterEl = document.querySelector<HTMLSpanElement>("#results-counter");

if (!gridContainer || !counterEl) {
  throw new Error(
    "Ошибка инициализации: не найден контейнер #catalog-grid или счетчик #results-counter",
  );
}

renderCatalog(gridContainer, counterEl, products, (selectedProduct) => {
  console.log("Выбран товар: ", selectedProduct.title);
});

const initialState: FilterState = {
  searchQuery: "",
  category: "all",
  maxPrice: 3000,
  onlyInStock: false,
  sortBy: "default",
};

let currentState: FilterState = { ...initialState };

const sortSelect = document.querySelector<HTMLSelectElement>("#sort-select");

if (!gridContainer || !counterEl || !sortSelect) {
  throw new Error("Ошибка инициализации: не найдены обязательные DOM-элементы");
}

const modal = new ProductModal("#modal-root");

function updateCatalogView(): void {
  const filtered = filterProducts(products, currentState);
  const sorted = sortProducts(filtered, currentState.sortBy);
  renderCatalog(gridContainer, counterEl, sorted, modal.open.bind(modal));
}

initFilterPanel(
  (patch) => {
    currentState = { ...currentState, ...patch };
    updateCatalogView();
  },
  () => {
    currentState = { ...initialState };
    updateCatalogView();
  },
);

sortSelect.addEventListener("change", () => {
  currentState.sortBy = sortSelect.value as FilterState["sortBy"];
  updateCatalogView();
});
updateCatalogView();

const end = document.querySelector<HTMLElement>("#end");

if (end) {
  end.textContent = String(new Date().getFullYear());
}
