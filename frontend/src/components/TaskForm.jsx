import { useEffect, useState } from 'react';
const empty = { title: '', description: '', dueDate: '' };
export default function TaskForm({ initialTask, onSave, onCancel, busy }) {
  const [form, setForm] = useState(empty);
  useEffect(() => { setForm(initialTask ? { title: initialTask.title, description: initialTask.description || '', dueDate: initialTask.dueDate ? new Date(initialTask.dueDate).toISOString().slice(0, 10) : '' } : empty); }, [initialTask]);
  function submit(e) { e.preventDefault(); onSave({ ...form, dueDate: form.dueDate || null }); }
  return <form className="task-form" onSubmit={submit}>
    <div className="form-heading"><div><p className="eyebrow">{initialTask ? 'MAKE CHANGES' : 'NEW ITEM'}</p><h2>{initialTask ? 'Edit task' : 'Add a task'}</h2></div>{initialTask && <button type="button" className="text-button" onClick={onCancel}>Cancel</button>}</div>
    <label>Title<input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} maxLength="100" placeholder="e.g. Finish project report" required /></label>
    <label>Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} maxLength="1000" rows="3" placeholder="Add a few details (optional)" /></label>
    <label>Due date<input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} /></label>
    <button className="primary" disabled={busy}>{busy ? 'Saving…' : initialTask ? 'Save changes' : 'Add task'}</button>
  </form>;
}
