import type {Product} from '../types/product.js';
const CATEGORY_LABELS: Record<Product['category'], string> = {
    Food: 'Еда и лакомства',
    Walking: 'Прогулки',
    Grooming: 'Уход',
    Housing: 'Домики',
    Toys: 'Игрушки'
};

export function createProductCard(
    product: Product,
    onSelect: (product: Product) => void
): HTMLElement {
    const card = document.createElement('article');
    card.className = `product-card ${!product.inStock ? 'product-card--out':''}`;
    card.dataset.id = String(product.id);

    const formattedPrice = product.price.toLocaleString('ru-RU') + ' ₽';
    const oldPriceHtml = product.oldPrice ? `<span class="product-card__old-price">${product.oldPrice.toLocaleString('ru-RU')} ₽</span>`: '';

    card.innerHTML = `
    <div class="product-card__image-wrap">
        <img src="${product.imageUrl}" alt="${product.title}" 
        class="product-card__img" loading="lazy">
        <span class="product-card__badge">${CATEGORY_LABELS[product.category]}</span>
    </div>
    <div class="product-card__body">
        <div class="product-card__rating">★ ${product.rating.toFixed(1)}</div>
        <h3 class="product-card__title">${product.title}</h3>
        <div class="product-card__prices">
            <span class="product-card__price">${formattedPrice}</span> ${oldPriceHtml}
        </div>
        <div class="product-card__status">
            ${product.inStock ? 'В наличии' : 'Нет в наличии'}
        </div>
        <button type="button" class="btn btn--primary product-card__btn">Подробнее</button>
    </div>`;

    const img = card.querySelector<HTMLImageElement>('.product-card__img');
    img?.addEventListener('error', () => {
        img.src = './assets/images/placeholder.webp';
    });
    
    const detailBtn = card.querySelector<HTMLButtonElement>('.product-card__btn');
    detailBtn?.addEventListener('click', () => onSelect(product));

    return card;
}