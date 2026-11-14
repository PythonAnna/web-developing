let name = document.getElementById("name");
let price = 500;
let money = 1000;
let answer = document.getElementById("answer");
let sale = 70;
let genre = document.getElementById("genre");
let age = document.getElementById("age");
let end = document.getElementById("end");
let btn = document.getElementById("btn");

price -= price * (sale / 100);
let newprice = (document.getElementById("newprice").textContent =
  `Цена с учетом скидки: ${price} p.`);

if (money >= 500) {
  console.log("Покупка успешна!");
  answer.textContent = "Покупка успешна!";
} else {
  console.log("Недостаточно средств");
  answer.textContent = "Недостаточно средств";
}

if (price > 500) {
  answer.textContent = "Бесплатная доставка";
} else if (price > 200 && price <= 500) {
  answer.textContent = "Доставка стоит 100 р.";
} else {
  answer.textContent = "Доставка не предусмотрена";
}

let userage = 2;
if (userage < 18) {
  console.log("Доступно только для взрослых");
  age.textContent += "Доступно только для взрослых";
}

switch (genre) {
  case "Фэнтези":
    console.log("Вы выбрали фэнтези");
    genre.textContent += "Вы выбрали фэнтези";
    break;
  case "детектив":
    console.log("Вы выбрали детектив");
    genre.textContent += "Вы выбрали детектив";
    break;
  default:
    console.log("Жанр не найден");
    genre.textContent += "Жанр не найден";
}

if (money >= 500 && age >= 18) {
  console.log("Покупка возможна (денег хватает и возраст подходит)");
}

if (sale > 20 || price < 300) {
  console.log("Выгодная покупка!");
}

let inStock = true;
if (!inStock) {
  console.log("Книги нет в наличии");
  answer.textContent += "Книги нет в наличии";
} else {
  console.log("Книга есть в наличии");
}

let finalStatus = "Отклонена";
if (money >= 500 && userage >= 18 && inStock) {
  console.log("Покупка успешна! Все условия выполнены.");
  finalStatus = "Успешна";
}

btn.onclick = function(){
    end.innerHTML += `ИТОГ: Книга "Дом с характером", цена: ${price} р. Статус: ${finalStatus}`;
}

