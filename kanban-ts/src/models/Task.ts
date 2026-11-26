import {ITaskData, TaskPriority, TaskStatus} from '../types/kanban.js';
export class Task implements ITaskData{
    public readonly id: string;
    public title: string;
    public description: string;
    public status: TaskStatus;
    public priority: TaskPriority;
    public readonly createdAt: string;

    constructor(data: ITaskData){
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.status = data.status;
        this.priority = data.priority;
        this.createdAt = data.createdAt;
    }

    public static createNew(title: string, description: string, priority: TaskPriority): Task{
        return new Task({
            id: crypto.randomUUID(),
            title: title.trim(),
            description: description.trim(),
            status: 'todo',
            priority,
            createdAt: new Date().toLocaleDateString('ru-RU')
        });
    }
    public moveTo(newStatus: TaskStatus): void{
        this.status = newStatus;
    }

    public update(title: string, description: string, priority: TaskPriority): void {
        this.title = title.trim();
        this.description = description.trim();
        this.priority = priority;
    }
    
    public toJSON(): ITaskData{
        return{
            id: this.id,
            title: this.title,
            description: this.description,
            status: this.status,
            priority: this.priority,
            createdAt: this.createdAt
        };
    }
}