import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await signup(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create an account. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-20">
      <p className="eyebrow mb-3">Account</p>
      <h1 className="font-display font-bold text-3xl mb-8">Create an account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Name</label>
          <input
            type="text"
            required
            className="input-field"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Email</label>
          <input
            type="email"
            required
            className="input-field"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wide text-slate block mb-1.5">Password</label>
          <input
            type="password"
            required
            minLength={6}
            className="input-field"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <p className="font-mono text-xs text-slate mt-1">At least 6 characters.</p>
        </div>

        {error && <p className="font-mono text-sm text-rust">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="font-mono text-sm text-slate mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-ink underline hover:text-rust">
          Log in
        </Link>
      </p>
    </div>
  );
}
