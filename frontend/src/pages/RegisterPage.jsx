import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await register({ name, email, password });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-netflix-darker px-4 py-20">
      <img
        src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/10 bg-black/80 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        <Link to="/" className="mb-8 inline-block text-3xl font-black tracking-tighter text-netflix-red">
          NETFLIX
        </Link>

        <h1 className="text-2xl font-bold text-white sm:text-3xl">Create Account</h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Start streaming movies and building your personal watchlist.
        </p>

        {error && (
          <div className="mt-4 rounded-md border border-red-500/40 bg-red-950/70 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none"
          />

          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none"
          />

          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min. 6 characters)"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-netflix-red py-3.5 text-sm font-bold text-white transition-colors hover:bg-netflix-redHover disabled:opacity-60"
          >
            {submitting ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-sm text-zinc-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white hover:underline">
            Sign in
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
