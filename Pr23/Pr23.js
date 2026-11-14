"use strict";
class Product {
    name;
    price;
    manufacturer;
    _optPrice = 0;
    get optPrice() {
        return this._optPrice;
    }
    set optPrice(p) {
        if (p >= 0)
            this._optPrice = p;
    }
    constructor(name, price, manufacturer, optPrice) {
        this.name = name;
        this.price = price;
        this.manufacturer = manufacturer;
        this.optPrice = optPrice;
    }
    getShortInfo() {
        return `${this.name} - наш лучший товар!`;
    }
    profit() {
        return this.price - this.optPrice;
    }
}
const milk = new Product("Молоко", 80, "Простоквашино", 50);
const chees = new Product("Сыр", 100, "Такой-то", 80);
const bread = new Product("Хлеб", 60, "Магнит", 40);
console.log(milk.getShortInfo());
console.log(chees.name);
console.log(bread.price);
class Category {
    categoryName;
    products;
    constructor(categoryName, products) {
        this.categoryName = categoryName;
        this.products = products;
    }
    allProducts() {
        return this.products.join(", ");
    }
}
class Laptop extends Product {
    RAM;
    CPU;
    constructor(name, price, manufacturer, optPrice, RAM, CPU) {
        super(name, price, manufacturer, optPrice);
        this.RAM = RAM;
        this.CPU = CPU;
    }
    getShortInfo() {
        return `Наш ${this.name} имеет ${this.RAM} памяти и ${this.CPU} процессор`;
    }
}
class Smartphone extends Product {
    capacity;
    OS;
    constructor(name, price, manufacturer, optPrice, capacity, OS) {
        super(name, price, manufacturer, optPrice);
        this.capacity = capacity;
        this.OS = OS;
    }
    getShortInfo() {
        return `Наш ${this.name} имеет ${this.capacity} памяти и ${this.OS} процессор`;
    }
}
class Customer {
    customerName;
    buy;
    constructor(customerName, buy) {
        this.customerName = customerName;
        this.buy = buy;
    }
    addProduct(product) {
        this.buy.push(product);
    }
}
class Store {
    title;
    categories;
    constructor(title, categories) {
        this.title = title;
        this.categories = categories;
    }
    getCategories() {
        return this.categories.join(", ");
    }
}
class Cart {
    added;
    constructor(added) {
        this.added = added;
    }
    addProduct(product) {
        this.added.push(product);
    }
}
