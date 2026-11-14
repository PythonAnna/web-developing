let items = [];
let btn = document.getElementById("btn");
let product = document.getElementById("product");
let list = document.getElementById("list");
let save = document.getElementById("save");
let clean = document.getElementById("clean");
let cleanAll = document.getElementById("cleanAll");
let exportjson = document.getElementById("exportjson");
let json = document.getElementById("json");
let toList = document.getElementById("toList");
let importjson = document.getElementById("importjson");
let score = document.getElementById("score");

function result(){
    for(let i = 0; i < items.length; i ++){
        let del = document.createElement("button");
        del.textContent = "Удалить";

        let newtext = document.createElement("li");
        newtext.textContent = items[i];

        newtext.append(del);

        list.append(newtext);


        del.onclick = function(){
            items.splice(i, 1);
            localStorage.setItem('shoppingList', JSON.stringify(items)); 
            newtext.remove();
            score.textContent = "Итого: "+items.length;
        };
        score.textContent = "Итого: "+items.length;
    };
};

if(localStorage.getItem('shoppingList')){
    items = JSON.parse(localStorage.getItem('shoppingList'));
    result();
};

btn.onclick = function(){
    let val = product.value;
    items.push(val);
    list.innerHTML = "";
    result();
};

save.onclick = function(){
    let jsonString = JSON.stringify(items);
    let jsonScore = JSON.stringify(score);
    localStorage.setItem('shoppingList', jsonString, 'score', jsonScore);

};

clean.onclick = function(){
    localStorage.clear();
    list.innerHTML = "";
};

cleanAll.onclick = function(){
    localStorage.clear();
};

exportjson.onclick = function(){
    json.textContent = localStorage.getItem('shoppingList');
};

toList.onclick = function(){
    let val = importjson.value;

    if(val!==""){
        try{
            for (let i = 0; i < JSON.parse(val).length; i++){
                items.push(JSON.parse(val)[i]);
            };
            list.innerHTML = "";
            result();
        }
        catch(e){
            alert("Невеный формат JSON!");
        }
    }
};