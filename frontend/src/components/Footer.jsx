import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-netflix-black px-4 py-12 text-sm text-zinc-400 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-xl font-black tracking-tighter text-netflix-red">NETFLIX</p>
        <p className="mt-2 max-w-md text-xs text-zinc-500">
          Full-stack streaming platform built with React.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
          <div className="space-y-2.5">
            <Link to="/" className="block hover:text-white transition-colors">Home</Link>
            <Link to="/browse?type=movie" className="block hover:text-white transition-colors">Movies</Link>
            <Link to="/browse?type=series" className="block hover:text-white transition-colors">TV Shows</Link>
          </div>
          <div className="space-y-2.5">
            <Link to="/search" className="block hover:text-white transition-colors">Search</Link>
            <Link to="/watchlist" className="block hover:text-white transition-colors">My List</Link>
            <Link to="/browse?sort=rating" className="block hover:text-white transition-colors">Top Rated</Link>
          </div>
          <div className="space-y-2.5">
            <span className="block text-zinc-500">RESTful API</span>
            <span className="block text-zinc-500">JWT Authentication</span>
            <span className="block text-zinc-500">MongoDB & Mongoose</span>
          </div>
          <div className="space-y-2.5">
            <Link to="/login" className="block hover:text-white transition-colors">Sign In</Link>
            <Link to="/register" className="block hover:text-white transition-colors">Create Account</Link>
          </div>
        </div>

        <p className="mt-10 text-xs text-zinc-600">
          © {new Date().getFullYear()} Netflix Clone — Portfolio / Educational Project.
        </p>
      </div>
    </footer>
  );
}
