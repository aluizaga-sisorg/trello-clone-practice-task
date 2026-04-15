import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth.js';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/boards');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen theme-bg-base glow-radial flex items-center justify-center px-4">
      <div className="theme-bg-secondary border-glow rounded-2xl theme-shadow-glow w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-gradient">Create an account</h1>
          <p className="theme-text-muted mt-2 text-sm">Get started with Trello Clone</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium theme-text-secondary mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              autoComplete="name"
              className="w-full theme-bg-input border-glow rounded-lg px-4 py-2.5 text-sm theme-text placeholder-slate-500 outline-none focus:ring-2 focus:ring-neon-indigo/50 focus:border-neon-indigo/30 transition-all"
            />
          </div>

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
              placeholder="At least 8 characters"
              autoComplete="new-password"
              className="w-full theme-bg-input border-glow rounded-lg px-4 py-2.5 text-sm theme-text placeholder-slate-500 outline-none focus:ring-2 focus:ring-neon-indigo/50 focus:border-neon-indigo/30 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-neon-indigo to-neon-cyan text-white py-2.5 rounded-lg font-display font-semibold hover:shadow-neon-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="text-center text-sm theme-text-muted mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-neon-cyan hover:text-neon-indigo font-medium transition-colors">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
