import Movie from '../models/Movie.js';
import User from '../models/User.js';

// @desc    Get current user's watchlist
// @route   GET /api/watchlist
// @access  Private
export const getWatchlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('watchlist');
    res.json({
      success: true,
      count: user.watchlist.length,
      watchlist: user.watchlist,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add movie to current user's watchlist
// @route   POST /api/watchlist/:movieId
// @access  Private
export const addToWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.params;

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { watchlist: movieId } },
      { new: true }
    ).populate('watchlist');

    res.status(200).json({
      success: true,
      message: `${movie.title} added to My List`,
      watchlist: user.watchlist,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove movie from current user's watchlist
// @route   DELETE /api/watchlist/:movieId
// @access  Private
export const removeFromWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.params;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { watchlist: movieId } },
      { new: true }
    ).populate('watchlist');

    res.status(200).json({
      success: true,
      message: 'Removed from My List',
      watchlist: user.watchlist,
    });
  } catch (error) {
    next(error);
  }
};
