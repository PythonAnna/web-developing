export type ProductCategory = 'Food' | 'Walking' | 'Grooming' | 'Housing' | 'Toys';
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc';
export interface Product {
    readonly id: number;
    title: string;
    category: ProductCategory;
    price: number;
    oldPrice?: number;
    rating: number;
    inStock: boolean;
    imageUrl: string;
    specs: Record<string, string>;
    description: string;
}
export interface FilterState {
    searchQuery: string;
    category: ProductCategory | 'all';
    maxPrice: number;
    onlyInStock: boolean;
    sortBy: SortOption;
}
//# sourceMappingURL=product.d.ts.map