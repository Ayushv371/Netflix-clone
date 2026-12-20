import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { moviesAPI } from '../api/client.js';
import MovieCard from '../components/MovieCard.jsx';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest Releases' },
  { value: 'title', label: 'Title (A–Z)' },
];

export default function BrowsePage({ onPlay, onMoreInfo }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get('type') || 'all';
  const genreParam = searchParams.get('genre') || 'All';
  const sortParam = searchParams.get('sort') || 'popular';

  const [genres, setGenres] = useState(['All']);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    moviesAPI
      .getGenres()
      .then(({ data }) => setGenres(['All', ...(data.genres || [])]))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { sort: sortParam, limit: 50 };
    if (typeParam !== 'all') params.type = typeParam;
    if (genreParam !== 'All') params.genre = genreParam;

    moviesAPI
      .getAll(params)
      .then(({ data }) => setMovies(data.movies || []))
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [typeParam, genreParam, sortParam]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all' || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const pageTitle =
    typeParam === 'series'
      ? 'TV Shows'
      : typeParam === 'movie'
      ? 'Movies'
      : sortParam === 'newest'
      ? 'New & Popular'
      : 'Browse Catalog';

  return (
    <main className="min-h-screen bg-netflix-black px-4 pb-16 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Header & Sort */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              {pageTitle}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {movies.length} {movies.length === 1 ? 'title' : 'titles'} available
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Type switcher */}
            <div className="flex rounded-md border border-white/10 bg-zinc-900 p-1">
              {[
                { key: 'all', label: 'All' },
                { key: 'movie', label: 'Movies' },
                { key: 'series', label: 'Series' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => updateParam('type', tab.key)}
                  className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                    typeParam === tab.key
                      ? 'bg-white text-black'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort selector */}
            <select
              value={sortParam}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="rounded-md border border-white/15 bg-zinc-900 px-3 py-2 text-xs font-semibold text-white focus:border-netflix-red focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Genre Filter Pills */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => updateParam('genre', genre)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                genreParam === genre
                  ? 'border-netflix-red bg-netflix-red text-white'
                  : 'border-white/15 bg-zinc-900/70 text-zinc-300 hover:border-white/40 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-video animate-pulse rounded-md bg-zinc-900" />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="mt-20 text-center">
            <p className="text-lg font-semibold text-zinc-300">No titles match these filters.</p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="mt-4 rounded-md bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-zinc-200"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {movies.map((movie) => (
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
