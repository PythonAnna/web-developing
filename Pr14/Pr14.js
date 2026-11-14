let btn = document.getElementById("btn");
let hi = document.getElementById("hi");
btn.onclick = function() {hi.textContent = "Новое приветствие!";};

let color = document.getElementById("color");
color.addEventListener("click", () => {
    color.style.color = "red";
});

let add = document.getElementById("add");
let del = document.getElementById("del");
let list = document.getElementById("list");
let newtext = document.createElement("li");

add.onclick = function() {
    newtext.textContent = "Видео";
    list.append(newtext);
}

del.onclick = function() {
    newtext.remove();
}

let hello = document.getElementById("hello");
let name = document.getElementById("name");
name.addEventListener("click", () => {
    name = prompt("Введите ваше имя");
});
hello.onclick = function() {
    alert(`Здравствуйте, ${name}!`);
}

let now = new Date();
let date = document.getElementById("date");
let text = document.getElementById("text");
date.onclick = function(){
    text.textContent = now;
}

let newwin = document.getElementById("newwin");
newwin.onclick = function(){
    window.open("https://www.google.ru/search?newwindow=1&safe=strict&sca_esv=1f6cf4881239c4ae&sxsrf=AKL5yDhd94HDSeiBTTeX1xFJ2C3jaMY9Hg:1793170726063&udm=2&fbs=ACAhTvxaDSWvsVWAMNJ4DLxPiuI5h-bIw7axn_Sam4NP6qEKh94wvZed2mqpD3rmDK6fdsqH5z91XZg3O8NRawJyO1J1KhQkN88spFwRg_QN_0bKRlSnuSsvsjRc-1qFtbi6uZgwcDNd9HDBtNzimRamaZjFvqU29VRKCOQvkpwVACEAilzY0cN79pB_nRBvMD9YDeKdnpXU1NzXttQmKh2ADkW07inxS57vhWKiqbXW_f3QLOKKtC2wGMqX37KVr0Xr0LJxEWCuOYDeD4A0zVHTAvWeOiKd2w&q=%D1%84%D0%BE%D1%82%D0%BE+%D1%81+%D0%BA%D0%BE%D1%82%D0%BE%D0%BC&sa=X&ved=2ahUKEwifvpfBkdyXAxVqT2wGHTRoG7QQtKgLegQIERAB");
}

let address = document.getElementById("address");
address.onclick = function(){
    text.textContent = location.href;
}

let google = document.getElementById("google");
google.onclick = function(){
    location.href = "https://google.ru";
}

let syte = document.getElementById("syte");
syte.onclick = function(){
    location.href = "http://127.0.0.1:5500/Pr12/Pr12.html";
}

let info = document.getElementById("info");
info.onclick = function(){
    text.textContent = navigator.userAgent;
}

let question = document.getElementById("question");
let username = null;
question.onclick = function(){
    username = prompt("Введите ваше имя");
    text.textContent = `Вас зовут: ${username}!`;
};

let portfolio = document.getElementById("portfolio");
portfolio.onclick = function(){
    let answer = confirm("Хотите увидеть портфолио?");
    if(answer == true){
        alert("Вот мои лучшие работы!");
    }
    else{
        alert("Может быть, в следующий раз!");
    }
};