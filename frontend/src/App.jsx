import { useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import MovieModal from './components/MovieModal.jsx';
import VideoPlayer from './components/VideoPlayer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import BrowsePage from './pages/BrowsePage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import WatchlistPage from './pages/WatchlistPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

export default function App() {
  const location = useLocation();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-netflix-black text-white flex flex-col">
      {!isAuthPage && <Navbar />}

      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage onPlay={setPlayingMovie} onMoreInfo={setSelectedMovie} />
            }
          />
          <Route
            path="/browse"
            element={
              <BrowsePage onPlay={setPlayingMovie} onMoreInfo={setSelectedMovie} />
            }
          />
          <Route
            path="/search"
            element={
              <SearchPage onPlay={setPlayingMovie} onMoreInfo={setSelectedMovie} />
            }
          />
          <Route
            path="/watchlist"
            element={
              <ProtectedRoute>
                <WatchlistPage onPlay={setPlayingMovie} onMoreInfo={setSelectedMovie} />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {!isAuthPage && <Footer />}

      {/* Global Movie Details Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onPlay={(movie) => setPlayingMovie(movie)}
          onSelectMovie={(movie) => setSelectedMovie(movie)}
        />
      )}

      {/* Global Fullscreen Video Player */}
      {playingMovie && (
        <VideoPlayer
          movie={playingMovie}
          onClose={() => setPlayingMovie(null)}
        />
      )}
    </div>
  );
}
