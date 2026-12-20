import { useEffect, useState } from 'react';
import { moviesAPI } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import HeroBanner from '../components/HeroBanner.jsx';
import MovieRow from '../components/MovieRow.jsx';

export default function HomePage({ onPlay, onMoreInfo }) {
  const { watchlist, isAuthenticated } = useAuth();
  const [featured, setFeatured] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadCatalog = async () => {
      try {
        const [{ data: allData }, { data: featuredData }] = await Promise.all([
          moviesAPI.getAll({ limit: 50 }),
          moviesAPI.getFeatured(),
        ]);

        if (!active) return;
        const catalog = allData.movies || [];
        setMovies(catalog);

        const pool = featuredData.movies?.length ? featuredData.movies : catalog;
        setFeatured(pool[0] || null);
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message ||
            'Could not reach the backend API. Make sure Express and MongoDB are running.'
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black pt-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="h-[55vh] w-full animate-pulse rounded-xl bg-zinc-900" />
          <div className="mt-10 space-y-8">
            {[1, 2].map((row) => (
              <div key={row}>
                <div className="mb-3 h-6 w-44 animate-pulse rounded bg-zinc-800" />
                <div className="flex gap-4 overflow-hidden">
                  {[1, 2, 3, 4, 5].map((card) => (
                    <div
                      key={card}
                      className="aspect-video w-[260px] shrink-0 animate-pulse rounded-md bg-zinc-900"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-netflix-black px-4 pt-20">
        <div className="max-w-md rounded-xl border border-red-500/30 bg-zinc-950 p-8 text-center">
          <h2 className="text-xl font-bold text-white">API Connection Unavailable</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{error}</p>
          <p className="mt-4 rounded bg-zinc-900 p-3 font-mono text-xs text-zinc-300">
            npm run seed &amp;&amp; npm run dev:backend
          </p>
        </div>
      </div>
    );
  }

  const trending = movies.filter((m) => m.trending);
  const originals = movies.filter((m) => m.isOriginal);
  const series = movies.filter((m) => m.type === 'series');
  const action = movies.filter((m) => m.genres?.includes('Action'));
  const sciFi = movies.filter((m) => m.genres?.includes('Sci-Fi'));
  const drama = movies.filter((m) => m.genres?.includes('Drama'));
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);

  return (
    <main className="min-h-screen bg-netflix-black pb-12">
      <HeroBanner movie={featured} onPlay={onPlay} onMoreInfo={onMoreInfo} />

      <div className="relative z-20 -mt-16 sm:-mt-20">
        {isAuthenticated && watchlist.length > 0 && (
          <MovieRow
            title="My List"
            movies={watchlist}
            onPlay={onPlay}
            onMoreInfo={onMoreInfo}
          />
        )}

        <MovieRow
          title="Trending Now"
          movies={trending}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Netflix Originals"
          movies={originals}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Top Rated"
          movies={topRated}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Binge-Worthy Series"
          movies={series}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Action & Thrillers"
          movies={action}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Sci-Fi Worlds"
          movies={sciFi}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />

        <MovieRow
          title="Acclaimed Dramas"
          movies={drama}
          onPlay={onPlay}
          onMoreInfo={onMoreInfo}
        />
      </div>
    </main>
  );
}
