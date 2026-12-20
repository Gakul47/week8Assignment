function prettyDate(value) {
  if (!value) return 'No due date';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(value));
}
export default function TaskCard({ task, onToggle, onEdit, onDelete, deleting }) {
  return <article className={`task-card ${task.isCompleted ? 'completed' : ''}`}>
    <div className="task-top"><label className="check-wrap"><input type="checkbox" checked={task.isCompleted} onChange={e => onToggle(task, e.target.checked)} aria-label={`Mark ${task.title} ${task.isCompleted ? 'incomplete' : 'complete'}`} /><span className="checkmark" /></label><span className={`status ${task.isCompleted ? 'done' : ''}`}>{task.isCompleted ? 'Completed' : 'In progress'}</span></div>
    <h3>{task.title}</h3><p className="task-description">{task.description || 'No description provided.'}</p>
    <div className="task-bottom"><span className="due-date">◷ {prettyDate(task.dueDate)}</span><div className="task-actions"><button className="text-button" onClick={() => onEdit(task)}>Edit</button><button className="text-button danger-text" onClick={() => onDelete(task)} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete'}</button></div></div>
  </article>;
}
