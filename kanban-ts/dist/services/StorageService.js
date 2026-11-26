import { Task } from '../models/Task.js';
export class StorageService {
    storageKey;
    constructor(storageKey = 'kanban_tasks_v1') {
        this.storageKey = storageKey;
    }
    saveTasks(tasks) {
        const plainObjects = tasks.map((task) => task.toJSON());
        localStorage.setItem(this.storageKey, JSON.stringify(plainObjects));
    }
    loadTasks() {
        const rawData = localStorage.getItem(this.storageKey);
        if (!rawData) {
            return [];
        }
        try {
            const parsed = JSON.parse(rawData);
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed.map((item) => new Task(item));
        }
        catch (error) {
            console.error('Не удалось прочитать задачи из localStorage:', error);
            return [];
        }
    }
    clear() {
        localStorage.removeItem(this.storageKey);
    }
}
