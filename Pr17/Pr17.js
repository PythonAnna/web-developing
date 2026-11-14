let equals = document.getElementById("equals");
let clean = document.getElementById("clean");
let dif = document.getElementById("dif");
let sum = document.getElementById("sum");
let multiply = document.getElementById("multiply");
let divide = document.getElementById("divide");
let del = document.getElementById("del");
let dot = document.getElementById("dot");
let scr = document.getElementById("screen");
let btns = document.getElementById("btns");
let last = document.getElementById("last");


let nums = "";

function updateScreen(){
    scr.value = nums;
}

for(let i = 0; i < 10; i++){
    let btn = document.createElement("button");
    btn.textContent = i;
    btn.id = "n" + i;
    btns.append(btn);
    btn.onclick = function(){
        nums += String(i);
        updateScreen();
    };
};

clean.onclick = function(){
    nums = ""; 
    updateScreen();
};

del.onclick = function(){
    nums = nums.slice(0, -1);
    updateScreen();
};

dif.onclick = function(){
    nums += "-";
    updateScreen();
};

sum.onclick = function(){
    nums += "+";
    updateScreen();
};

multiply.onclick = function(){
    nums += "*";
    updateScreen();
};

divide.onclick = function(){
    nums += "/";
    updateScreen();
};

dot.onclick = function(){
    nums += ".";
    updateScreen();
};

equals.onclick = function(){
    let result = eval(nums);

    if (result !== undefined) {
        let full = nums + " = " + result;
        let saved = JSON.parse(localStorage.getItem('store')) || [];
        saved.push(full);
        localStorage.setItem('store', JSON.stringify(saved));
        last.innerHTML = "";
        let lastThree = saved.slice(-3);

        for(let i = 0; i<lastThree.length; i++){
            let el = document.createElement("p");
            el.textContent = lastThree[i];
            last.append(el);
        };

        nums = String(result);
        updateScreen();
    };
};