let list = document.getElementById("list");

export function renderTasks(tasks, onDelete, check){
    list.innerHTML = "";
    for(let i = 0; i < tasks.length; i++){
        let task = tasks[i];
        let newTask = document.createElement("li");
        const {id, text, isDone} = task;
        newTask.textContent = [id, text, isDone].join(", ");
        list.append(newTask);

        let del = document.createElement("button");
        del.textContent = "Удалить";
        del.onclick = () => {
            onDelete(id);
        };
        newTask.append(del);

        newTask.addEventListener("click", () => {
            check(id);
        })

        if(isDone){
            newTask.classList.add("done");
        }
    }
}