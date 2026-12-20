import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { clearAccessToken } from '../services/auth.js';
import TaskForm from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]); const [loading, setLoading] = useState(true); const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null); const [deletingId, setDeletingId] = useState(null); const [notice, setNotice] = useState(''); const [filter, setFilter] = useState('all');
  const navigate = useNavigate(); const user = JSON.parse(localStorage.getItem('todo_user') || '{}');
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try { const { data } = await api.get('/tasks'); setTasks(data); }
    catch (error) { setNotice(error.response?.data?.message || 'Could not load tasks. Check that the API is running.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadTasks(); }, [loadTasks]);
  const visibleTasks = useMemo(() => tasks.filter(t => filter === 'all' || (filter === 'active' ? !t.isCompleted : t.isCompleted)), [tasks, filter]);
  async function saveTask(values) {
    setSaving(true); setNotice('');
    try {
      if (editing) { const { data } = await api.patch(`/tasks/${editing._id}`, values); setTasks(old => old.map(t => t._id === data._id ? data : t)); setEditing(null); setNotice('Task updated successfully.'); }
      else { const { data } = await api.post('/tasks', values); setTasks(old => [data, ...old]); setNotice('Task added successfully.'); }
    } catch (error) { setNotice(error.response?.data?.message || 'Unable to save the task.'); }
    finally { setSaving(false); }
  }
  async function toggleTask(task, isCompleted) {
    try { const { data } = await api.patch(`/tasks/${task._id}`, { isCompleted }); setTasks(old => old.map(t => t._id === data._id ? data : t)); }
    catch (error) { setNotice(error.response?.data?.message || 'Could not update task status.'); }
  }
  async function deleteTask(task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    setDeletingId(task._id); setNotice('');
    try { await api.delete(`/tasks/${task._id}`); setTasks(old => old.filter(t => t._id !== task._id)); if (editing?._id === task._id) setEditing(null); setNotice('Task deleted successfully.'); }
    catch (error) { setNotice(error.response?.data?.message || 'Task could not be deleted.'); }
    finally { setDeletingId(null); }
  }
  function logout() { clearAccessToken(); localStorage.removeItem('todo_user'); navigate('/login', { replace: true }); }
  const completed = tasks.filter(t => t.isCompleted).length;
  return <main className="dashboard-shell">
    <header className="topbar"><a className="wordmark" href="/">day<span>mark.</span></a><div className="user-area"><span className="avatar">{(user.name || 'U').charAt(0).toUpperCase()}</span><span className="user-name">{user.name || 'Your account'}</span><button className="text-button" onClick={logout}>Log out</button></div></header>
    <section className="welcome"><div><p className="eyebrow">YOUR PERSONAL WORKSPACE</p><h1>Make today <em>count.</em></h1><p className="muted">A little progress, consistently, adds up.</p></div><div className="progress-stat"><strong>{completed}<span>/{tasks.length}</span></strong><small>tasks completed</small></div></section>
    {notice && <div className="notice" role="status"><span>{notice}</span><button aria-label="Dismiss notification" onClick={() => setNotice('')}>×</button></div>}
    <div className="dashboard-grid"><aside><TaskForm initialTask={editing} onSave={saveTask} onCancel={() => setEditing(null)} busy={saving} /></aside>
      <section className="tasks-section"><div className="section-heading"><div><p className="eyebrow">YOUR TASKS</p><h2>Things to do <span>{tasks.length}</span></h2></div><div className="filters" aria-label="Filter tasks"><button className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>All</button><button className={filter === 'active' ? 'selected' : ''} onClick={() => setFilter('active')}>Active</button><button className={filter === 'completed' ? 'selected' : ''} onClick={() => setFilter('completed')}>Done</button></div></div>
        {loading ? <div className="task-grid">{[1,2,3].map(n => <div className="skeleton" key={n}><i /><i /><i /></div>)}</div> : visibleTasks.length ? <div className="task-grid">{visibleTasks.map(task => <TaskCard key={task._id} task={task} onToggle={toggleTask} onEdit={setEditing} onDelete={deleteTask} deleting={deletingId === task._id} />)}</div> : <div className="empty-state"><div className="empty-icon">✳</div><h3>{filter === 'all' ? 'A fresh start.' : 'Nothing here yet.'}</h3><p>{filter === 'all' ? 'Add your first task to get the day moving.' : 'Try another filter or add a new task.'}</p></div>}
      </section></div>
    <footer className="page-footer">Small steps. Clear mind. Better days.</footer>
  </main>;
}
