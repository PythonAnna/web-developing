import {Task} from '../models/Task.js';
import { ITaskData } from '../types/kanban.js';

export class StorageService {
    private readonly storageKey: string;

    constructor(storageKey: string = 'kanban_tasks_v1'){
        this.storageKey = storageKey;
    }
    
    public saveTasks(tasks: Task[]): void{
        const plainObjects: ITaskData[] = tasks.map((task) => task.toJSON());
        localStorage.setItem(this.storageKey, JSON.stringify(plainObjects));
    }

    public loadTasks(): Task[] {
        const rawData = localStorage.getItem(this.storageKey);
        if(!rawData){
            return[];
        }

        try{
            const parsed: unknown = JSON.parse(rawData);
            if(!Array.isArray(parsed)){
                return[];
            }

            return parsed.map((item: ITaskData) => new Task(item));
        } catch (error) {
            console.error('Не удалось прочитать задачи из localStorage:', error);
            return[];
        }
    }

    public clear(): void{
        localStorage.removeItem(this.storageKey);
    }
}