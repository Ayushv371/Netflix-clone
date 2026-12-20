import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail('demo@netflixclone.dev');
    setPassword('password123');
    setError('');
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-netflix-darker px-4 py-20">
      {/* Subtle cinematic background */}
      <img
        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1800&auto=format&fit=crop&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/10 bg-black/80 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        <Link to="/" className="mb-8 inline-block text-3xl font-black tracking-tighter text-netflix-red">
          NETFLIX
        </Link>

        <h1 className="text-2xl font-bold text-white sm:text-3xl">Sign In</h1>

        {error && (
          <div className="mt-4 rounded-md border border-red-500/40 bg-red-950/70 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-md border border-zinc-700 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-md border border-zinc-700 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-netflix-red py-3.5 text-sm font-bold text-white transition-colors hover:bg-netflix-redHover disabled:opacity-60"
          >
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Demo credentials helper */}
        <div className="mt-5 rounded-md border border-white/10 bg-zinc-900/70 p-3.5 text-xs text-zinc-400">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-zinc-200">Demo Account (after seeding)</p>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                demo@netflixclone.dev / password123
              </p>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="shrink-0 rounded border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/10"
            >
              Fill
            </button>
          </div>
        </div>

        <p className="mt-6 text-sm text-zinc-400">
          New to Netflix?{' '}
          <Link to="/register" className="font-semibold text-white hover:underline">
            Sign up now
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
