//Задание 1
// let massiv = [4, 7, 8, 12, 2];
// document.getElementById("massiv").innerHTML += `<p>Массив: ${massiv}</p>`;

// Задание 2
// let massiv = [4, 7, 8, 12, 2];
// massiv.push(0);
// document.getElementById("massiv").innerHTML += `<p>Массив: ${massiv}</p>`;

// Задание 3
// let massiv = [4, 7, 8, 12, 2];
// massiv.shift();
// document.getElementById("massiv").innerHTML += `<p>Массив: ${massiv}</p>`;

// Задание 4
// let massiv = [4, 7, 8, 12, 2];
// document.getElementById("massiv").innerHTML += `<p>Длина массива: ${massiv.length}</p>`;

// // Задание 5
// let massiv = [4, 7, 8, 12, 2];
// let sum = 0;
// for(let i = 0; i < massiv.length; i++){
//     sum+=massiv[i];
// }
// document.getElementById("massiv").innerHTML += `<p>Среднее значение элеметов массива: ${sum}</p>`;

// Задание 6
// let massiv = [4, 7, 8, 12, 2];
// let sum = 0;
// for(let i = 0; i < massiv.length; i++){
//     sum+=massiv[i];
// }
// document.getElementById("massiv").innerHTML += `<p>Среднее значение элеметов массива: ${sum/massiv.length}</p>`;

// let massiv = ["банан","яблоко","апельсин","виноград"];
// document.getElementById("massiv").innerHTML += `<p>Новый массив: ${massiv.sort().join(", ")}</p>`;

// let massiv = [4, 7, 8, 12, 2];
// let revers =[];
// for(let i = 0; i < massiv.length; i++){
//     revers.unshift(massiv[i]);
// }
// document.getElementById("massiv").innerHTML += `<p>${revers.join(", ")}</p>`;

// let human = {name: "Ivan", age: 4, city: "Moscow"};
// document.getElementById("massiv").innerHTML += `<p>${human.name}</p>`;
// human.age = 5;
// human.email = "Ivan@mail.ru";
// delete human.city;
// document.getElementById("massiv").innerHTML += `<p>${Object.values(human).join(", ")}</p>`;

// let book = {name: "Стражи 18 районов", author: "Антонина Крейн", year: 2026};
// document.getElementById("massiv").innerHTML += `<p>Книгу "${book.name}" написала ${book.author} в ${book.year} году.</p>`;

let students = [
    {name: "Ivan", grade: 3},
    {name: "David", grade: 4},
    {name: "Helen", grade: 5}
];
let names = [];
let sum = 0;
let max = 0;
let best = "";
for(let i=0; i<students.length; i++){
    names.push(students[i].name);
    sum+=students[i].grade;
    if(students[i].grade>max){
        max = students[i].grade;
        best = students[i].name;
    }
}
document.getElementById("massiv").innerHTML += `<p>Именя всех студентов: ${names.join(", ")}</p>`;
document.getElementById("massiv").innerHTML += `<p>Средняя оценка всех студентов: ${sum/students.length}</p>`;
document.getElementById("massiv").innerHTML += `<p>Студент с максимальной оценкой: ${best}</p>`;
students.push({name: "Karen", grade: 4});