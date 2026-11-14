import{renderTasks} from './render.js';
import{TaskManager} from './taskManager.js';

const manager = new TaskManager();

let inp = document.getElementById("inp");
let btn = document.getElementById("btn");

btn.onclick = () => {
    const text = inp.value;
    manager.addTask(text);
    renderTasks(manager.tasks, del, done);
    inp.value = "";
};

function del(id){
    manager.deleteTask(id);
    renderTasks(manager.tasks, del, done);
};

function done(id){
    manager.toggleTask(id);
    renderTasks(manager.tasks, del, done);
}