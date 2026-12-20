import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI, watchlistAPI } from '../api/client.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('netflix_token'));
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  }, []);

  const loadSession = useCallback(async () => {
    const savedToken = localStorage.getItem('netflix_token');
    if (!savedToken) {
      setLoading(false);
      return;
    }

    try {
      const [{ data: meData }, { data: wlData }] = await Promise.all([
        authAPI.me(),
        watchlistAPI.getAll(),
      ]);
      setUser(meData.user);
      setWatchlist(wlData.watchlist || []);
    } catch {
      localStorage.removeItem('netflix_token');
      setToken(null);
      setUser(null);
      setWatchlist([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const login = async (credentials) => {
    const { data } = await authAPI.login(credentials);
    localStorage.setItem('netflix_token', data.token);
    setToken(data.token);
    setUser(data.user);
    try {
      const { data: wlData } = await watchlistAPI.getAll();
      setWatchlist(wlData.watchlist || []);
    } catch {
      setWatchlist([]);
    }
    showToast(`Welcome back, ${data.user.name}`, 'success');
    return data;
  };

  const register = async (payload) => {
    const { data } = await authAPI.register(payload);
    localStorage.setItem('netflix_token', data.token);
    setToken(data.token);
    setUser(data.user);
    setWatchlist([]);
    showToast(`Welcome to Netflix, ${data.user.name}`, 'success');
    return data;
  };

  const logout = () => {
    localStorage.removeItem('netflix_token');
    setToken(null);
    setUser(null);
    setWatchlist([]);
    showToast('Signed out successfully', 'info');
  };

  const isInWatchlist = useCallback(
    (movieId) => watchlist.some((item) => (item._id || item) === movieId),
    [watchlist]
  );

  const toggleWatchlist = async (movie) => {
    if (!user) {
      showToast('Please sign in to save titles to My List', 'error');
      return { requiresAuth: true };
    }

    const movieId = movie._id || movie;
    const alreadySaved = isInWatchlist(movieId);

    try {
      if (alreadySaved) {
        const { data } = await watchlistAPI.remove(movieId);
        setWatchlist(data.watchlist || []);
        showToast(`Removed from My List`, 'info');
      } else {
        const { data } = await watchlistAPI.add(movieId);
        setWatchlist(data.watchlist || []);
        showToast(`${movie.title || 'Title'} added to My List`, 'success');
      }
      return { success: true };
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not update My List', 'error');
      return { success: false };
    }
  };

  const value = {
    user,
    token,
    loading,
    watchlist,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
    isInWatchlist,
    toggleWatchlist,
    showToast,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-[100] animate-toast-in rounded-md border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md ${
            toast.type === 'error'
              ? 'border-red-500/40 bg-red-950/90 text-red-100'
              : toast.type === 'success'
              ? 'border-emerald-500/40 bg-zinc-900/95 text-white'
              : 'border-white/15 bg-zinc-900/95 text-zinc-100'
          }`}
        >
          {toast.message}
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
};
