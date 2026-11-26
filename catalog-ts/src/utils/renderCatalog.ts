import type { Product } from "../types/product.js";
import { createProductCard } from "../components/ProductCard.js";

export function renderCatalog(
    container: HTMLElement | null,
    counterElement: HTMLElement | null,
    items: Product[],
    onSelectProduct: (product: Product) => void
): void {
    if (!container || !counterElement) {
        console.error("Не найдены элементы для рендеринга");
        return;
    }
    container.innerHTML = '';
    counterElement.textContent = `Найдено товаров: ${items.length}`;

    if (items.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <h3>По вашему запросу ничего не найдено</h3>
            <p>Попробуйте изменить параметры фильтрации или сбросить поиск</p>
        </div>`;
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((product)=>{
        const cardElement = createProductCard(product, onSelectProduct);
        fragment.append(cardElement);
    });

    container.append(fragment);
}