console.log('Канбан-доска запущена');
import { Task } from './models/Task.js';
import { StorageService } from './services/StorageService.js';
import { KanbanBoard } from './core/KanbanBoard.js';
const coding = Task.createNew('Программировать', 'Буду писать мега крутой код!', 'high');
const washTheDishes = Task.createNew('Мыть посуду', 'Не такая уж сложная задача', 'low');
coding.moveTo('in-progress');
const storage = new StorageService;
// storage.saveTasks([coding, washTheDishes]);
const savedTasks = storage.loadTasks();
console.log("Сохраненные задачи: ", savedTasks);
const editForm = document.querySelector('#edit-task-form');
const editId = document.querySelector('#edit-task-id');
const editTitle = document.querySelector('#edit-title');
const editDesc = document.querySelector('#edit-desc');
const editPriority = document.querySelector('#edit-priority');
const cancelEditBtn = document.querySelector('#cancel-edit-btn');
function openEditModal(task) {
    editId.value = task.id;
    editTitle.value = task.title;
    editDesc.value = task.description;
    editPriority.value = task.priority;
    editDialog.showModal();
}
if (!editForm || !editId || !editTitle || !editDesc || !editPriority) {
    throw new Error('Элементы формы изменения задачи не найдены в разметке');
}
editForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const id = editId.value;
    const title = editTitle.value.trim();
    const description = editDesc.value.trim();
    const priority = editPriority.value;
    if (title.length < 3 || title.length > 80)
        return;
    board.editTask(id, title, description, priority);
    editDialog?.close();
});
cancelEditBtn?.addEventListener('click', () => editDialog?.close());
const board = new KanbanBoard(storage, openEditModal);
board.init();
const form = document.querySelector('#add-task-form');
const titleInput = document.querySelector('#task-title');
const descInput = document.querySelector('#task-desc');
const prioritySelect = document.querySelector('#task-priority');
const errorBox = document.querySelector('#form-error');
const clearBoard = document.querySelector('#clear-board-btn');
const editDialog = document.querySelector('#edit-dialog');
if (!form || !titleInput || !descInput || !prioritySelect || !errorBox) {
    throw new Error('Элементы формы добавления задачи не найдены в разметке');
}
clearBoard?.addEventListener('click', () => {
    const ok = confirm('Вы действительно хотите удалить все задачи?');
    if (ok)
        board.clearAll();
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const priority = prioritySelect.value;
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
