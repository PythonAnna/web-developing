import {Task} from '../models/Task.js';
import { StorageService } from '../services/StorageService.js';
import { TaskPriority, TaskStatus } from '../types/kanban.js';
import { createTaskCard } from '../components/TaskCard.js';

export class KanbanBoard{
    private tasks: Task[] = [];
    private storage: StorageService;
    private listContainers: Map<TaskStatus, HTMLElement> = new Map();
    private counterElements: Map<TaskStatus, HTMLElement> = new Map();
    private onEditCallback: (task: Task) => void;

    constructor(storage: StorageService, onEditCallback: (task: Task) => void){
        this.storage = storage;
        this.onEditCallback = onEditCallback;
        this.cacheDomElements();
        this.setupDragAndDrop();
    }

    private cacheDomElements(): void{
        const statuses: TaskStatus[] = ['todo', 'in-progress', 'done'];
        statuses.forEach((status) => {
            const listEl = document.querySelector<HTMLElement>(`#list-${status}`);
            const countEl = document.querySelector<HTMLElement>(`#count-${status}`);
            if (!listEl || !countEl) {
                throw new Error(`Не найдены DOM-элементы для колонки "${status}"`);
            }
            this.listContainers.set(status, listEl);
            this.counterElements.set(status, countEl);
        });
    }

    public init(): void{
        this.tasks = this.storage.loadTasks();
        this.render();
    }

    public addTask(title: string, description: string, priority: TaskPriority): void{
        const task = Task.createNew(title, description, priority);
        this.tasks.push(task);
        this.syncAndRender();
    }

    public deleteTask(id: string): void {
        this.tasks = this.tasks.filter((task) => task.id !== id);
        this.syncAndRender();
    }

    public editTask(id: string, title: string, description: string, priority: TaskPriority): void{
        for(let i = 0; i < this.tasks.length; i++){
            if(id == this.tasks[i].id){
                const task = this.tasks[i];
                task.update(title, description, priority);
            }
        }
        this.syncAndRender();
    }

    public clearAll (): void {
        this.tasks = [];
        this.storage.clear();
        this.render();
    }

    private syncAndRender(): void {
        this.storage.saveTasks(this.tasks);
        this.render();
    }

    public render(): void{
        const statuses: TaskStatus[] = ['todo', 'in-progress', 'done'];

        statuses.forEach((status) => {
            const container = this.listContainers.get(status);
            const counter = this.counterElements.get(status);
            if(!container || !counter) return;

            container.innerHTML = '';
            const filtered = this.tasks.filter((task) => task.status === status);
            counter.textContent = String(filtered.length);

            if(filtered.length === 0){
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

        const statsEl = document.querySelector<HTMLElement>('#board-stats');
        if(statsEl){
            const doneCount = this.tasks.filter((task) => task.status === 'done');
            statsEl.textContent = 
                `Всего: ${this.tasks.length} | Готово: ${Math.round(
                    doneCount.length/this.tasks.length * 100
                )}%`;
        }
        
    }

    public moveTask(id: string, targetStatus: TaskStatus): void {
        const task = this.tasks.find((item) => item.id === id);
        if (!task || task.status === targetStatus){
            return;
        }
        task.moveTo(targetStatus);
        this.syncAndRender();
    }

    private setupDragAndDrop(): void{
        document.addEventListener('dragstart', (event: DragEvent) => {
            const target = event.target as HTMLElement;
            const card = target.closest<HTMLElement>('.task-card');
            if(!card || !card.dataset.id) return;

            event.dataTransfer?.setData('text/plain', card.dataset.id);
            card.classList.add('is-dragging');
        });

        document.addEventListener('dragend', (event: DragEvent) => {
            const target = event.target as HTMLElement;
            const card = target.closest<HTMLElement>('.task-card');
            card?.classList.remove('is-dragging');
        });

        const columns = document.querySelectorAll<HTMLElement>('.board-column');
        columns.forEach((column) => {
            column.addEventListener('dragover', (event: DragEvent) => {
                event.preventDefault();
                column.classList.add('drag-over');
            });

            column.addEventListener('dragleave', () => {
                column.classList.remove('drag-over');
            });

            column.addEventListener('drop', (event: DragEvent) => {
                event.preventDefault();
                column.classList.remove('drag-over');

                const taskId = event.dataTransfer?.getData('text/plain');
                const targetStatus = column.dataset.status as TaskStatus | undefined;

                if (taskId && targetStatus) {
                    this.moveTask(taskId, targetStatus);
                }
            });
        });
    }
}