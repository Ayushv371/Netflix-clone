import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { moviesAPI } from '../api/client.js';
import MovieCard from '../components/MovieCard.jsx';

export default function SearchPage({ onPlay, onMoreInfo }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [genres, setGenres] = useState(['All']);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    moviesAPI
      .getGenres()
      .then(({ data }) => setGenres(['All', ...(data.genres || [])]))
      .catch(() => {});
  }, []);

  // Debounced API search
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      const params = { limit: 40 };
      if (query.trim()) params.search = query.trim();
      if (selectedGenre !== 'All') params.genre = selectedGenre;

      moviesAPI
        .getAll(params)
        .then(({ data }) => setResults(data.movies || []))
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [query, selectedGenre]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <main className="min-h-screen bg-netflix-black px-4 pb-16 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Search Input Bar */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={handleInputChange}
            placeholder="Search movies, series, actors, directors, or genres..."
            className="w-full rounded-lg border border-white/15 bg-zinc-900 py-3.5 pl-12 pr-10 text-sm text-white placeholder-zinc-400 focus:border-netflix-red focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                setSearchParams({}, { replace: true });
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Genre Chips */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedGenre === genre
                  ? 'border-white bg-white text-black'
                  : 'border-white/15 bg-zinc-900/70 text-zinc-300 hover:border-white/40 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Results Meta */}
        <div className="mt-8 flex items-center justify-between">
          <h1 className="text-lg font-bold text-white sm:text-xl">
            {query.trim()
              ? `Results for "${query.trim()}"`
              : selectedGenre !== 'All'
              ? `${selectedGenre} Titles`
              : 'Explore All Titles'}
          </h1>
          <span className="text-xs text-zinc-400">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-video animate-pulse rounded-md bg-zinc-900" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="mt-20 text-center">
            <p className="text-lg font-semibold text-zinc-200">
              No titles found for "{query.trim() || selectedGenre}"
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Try searching for a different title, cast member, or genre.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {results.map((movie) => (
              <MovieCard
                key={movie._id}
                movie={movie}
                compact
                onPlay={onPlay}
                onMoreInfo={onMoreInfo}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
