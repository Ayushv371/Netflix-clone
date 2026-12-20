import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard.jsx';

export default function MovieRow({ title, movies = [], onPlay, onMoreInfo }) {
  const rowRef = useRef(null);

  if (!movies.length) return null;

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const distance = rowRef.current.clientWidth * 0.8;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="group/row relative mb-10">
      <h2 className="mb-3 px-4 text-lg font-bold tracking-tight text-white sm:px-8 sm:text-xl lg:px-12">
        {title}
      </h2>

      <div className="relative">
        {/* Left Scroll Arrow */}
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-30 hidden w-12 items-center justify-center bg-gradient-to-r from-netflix-black/90 to-transparent text-white opacity-0 transition-opacity duration-200 hover:opacity-100 group-hover/row:flex group-hover/row:opacity-75"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        {/* Scrollable Cards */}
        <div
          ref={rowRef}
          className="no-scrollbar flex gap-3 overflow-x-auto px-4 py-4 sm:gap-4 sm:px-8 lg:px-12"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie._id}
              movie={movie}
              onPlay={onPlay}
              onMoreInfo={onMoreInfo}
            />
          ))}
        </div>

        {/* Right Scroll Arrow */}
        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-30 hidden w-12 items-center justify-center bg-gradient-to-l from-netflix-black/90 to-transparent text-white opacity-0 transition-opacity duration-200 hover:opacity-100 group-hover/row:flex group-hover/row:opacity-75"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
}
