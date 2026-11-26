import { Product, FilterState, SortOption } from "../types/product.js";

export function filterProducts(
  items: Product[],
  state: FilterState,
): Product[] {
  return items.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(state.searchQuery.toLowerCase());

    const matchesCategory =
      state.category === "all" || item.category === state.category;
    const matchesPrice = item.price <= state.maxPrice;
    const matchesStock = !state.onlyInStock || item.inStock;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock;
  });
}

export function sortProducts(items: Product[], sortBy: SortOption): Product[] {
  const copy = [...items];
  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return copy.sort((a, b) => b.rating - a.rating);
    case "default":
      return copy;
  }
}
