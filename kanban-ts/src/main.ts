console.log('Канбан-доска запущена');
import {Task} from './models/Task.js';
import { StorageService } from './services/StorageService.js';
import { KanbanBoard } from './core/KanbanBoard.js';
import {TaskPriority} from './types/kanban.js'

const coding = Task.createNew('Программировать', 'Буду писать мега крутой код!', 'high');
const washTheDishes = Task.createNew('Мыть посуду', 'Не такая уж сложная задача', 'low');
coding.moveTo('in-progress');

const storage = new StorageService;
// storage.saveTasks([coding, washTheDishes]);

const savedTasks = storage.loadTasks();
console.log("Сохраненные задачи: ", savedTasks);

const board = new KanbanBoard(storage, openEditModal);
board.init();

const editForm = document.querySelector<HTMLFormElement>('#edit-task-form');
const editId = document.querySelector<HTMLInputElement>('#edit-task-id');
const editTitle = document.querySelector<HTMLInputElement>('#edit-title');
const editDesc = document.querySelector<HTMLTextAreaElement>('#edit-desc');
const editPriority = document.querySelector<HTMLSelectElement>('#edit-priority');
const cancelEditBtn = document.querySelector<HTMLButtonElement>('#cancel-edit-btn');

function openEditModal(task: Task): void{
    editId!.value = task.id;
    editTitle!.value = task.title;
    editDesc!.value = task.description;
    editPriority!.value = task.priority;
    editDialog!.showModal();
}

if( !editForm || !editId || !editTitle || !editDesc || !editPriority){
    throw new Error('Элементы формы изменения задачи не найдены в разметке');
}

editForm.addEventListener('submit', (event: SubmitEvent) =>{
    event.preventDefault();
    const id = editId.value;
    const title = editTitle.value.trim();
    const description = editDesc.value.trim();
    const priority = editPriority.value as TaskPriority;

    if(title.length < 3 || title.length > 80) return;

    board.editTask(id, title, description, priority);
    editDialog?.close();
});

cancelEditBtn?.addEventListener('click', () => editDialog?.close());

const form = document.querySelector<HTMLFormElement>('#add-task-form');
const titleInput = document.querySelector<HTMLInputElement>('#task-title');
const descInput = document.querySelector<HTMLInputElement>('#task-desc');
const prioritySelect = document.querySelector<HTMLSelectElement>('#task-priority');
const errorBox = document.querySelector<HTMLParagraphElement>('#form-error');
const clearBoard = document.querySelector<HTMLParagraphElement>('#clear-board-btn');
const editDialog = document.querySelector<HTMLDialogElement>('#edit-dialog');

if( !form || !titleInput || !descInput || !prioritySelect || !errorBox){
    throw new Error('Элементы формы добавления задачи не найдены в разметке');
}

clearBoard?.addEventListener('click', () => {
    const ok = confirm('Вы действительно хотите удалить все задачи?');
    if(ok) board.clearAll();
});

form.addEventListener('submit', (event: SubmitEvent) =>{
    event.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const priority = prioritySelect.value as TaskPriority;

    if (title.length < 3) {
        errorBox.textContent = 'Ошибка: заголовок должен содержать не менее 3 символов.';
        errorBox.hidden = false;
        titleInput.focus();
        return;
    }

    if (title.length > 80) {
        errorBox.textContent = 'Ошибка: заголовок не должен превышать 80 символов.';
        errorBox.hidden = false;
        titleInput.focus();
        return;
    }

    errorBox.hidden = true;
    board.addTask(title, description, priority);
    form.reset();
    titleInput.focus();
});
