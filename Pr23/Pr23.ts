class Product{
    name: string;
    price: number;
    manufacturer: string;
    private _optPrice: number = 0;
    
    get optPrice(){
        return this._optPrice;
    }

    set optPrice(p: number){
        if (p >= 0) this._optPrice = p;
    }

    constructor(name: string, price: number, manufacturer:string, optPrice: number){
        this.name = name;
        this.price = price;
        this.manufacturer = manufacturer;
        this.optPrice = optPrice;
    }

    getShortInfo(){
        return `${this.name} - наш лучший товар!`;
    }

    public profit(){
        return this.price - this.optPrice;
    }
}

const milk = new Product("Молоко", 80, "Простоквашино", 50);
const chees = new Product("Сыр", 100, "Такой-то", 80);
const bread = new Product("Хлеб", 60, "Магнит", 40);

console.log(milk.getShortInfo());
console.log(chees.name);
console.log(bread.price);

class Category{
    categoryName: string;
    products: string[];

    constructor(categoryName: string, products: string[]){
        this.categoryName = categoryName;
        this.products = products;
    }

    allProducts(){
        return this.products.join(", ");
    }
}

class Laptop extends Product{
    RAM: number;
    CPU: string;
    constructor(name: string, price: number, manufacturer:string, optPrice:number, RAM: number, CPU: string){
        super(name, price, manufacturer, optPrice);
        this.RAM = RAM;
        this.CPU = CPU;
    }

    getShortInfo(){
        return `Наш ${this.name} имеет ${this.RAM} памяти и ${this.CPU} процессор`;
    }
}

class Smartphone extends Product{
    capacity: number;
    OS: string;

    constructor(name: string, price: number, manufacturer:string, optPrice:number, capacity: number, OS: string){
        super(name, price, manufacturer, optPrice);
        this.capacity = capacity;
        this.OS = OS;
    }

    getShortInfo(){
        return `Наш ${this.name} имеет ${this.capacity} памяти и ${this.OS} процессор`;
    }
}

class Customer{
    customerName: string;
    buy: string[];

    constructor(customerName: string, buy: string[]){
        this.customerName = customerName;
        this.buy = buy;
    }

    addProduct(product: string){
        this.buy.push(product);
    }
}

class Store{
    title: string;
    categories: string[];
    constructor(title: string, categories: string[]){
        this.title = title;
        this.categories = categories;
    }

    getCategories(){
        return this.categories.join(", ");
    }
}

class Cart{
    added: string[];
    constructor(added: string[]){
        this.added = added;
    }

    addProduct(product: string){
        this.added.push(product);
    }
}