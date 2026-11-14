export class TaskManager{
    constructor(){
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(text){
        const task = {
            id: this.nextId++,
            text: text,
            completed: false
        };

        this.tasks = [...this.tasks, task];

        console.log(`Добавлена новая задача: ${task.text}`);

        return task;
    }

    deleteTask(id){
        let val = id;
        for(let i = 0; i < this.tasks.length; i++){
            if(this.tasks[i] && val == this.tasks[i].id){
                this.tasks.splice(i, 1);
                break;
            }
        }
    }

    toggleTask(id){
        for(let i = 0; i < this.tasks.length; i++){
            if(this.tasks[i] && id == this.tasks[i].id){
                this.tasks[i].completed = !this.tasks[i].completed;
                break;
            }
        }
    }

    getTasks(){
        return [...this.tasks];
    }

    cleanAllTasks(){
        this.tasks = []; 
        this.nextId = 1;
    }
}