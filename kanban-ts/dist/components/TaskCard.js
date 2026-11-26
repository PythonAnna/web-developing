const PRIORITY_LABELS = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий'
};
export function createTaskCard(task, callbacks) {
    const card = document.createElement('article');
    card.className = `task-card task-card--${task.priority}`;
    card.draggable = true;
    card.dataset.id = task.id;
    card.innerHTML = `
        <div class="task-card__top">
            <span class="badge badge--${task.priority}">
                ${PRIORITY_LABELS[task.priority]}
            </span>
            <span class="task-card__date">
                ${task.createdAt}
            </span>
        </div>
        <h3 class="task-card__title"></h3>
        <p class="task-card__desc"></p>
        <div class="task-card__actions">
            <button type="button" class="btn-icon btn-edit" title="Редактировать">✎</button>
            <button type="button" class="btn-icon btn-delete" title="Удалить">🗑</button>
        </div>`;
    const titleEl = card.querySelector('.task-card__title');
    const descEl = card.querySelector('.task-card__desc');
    if (titleEl)
        titleEl.textContent = task.title;
    if (descEl)
        descEl.textContent = task.description || 'Без описания';
    card.querySelector('.btn-delete')?.addEventListener('click', () => callbacks.onDelete(task.id));
    card.querySelector('.btn-edit')?.addEventListener('click', () => callbacks.onEdit(task));
    return card;
}
