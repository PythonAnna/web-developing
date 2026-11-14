export class TaskManager{
    tasks = [];
    nextId = 1;

    addTask(taskText){
        const task = {
            id: this.nextId++,
            text: taskText,
            isDone: false
        }

        this.tasks.push(task);

        return task;
    }

    deleteTask(index){
        for(let i = 0; i < this.tasks.length; i++){
            if(index === this.tasks[i].id){
                this.tasks.splice(i, 1);
                break;
            }
        }
    }

    toggleTask(index){
        for(let i = 0; i < this.tasks.length; i++){
            if(index == this.tasks[i].id){
                this.tasks[i].isDone = !this.tasks[i].isDone;
                break;
            }
        }
    }
}