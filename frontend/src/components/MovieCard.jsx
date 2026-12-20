import { Play, Plus, Check, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function MovieCard({ movie, onPlay, onMoreInfo, compact = false }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const navigate = useNavigate();
  const saved = isInWatchlist(movie._id);

  const handleWatchlist = async (e) => {
    e.stopPropagation();
    const res = await toggleWatchlist(movie);
    if (res?.requiresAuth) {
      navigate('/login');
    }
  };

  return (
    <div
      onClick={() => onMoreInfo(movie)}
      className={`group relative cursor-pointer overflow-hidden rounded-md bg-netflix-card transition-all duration-300 ease-out hover:z-20 hover:scale-[1.06] hover:shadow-2xl hover:shadow-black/80 ${
        compact ? 'w-full' : 'w-[220px] sm:w-[260px] lg:w-[285px] shrink-0'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
        <img
          src={movie.thumbnailUrl}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Netflix Original badge */}
        {movie.isOriginal && (
          <span className="absolute left-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-sm bg-black/70 text-xs font-black text-netflix-red backdrop-blur-sm">
            N
          </span>
        )}

        {/* Rating badge */}
        <span className="absolute right-2.5 top-2.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-amber-400 backdrop-blur-sm">
          ★ {movie.rating?.toFixed(1)}
        </span>

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-card via-black/10 to-transparent opacity-90" />

        {/* Title overlay on resting state */}
        <div className="absolute bottom-2 left-3 right-3 transition-opacity duration-200 group-hover:opacity-0">
          <h3 className="truncate text-sm font-bold text-white drop-shadow">{movie.title}</h3>
        </div>
      </div>

      {/* Hover action bar */}
      <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-netflix-card via-netflix-card/95 to-transparent p-3 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={`Play ${movie.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onPlay(movie);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-110"
            >
              <Play className="h-3.5 w-3.5 fill-black ml-0.5" />
            </button>

            <button
              type="button"
              aria-label={saved ? 'Remove from My List' : 'Add to My List'}
              onClick={handleWatchlist}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-400 bg-zinc-900/80 text-white transition-colors hover:border-white"
            >
              {saved ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <button
            type="button"
            aria-label={`More info about ${movie.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onMoreInfo(movie);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-400 bg-zinc-900/80 text-white transition-colors hover:border-white"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-2 truncate text-sm font-bold text-white">{movie.title}</h3>
        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-zinc-300">
          <span className="font-semibold text-emerald-400">{movie.matchScore}% Match</span>
          <span>{movie.ageRating}</span>
          <span>{movie.duration}</span>
        </div>
      </div>
    </div>
  );
}
