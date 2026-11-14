import{TaskManager} from './modules/TaskManager.js'
let manager = new TaskManager();

let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let list = document.getElementById("list");
let ts = document.getElementById("ts");
let Id = document.getElementById("Id");
let delById = document.getElementById("delById");
let nextId = 1;
let cleanAll = document.getElementById("cleanAll");
let all = document.getElementById("all");
let check = document.getElementById("check");
let active = document.getElementById("active");
let get = document.getElementById("get");
let date = document.getElementById("date");
let getDate = document.getElementById("getDate");

let filter = "all";

function render() {
    list.innerHTML = "";

    let allTasks = manager.getTasks();
    let tasks = [];

    for(let i = 0; i < allTasks.length; i++){
        let task = allTasks[i];

        if (filter === "all"){
            tasks.push(task);
        } 
        else if(filter === "completed" && task.completed === true){
            tasks.push(task);
        }
        else if(filter === "active" && task.completed === false){
            tasks.push(task);
        }
    }


    for(let i = 0; i < tasks.length; i++){
        let task = tasks[i];

        let newTask = document.createElement("li");
        const {id, text, completed} = task;
        newTask.textContent = [id, text, completed].join(", ");
    
        let del = document.createElement("button");
        del.textContent = "Удалить";
        
        del.onclick = () => {
            manager.deleteTask(task.id);
            render();
        };

        let com = document.createElement("input");
        com.type="checkbox";
        com.checked = task.completed;
        com.onclick = () => {
            manager.toggleTask(task.id);
            render();
        };

        newTask.append(com);
        newTask.append(del);
        list.append(newTask);
    };
}
    
btn.addEventListener("click", () => 
{
    manager.addTask(inp.value);
    render();
}
);

delById.onclick = function() {
    let val = Number(Id.value);
    manager.deleteTask(val);
    render();
};

all.onclick = function(){
    filter = "all";
    render();
}

check.onclick = function(){
    filter = "completed";
    render();
};

active.onclick = function(){
    filter = "active";
    render();
};

cleanAll.onclick = () => {manager.cleanAllTasks(); render();};

getDate.onclick = () =>{
    date.textContent = `Дата последнего обновления: ${document.lastModified}`;
    getDate.remove();
};


