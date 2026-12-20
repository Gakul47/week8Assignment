import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { setAccessToken } from '../services/auth.js';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await api.post('/auth/login', form);
      setAccessToken(data.token); localStorage.setItem('todo_user', JSON.stringify(data.user));
      navigate('/', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Unable to connect. Please try again.'); }
    finally { setBusy(false); }
  }
  return <AuthLayout title="Welcome back" subtitle="Sign in to pick up where you left off." footer={<>New here? <Link to="/signup">Create an account</Link></>}>
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="notice error" role="alert">{error}</div>}
      <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={change} required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" value={form.password} onChange={change} required /></label>
      <button className="primary full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  </AuthLayout>;
}
