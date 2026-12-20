import { useEffect, useState } from 'react';
import { X, Play, Plus, Check, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { moviesAPI } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function MovieModal({ movie, onClose, onPlay, onSelectMovie }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const navigate = useNavigate();
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    if (!movie?._id) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    moviesAPI
      .getById(movie._id)
      .then(({ data }) => setSimilar(data.similar || []))
      .catch(() => setSimilar([]));

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [movie?._id, onClose]);

  if (!movie) return null;

  const saved = isInWatchlist(movie._id);

  const handleWatchlist = async () => {
    const res = await toggleWatchlist(movie);
    if (res?.requiresAuth) {
      onClose();
      navigate('/login');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/80 p-4 pt-12 backdrop-blur-sm sm:p-8 sm:pt-16"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-xl bg-netflix-card shadow-2xl ring-1 ring-white/10"
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-netflix-black/80 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Backdrop Header */}
        <div className="relative aspect-video max-h-[440px] w-full overflow-hidden">
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-netflix-card via-netflix-card/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 sm:left-10 sm:right-10">
            {movie.isOriginal && (
              <div className="mb-1.5 flex items-center gap-1.5">
                <span className="text-base font-black text-netflix-red">N</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-200">
                  Original {movie.type === 'series' ? 'Series' : 'Film'}
                </span>
              </div>
            )}
            <h2 className="text-3xl font-black text-white drop-shadow sm:text-4xl">
              {movie.title}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPlay(movie);
                }}
                className="flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-black transition-colors hover:bg-white/85"
              >
                <Play className="h-4 w-4 fill-black" />
                Play
              </button>

              <button
                type="button"
                onClick={handleWatchlist}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-zinc-400 bg-black/50 text-white transition-colors hover:border-white"
                title={saved ? 'Remove from My List' : 'Add to My List'}
              >
                {saved ? (
                  <Check className="h-5 w-5 text-emerald-400" />
                ) : (
                  <Plus className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Details Body */}
        <div className="px-6 py-6 sm:px-10 sm:py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
                <span className="font-semibold text-emerald-400">{movie.matchScore}% Match</span>
                <span>{movie.releaseYear}</span>
                <span className="rounded border border-white/30 px-1.5 py-0.5 text-xs">
                  {movie.ageRating}
                </span>
                <span>{movie.duration}</span>
                <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  {movie.rating?.toFixed(1)}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {movie.description}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              {movie.cast?.length > 0 && (
                <p>
                  <span className="text-zinc-500">Cast: </span>
                  <span className="text-zinc-200">{movie.cast.join(', ')}</span>
                </p>
              )}
              <p>
                <span className="text-zinc-500">Genres: </span>
                <span className="text-zinc-200">{movie.genres?.join(', ')}</span>
              </p>
              <p>
                <span className="text-zinc-500">Director: </span>
                <span className="text-zinc-200">{movie.director}</span>
              </p>
              <p>
                <span className="text-zinc-500">Language: </span>
                <span className="text-zinc-200">{movie.language || 'English'}</span>
              </p>
            </div>
          </div>

          {/* More Like This */}
          {similar.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="mb-4 text-lg font-bold text-white">More Like This</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {similar.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => onSelectMovie(item)}
                    className="group overflow-hidden rounded-lg bg-netflix-surface text-left transition-colors hover:bg-zinc-800"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 top-2 rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-medium text-zinc-200">
                        {item.duration}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold text-white">{item.title}</h4>
                        <span className="text-xs font-semibold text-emerald-400 shrink-0">
                          {item.matchScore}%
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
