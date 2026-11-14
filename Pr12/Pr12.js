const films = ["Гарри Поттер и философский камень","Гарри Поттер и узник Азкабана","Гарри Поттер и дары смерти","Фантастические твари и где они обитают","Майор Гром: Игра"];
const years = [2001,2004,2010,2016,2024];
const info = [
    "В одиннадцатый день рождения Гарри, странный гость, неожиданно появившийся на пороге, приносит письмо, из которого мальчик узнаёт, что на самом деле он чистокровный волшебник и принят в Хогвартс — школу магии.", 
    "Герои должны раскрыть тайну узника, сбежавшего из зловещей тюрьмы Азкабан, чье пребывание на воле создает для Гарри смертельную опасность…", 
    "Гарри Поттера ждёт самое страшное испытание в жизни — смертельная схватка с Волан-де-Мортом.", 
    "Фильм рассказывает о приключениях писателя Ньюта Саламандера в Нью-Йоркском секретном обществе волшебниц и волшебников, происходивших за 70 лет до того, как Гарри Поттер прочитает книгу этого писателя в школе.", 
    "События разворачиваются спустя год после поимки Чумного Доктора. Игорь Гром стал настоящей суперзвездой Санкт-Петербурга: про него рисуют комиксы, снимают мерч, а горожане считают его народным героем."];
const genre = ["Фэнтези", "Фэнтези", "Фэнтези", "Фэнтези", "Боевик"];
const grade = [8.2, 7.5, 9.0, 8.2, 7.5];

//№5-7

// for(let i = 0; i < films.length; i++){
//     document.getElementById("filmname").innerHTML += `<li>${films[i]}</li>`;
// }

//№8

// let i = 0;
// while(i < films.length){
//     document.getElementById("filmname").innerHTML += `<li>${films[i]}</li>`;
//     i++;
// }

//№9-10, 15-16

// for(let i = 0; i< films.length; i++){
//     for(i = 0; i< years.length; i++){
//         for(i = 0; i< genre.length; i++)
//         document.getElementById("filmname").innerHTML += `<li>${films[i]}, ${years[i]} год, жанр: ${genre[i]}</li>`;
//     }
// }

//№11-14

// function filmsList(film, text){
//     return document.getElementById("filmname").innerHTML += `<li>${film} - ${text}</li>`;
// }

// for(let i = 0; i < films.length; i++){
//     filmsList(films[i], info[i]);
// }

//№17-19

// let but = document.getElementById("MyBut");

// function filmInfo(film){
//     for(let i = 0; i < films.length; i++){
//         if(film == films[i]){
//             return info[i];
//         }
//     }
// }

// but.onclick = function(){alert(filmInfo("Майор Гром: Игра"));}

//№20-22
// for(let i = 0; i < films.length; i++){
//     document.getElementById("filmname").innerHTML += `<li>${i+1} ${films[i]} оценка: ${grade[i]}</li>`;
// }

//№23
// let i = 0;
// do{
//     document.getElementById("filmname").innerHTML += `<li>${i+1} ${films[i]} оценка: ${grade[i]}</li>`;
//     i++;
// }while(i<3);

//№24-25
// function avg(){
//     let sum=0;
//     for(let i = 0; i < grade.length; i++){
//         sum+=grade[i];
//     }
//     return sum / grade.length;
// }

// document.getElementById("filmname").innerHTML += `<li>Средняя оценка: ${avg()}</li>`;

//№26
// for(let i = 0; i < films.length; i++){
//     if(grade[i]<8.0){
//         document.getElementById("filmname").innerHTML += `<li>${i+1} ${films[i]} оценка: ${grade[i]} - рекомендуем смотреть позже</li>`;
//     }
//     else{
//         document.getElementById("filmname").innerHTML += `<li>${i+1} ${films[i]} оценка: ${grade[i]}</li>`;
//     }
// }

//№27-28
let but = document.getElementById("ButBet");

function better(){
    for(let i = 0; i < films.length; i++){
        if(grade[i]>8.0){
            document.getElementById("best").innerHTML += `<li>${films[i]} оценка: ${grade[i]}</li>`;
        }
    }
}

but.onclick = better;

//№29
for(let i = 0; i < films.length; i++){
    document.getElementById("card").innerHTML 
    += `<div>
        <h3>${films[i]}</h3>
        <h4><h4>
        <p>${years[i]} г. Жанр: ${genre[i]}, оценка: ${grade[i]}</p>
    </div>`;
}

//№30
let end = document.getElementById("end");
function thenks(){
    return document.getElementById("text").innerHTML = `<h3>Спасибо за использование каталога!</h3>`;
}
end.onclick = thenks;

let back = document.getElementById("back");
back.onclick = function(){
    history.back();
}