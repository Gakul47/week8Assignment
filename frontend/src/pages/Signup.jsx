import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { setAccessToken } from '../services/auth.js';
import AuthLayout from '../components/AuthLayout.jsx';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await api.post('/auth/signup', form);
      setAccessToken(data.token); localStorage.setItem('todo_user', JSON.stringify(data.user)); navigate('/', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Unable to create your account. Please try again.'); }
    finally { setBusy(false); }
  }
  return <AuthLayout title="Create your account" subtitle="A clear plan makes room for great work." footer={<>Already registered? <Link to="/login">Sign in</Link></>}>
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="notice error" role="alert">{error}</div>}
      <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={change} maxLength="80" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={change} required /></label>
      <label>Password<input name="password" type="password" autoComplete="new-password" minLength="8" value={form.password} onChange={change} required /><small>Use at least 8 characters.</small></label>
      <button className="primary full" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
    </form>
  </AuthLayout>;
}
