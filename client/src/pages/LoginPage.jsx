import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth.js';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      navigate('/boards');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen theme-bg-base glow-radial flex items-center justify-center px-4">
      <div className="theme-bg-secondary border-glow rounded-2xl theme-shadow-glow w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-gradient">Log in to Trello Clone</h1>
          <p className="theme-text-muted mt-2 text-sm">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium theme-text-secondary mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="w-full theme-bg-input border-glow rounded-lg px-4 py-2.5 text-sm theme-text placeholder-slate-500 outline-none focus:ring-2 focus:ring-neon-indigo/50 focus:border-neon-indigo/30 transition-all"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium theme-text-secondary mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full theme-bg-input border-glow rounded-lg px-4 py-2.5 text-sm theme-text placeholder-slate-500 outline-none focus:ring-2 focus:ring-neon-indigo/50 focus:border-neon-indigo/30 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-neon-indigo to-neon-cyan text-white py-2.5 rounded-lg font-display font-semibold hover:shadow-neon-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-sm theme-text-muted mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-neon-cyan hover:text-neon-indigo font-medium transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
