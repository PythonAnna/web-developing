import { Task } from '../models/Task.js';
import { createTaskCard } from '../components/TaskCard.js';
export class KanbanBoard {
    tasks = [];
    storage;
    listContainers = new Map();
    counterElements = new Map();
    onEditCallback;
    constructor(storage, onEditCallback) {
        this.storage = storage;
        this.onEditCallback = onEditCallback;
        this.cacheDomElements();
        this.setupDragAndDrop();
    }
    cacheDomElements() {
        const statuses = ['todo', 'in-progress', 'done'];
        statuses.forEach((status) => {
            const listEl = document.querySelector(`#list-${status}`);
            const countEl = document.querySelector(`#count-${status}`);
            if (!listEl || !countEl) {
                throw new Error(`Не найдены DOM-элементы для колонки "${status}"`);
            }
            this.listContainers.set(status, listEl);
            this.counterElements.set(status, countEl);
        });
    }
    init() {
        this.tasks = this.storage.loadTasks();
        this.render();
    }
    addTask(title, description, priority) {
        const task = Task.createNew(title, description, priority);
        this.tasks.push(task);
        this.syncAndRender();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter((task) => task.id !== id);
        this.syncAndRender();
    }
    editTask(id, title, description, priority) {
        for (let i = 0; i < this.tasks.length; i++) {
            if (id == this.tasks[i].id) {
                const task = this.tasks[i];
                task.update(title, description, priority);
            }
        }
        this.syncAndRender();
    }
    clearAll() {
        this.tasks = [];
        this.storage.clear();
        this.render();
    }
    syncAndRender() {
        this.storage.saveTasks(this.tasks);
        this.render();
    }
    render() {
        const statuses = ['todo', 'in-progress', 'done'];
        statuses.forEach((status) => {
            const container = this.listContainers.get(status);
            const counter = this.counterElements.get(status);
            if (!container || !counter)
                return;
            container.innerHTML = '';
            const filtered = this.tasks.filter((task) => task.status === status);
            counter.textContent = String(filtered.length);
            if (filtered.length === 0) {
                container.innerHTML = '<div class="column-empty">Перетащите карточку сюда</div>';
                return;
            }
            const fragment = document.createDocumentFragment();
            filtered.forEach((task) => {
                const card = createTaskCard(task, {
                    onDelete: (id) => this.deleteTask(id),
                    onEdit: (targetTask) => this.onEditCallback(targetTask)
                });
                fragment.appendChild(card);
            });
            container.appendChild(fragment);
        });
        const statsEl = document.querySelector('#board-stats');
        if (statsEl) {
            const doneCount = this.tasks.filter((task) => task.status === 'done');
            statsEl.textContent =
                `Всего: ${this.tasks.length} | Готово: ${Math.round(doneCount.length / this.tasks.length * 100)}%`;
        }
    }
    moveTask(id, targetStatus) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task || task.status === targetStatus) {
            return;
        }
        task.moveTo(targetStatus);
        this.syncAndRender();
    }
    setupDragAndDrop() {
        document.addEventListener('dragstart', (event) => {
            const target = event.target;
            const card = target.closest('.task-card');
            if (!card || !card.dataset.id)
                return;
            event.dataTransfer?.setData('text/plain', card.dataset.id);
            card.classList.add('is-dragging');
        });
        document.addEventListener('dragend', (event) => {
            const target = event.target;
            const card = target.closest('.task-card');
            card?.classList.remove('is-dragging');
        });
        const columns = document.querySelectorAll('.board-column');
        columns.forEach((column) => {
            column.addEventListener('dragover', (event) => {
                event.preventDefault();
                column.classList.add('drag-over');
            });
            column.addEventListener('dragleave', () => {
                column.classList.remove('drag-over');
            });
            column.addEventListener('drop', (event) => {
                event.preventDefault();
                column.classList.remove('drag-over');
                const taskId = event.dataTransfer?.getData('text/plain');
                const targetStatus = column.dataset.status;
                if (taskId && targetStatus) {
                    this.moveTask(taskId, targetStatus);
                }
            });
        });
    }
}
