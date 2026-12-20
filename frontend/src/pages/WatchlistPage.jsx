import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import MovieCard from '../components/MovieCard.jsx';

export default function WatchlistPage({ onPlay, onMoreInfo }) {
  const { watchlist } = useAuth();

  return (
    <main className="min-h-screen bg-netflix-black px-4 pb-16 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              My List
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {watchlist.length} saved {watchlist.length === 1 ? 'title' : 'titles'}
            </p>
          </div>
        </div>

        {watchlist.length === 0 ? (
          <div className="mt-24 flex flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900 text-zinc-500">
              <Bookmark className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">Your watchlist is empty</h2>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Tap the <span className="font-semibold text-white">+</span> button on any movie or TV
              show to save it here for later.
            </p>
            <Link
              to="/browse"
              className="mt-6 rounded-md bg-netflix-red px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-netflix-redHover"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {watchlist.map((movie) => (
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
