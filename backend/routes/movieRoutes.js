import express from 'express';
import {
  getMovies,
  getFeaturedMovies,
  getTrendingMovies,
  getGenres,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from '../controllers/movieController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Static routes must be registered before dynamic /:id
router.get('/', getMovies);
router.get('/featured', getFeaturedMovies);
router.get('/trending', getTrendingMovies);
router.get('/genres', getGenres);
router.get('/:id', getMovieById);

// Protected write endpoints
router.post('/', protect, createMovie);
router.put('/:id', protect, updateMovie);
router.delete('/:id', protect, deleteMovie);

export default router;
