import { Play, Info, Plus, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HeroBanner({ movie, onPlay, onMoreInfo }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const navigate = useNavigate();

  if (!movie) return null;

  const saved = isInWatchlist(movie._id);

  const handleWatchlist = async () => {
    const res = await toggleWatchlist(movie);
    if (res?.requiresAuth) {
      navigate('/login');
    }
  };

  return (
    <section className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full overflow-hidden">
      {/* Backdrop Image */}
      <img
        src={movie.backdropUrl}
        alt={movie.title}
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
      />

      {/* Cinematic Gradients */}
      <div className="absolute inset-0 bg-hero-side" />
      <div className="absolute inset-0 bg-hero-vignette" />

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-4 pb-24 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          {movie.isOriginal && (
            <div className="mb-3 flex items-center gap-2">
              <span className="text-lg font-black tracking-tighter text-netflix-red">N</span>
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-200">
                {movie.type === 'series' ? 'Series' : 'Film'}
              </span>
            </div>
          )}

          <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {movie.title}
          </h1>

          {/* Meta Row */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-medium text-zinc-200">
            <span className="font-semibold text-emerald-400">{movie.matchScore}% Match</span>
            <span>{movie.releaseYear}</span>
            <span className="rounded border border-white/30 px-1.5 py-0.5 text-xs">
              {movie.ageRating}
            </span>
            <span>{movie.duration}</span>
            <span className="hidden sm:inline text-zinc-400">
              {movie.genres?.slice(0, 3).join(' • ')}
            </span>
          </div>

          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-200/95 sm:text-base lg:text-lg max-w-xl drop-shadow">
            {movie.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPlay(movie)}
              className="flex items-center gap-2.5 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-white/85 sm:px-7 sm:py-3 sm:text-base"
            >
              <Play className="h-5 w-5 fill-black" />
              Play
            </button>

            <button
              type="button"
              onClick={() => onMoreInfo(movie)}
              className="flex items-center gap-2.5 rounded-md bg-zinc-600/70 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-zinc-600/50 sm:px-7 sm:py-3 sm:text-base"
            >
              <Info className="h-5 w-5" />
              More Info
            </button>

            <button
              type="button"
              onClick={handleWatchlist}
              title={saved ? 'Remove from My List' : 'Add to My List'}
              className="flex items-center gap-2 rounded-md border border-white/40 bg-black/40 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15 sm:py-3"
            >
              {saved ? <Check className="h-5 w-5 text-emerald-400" /> : <Plus className="h-5 w-5" />}
              <span className="hidden sm:inline">{saved ? 'In My List' : 'My List'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
