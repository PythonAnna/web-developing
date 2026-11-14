"use strict";
console.log("TypeScript работает!");
let a = "aaaaa";
let b = 123;
let c = true;
console.log(a + b + c);
let val;
val = "lalala";
console.log(val);
val = 67;
console.log(val);
function showInfo(name, age, email) {
    return `Привет ${name}! Вам ${age} лет, ваша почта ${email}`;
}
let result = document.getElementById("result");
let form = document.getElementById("form");
let user = document.getElementById("name");
let age = document.getElementById("age");
let email = document.getElementById("email");
let send = document.getElementById("send");
const inputName = document.getElementById("name");
const inputAge = document.getElementById("age");
const inputEmail = document.getElementById("email");
const button = document.getElementById("send");
const divRes = document.getElementById("result");
button.onclick = () => {
    let name = inputName.value;
    let age = Number(inputAge.value);
    let email = inputEmail.value;
    divRes.textContent = showInfo(name, age, email);
};
class Person {
    name;
    age;
    email;
    constructor(name = "Ivan", age = 111, email = "ivan@mail.ru") {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    getInfo() {
        return `Имя пользователя ${this.name}, ему ${this.age} лет, присылайте мемы на почту ${this.email}`;
    }
}
button.onclick = () => {
    let name = inputName.value;
    let age = Number(inputAge.value);
    let email = inputEmail.value;
    const newPerson = new Person(name, age, email);
    divRes.textContent = newPerson.getInfo();
};
