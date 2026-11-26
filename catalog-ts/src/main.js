console.log("Модуль успешно запущен!");
import { products } from '../src/data/mockProducts.js';
import { renderCatalog } from './utils/renderCatalog.js';
const gridContainer = document.querySelector('#catalog-grid');
const counterEl = document.querySelector('#results-counter');
if (!gridContainer || !counterEl) {
    throw new Error('Ошибка инициализации: не найден контейнер #catalod-grid или счётчик #results-counter');
}
renderCatalog(gridContainer, counterEl, products, (selectedProduct) => {
    console.log('Выбран товар: ', selectedProduct.title);
});
