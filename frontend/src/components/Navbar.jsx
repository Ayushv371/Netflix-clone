import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, LogOut, Bookmark, ChevronDown, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors duration-200 ${
      isActive ? 'font-semibold text-white' : 'font-normal text-zinc-300 hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-netflix-black/95 backdrop-blur-md shadow-lg border-b border-white/5'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left: Brand & Nav Links */}
        <div className="flex items-center gap-6 lg:gap-9">
          <Link
            to="/"
            className="text-2xl font-black tracking-tighter text-netflix-red hover:opacity-90 transition-opacity"
          >
            NETFLIX
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/browse?type=series" className={navLinkClass}>
              TV Shows
            </NavLink>
            <NavLink to="/browse?type=movie" className={navLinkClass}>
              Movies
            </NavLink>
            <NavLink to="/browse?sort=newest" className={navLinkClass}>
              New & Popular
            </NavLink>
            <NavLink to="/watchlist" className={navLinkClass}>
              My List
            </NavLink>
          </nav>
        </div>

        {/* Right: Search & Auth */}
        <div className="flex items-center gap-4">
          {/* Expandable Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            {searchOpen ? (
              <div className="flex items-center rounded-sm border border-white/50 bg-black/80 px-2.5 py-1.5 backdrop-blur-md">
                <Search className="h-4 w-4 text-zinc-300 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (e.target.value.trim()) {
                      navigate(`/search?q=${encodeURIComponent(e.target.value.trim())}`);
                    }
                  }}
                  placeholder="Titles, genres, cast..."
                  className="ml-2 w-36 sm:w-52 bg-transparent text-sm text-white placeholder-zinc-400 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setQuery('');
                    setSearchOpen(false);
                  }}
                  className="ml-1 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
                className="p-1.5 text-zinc-200 hover:text-white transition-colors"
              >
                <Search className="h-5 w-5" />
              </button>
            )}
          </form>

          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-sm p-0.5 focus:outline-none"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-8 w-8 rounded-sm object-cover ring-1 ring-white/20"
                />
                <ChevronDown
                  className={`h-4 w-4 text-zinc-300 transition-transform duration-200 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-12 z-50 w-52 rounded-md border border-white/10 bg-zinc-950/95 py-2 shadow-2xl backdrop-blur-md">
                    <div className="border-b border-white/10 px-4 py-2.5">
                      <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                      <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/watchlist"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-zinc-200 hover:bg-white/10 hover:text-white"
                    >
                      <Bookmark className="h-4 w-4" />
                      My List
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-zinc-200 hover:bg-white/10 hover:text-red-400"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out of Netflix
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                to="/login"
                className="rounded-sm bg-netflix-red px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-netflix-redHover"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
