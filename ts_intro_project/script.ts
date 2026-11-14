console.log("TypeScript работает!");

let a: string = "aaaaa";
let b: number = 123;
let c: boolean = true;
console.log(a+b+c);

let val: any;
val = "lalala";
console.log(val);
val = 67;
console.log(val);

function showInfo(name: string, age: number, email: string): string{
    return `Привет ${name}! Вам ${age} лет, ваша почта ${email}`;
}

let result = document.getElementById("result");
let form = document.getElementById("form");
let user = document.getElementById("name");
let age = document.getElementById("age");
let email = document.getElementById("email");
let send = document.getElementById("send");

const inputName = document.getElementById("name") as HTMLInputElement;
const inputAge = document.getElementById("age") as HTMLInputElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const button = document.getElementById("send") as HTMLButtonElement;
const divRes = document.getElementById("result") as HTMLDivElement;

button.onclick = () =>{
    let name: string = inputName.value;
    let age: number = Number(inputAge.value);
    let email: string = inputEmail.value;
    divRes.textContent = showInfo(name, age, email);
}

interface IUser{
    name: string;
    age: number;
    email: string;
}

class Person implements IUser{
    name: string;
    age: number;
    email: string;

    constructor(
        name: string = "Ivan",
        age: number = 111,
        email: string = "ivan@mail.ru"
    ){
        this.name = name;
        this.age = age;
        this.email = email;
    }

    getInfo(): string{
        return `Имя пользователя ${this.name}, ему ${this.age} лет, присылайте мемы на почту ${this.email}`;
    }
}

button.onclick = () =>{
    let name: string = inputName.value;
    let age: number = Number(inputAge.value);
    let email: string = inputEmail.value;
    const newPerson = new Person(name, age, email);
    divRes.textContent = newPerson.getInfo();
}