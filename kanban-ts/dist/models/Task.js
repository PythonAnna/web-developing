export class Task {
    id;
    title;
    description;
    status;
    priority;
    createdAt;
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.status = data.status;
        this.priority = data.priority;
        this.createdAt = data.createdAt;
    }
    static createNew(title, description, priority) {
        return new Task({
            id: crypto.randomUUID(),
            title: title.trim(),
            description: description.trim(),
            status: 'todo',
            priority,
            createdAt: new Date().toLocaleDateString('ru-RU')
        });
    }
    moveTo(newStatus) {
        this.status = newStatus;
    }
    update(title, description, priority) {
        this.title = title.trim();
        this.description = description.trim();
        this.priority = priority;
    }
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            status: this.status,
            priority: this.priority,
            createdAt: this.createdAt
        };
    }
}
