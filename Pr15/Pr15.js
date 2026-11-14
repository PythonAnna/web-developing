let color = document.getElementById("color");
let bold = document.getElementById("bold");
let light = document.getElementById("light");
let style = document.getElementById("style");
let actor = document.getElementById("actor");
let clean = document.getElementById("clean");
let comm = document.getElementById("comm");
let save = document.getElementById("save");
let time = document.getElementById("time");
let sc = document.getElementById("sc");
let stop = document.getElementById("stop");
let treiler = document.getElementById("treiler");
let info = document.getElementById("info");
let size = document.getElementById("size");
let imdb = document.getElementById("imdb");
let back = document.getElementById("back");
let subscribe = document.getElementById("subscribe");
let user = document.getElementById("user");
let close = document.getElementById("close");

let name = document.getElementById("name");
let text = document.getElementById("text");
let poster = document.getElementById("poster");
let inp = document.getElementById("inp");
let actors = document.getElementById("actors");
let textcomm = document.getElementById("textcomm");
let comments = document.getElementById("comments");
let grade = document.getElementById("grade");
let now = document.getElementById("now");
let info1 = document.getElementById("info1");
let info2 = document.getElementById("info2");
let nik = document.getElementById("nik");

color.onclick = function() {
    name.style.color = "#752719";
};

bold.onclick = function() {
    name.innerHTML = `<strong>Back to the future</strong>`;
    name.classList.add("bold");
};
    
light.onclick = function() {
    text.classList.add("highlight");
}

style.onclick = function() {
    poster.classList.toggle("poster-frame");
}

poster.addEventListener("mouseover", function(){
    poster.src = "p2.jpg";
});

poster.addEventListener("mouseout", function(){
    poster.src = "p1.jpg";
});

actor.addEventListener("click", function(){
    let li = document.createElement("li");
    li.textContent = inp.value;
    actors.append(li);
    li.addEventListener("click", function(){
        li.remove();
    });
});

clean.addEventListener("click", function(){
    actors.remove();
});

comm.addEventListener("click", function(){
    let p = document.createElement("p");
    let value = textcomm.value;
    if (value === "") {
        alert("Введите отзыв!");
    }
    else{
        p.textContent = value;
        comments.append(p);
    }
});

save.onclick = function() {
    let val = grade.value;
    alert(`Ваша оценка: ${val}`);
};

time.onclick = function() {
    let nowtime = new Date();
    now.textContent = nowtime.toLocaleTimeString();
    
};

sc.onclick = function() {
    let timer = setInterval(function(){
        now.textContent = new Date().toLocaleTimeString();
    }, 1000);

    stop.onclick = function() {
        clearInterval(timer);
    };
};

treiler.onclick = function() {
    setTimeout(function(){
        window.open("https://rutube.ru/video/db6ecc3cfcb25fd5cdc43e05d3338c63/");
    }, 3000);
};

info.onclick = function(){
    info1.textContent = navigator.userAgent;
    info2.textContent = "";
};

size.onclick = function() {
    info1.textContent = screen.width;
    info2.textContent = screen.height;
};

imdb.onclick = function() {
    location.href = "https://www.imdb.com/";
};

back.onclick = function() {
    history.back();
};

subscribe.onclick = function() {
    let answer = confirm("Хотите подписаться?");
    if(answer == true){
        alert("Спасибо за подписку!");
    }
    else{
        alert("Может позже");
    }
};

user.onclick = function() {
    username = prompt("Введите ваш ник");
    nik.textContent = `Ваш ник: ${username}`;
};

close.onclick = function() {
    window.close();
};
