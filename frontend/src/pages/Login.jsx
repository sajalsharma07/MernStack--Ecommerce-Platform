import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || '/');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not log in. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-20">
      <p className="eyebrow mb-3">Account</p>
      <h1 className="font-display font-bold text-3xl mb-8">Log in</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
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
            className="input-field"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <p className="font-mono text-sm text-rust">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="font-mono text-sm text-slate mt-6">
        No account?{' '}
        <Link to="/signup" className="text-ink underline hover:text-rust">
          Sign up
        </Link>
      </p>
    </div>
  );
}
