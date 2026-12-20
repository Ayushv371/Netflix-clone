import Movie from '../models/Movie.js';

// @desc    Get movies with optional search, genre, type, sort, pagination
// @route   GET /api/movies
// @access  Public
export const getMovies = async (req, res, next) => {
  try {
    const {
      search,
      genre,
      type,
      trending,
      featured,
      isOriginal,
      sort = 'popular',
      page = 1,
      limit = 50,
    } = req.query;

    const query = {};

    if (type && ['movie', 'series'].includes(type)) {
      query.type = type;
    }

    if (genre && genre.toLowerCase() !== 'all') {
      query.genres = { $regex: new RegExp(`^${genre.trim()}$`, 'i') };
    }

    if (trending === 'true') query.trending = true;
    if (featured === 'true') query.featured = true;
    if (isOriginal === 'true') query.isOriginal = true;

    if (search && search.trim().length > 0) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      query.$or = [
        { title: regex },
        { description: regex },
        { genres: regex },
        { cast: regex },
        { director: regex },
      ];
    }

    const sortMap = {
      popular: { trending: -1, rating: -1, releaseYear: -1 },
      rating: { rating: -1, releaseYear: -1 },
      newest: { releaseYear: -1, rating: -1 },
      title: { title: 1 },
    };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 50));
    const skip = (pageNum - 1) * limitNum;

    const [movies, total] = await Promise.all([
      Movie.find(query)
        .sort(sortMap[sort] || sortMap.popular)
        .skip(skip)
        .limit(limitNum),
      Movie.countDocuments(query),
    ]);

    res.json({
      success: true,
      count: movies.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      movies,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured movies (for Hero Banner)
// @route   GET /api/movies/featured
// @access  Public
export const getFeaturedMovies = async (_req, res, next) => {
  try {
    const movies = await Movie.find({ featured: true }).sort({ rating: -1 });
    res.json({
      success: true,
      count: movies.length,
      movies,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get trending movies
// @route   GET /api/movies/trending
// @access  Public
export const getTrendingMovies = async (_req, res, next) => {
  try {
    const movies = await Movie.find({ trending: true }).sort({ matchScore: -1, rating: -1 });
    res.json({
      success: true,
      count: movies.length,
      movies,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all distinct genres
// @route   GET /api/movies/genres
// @access  Public
export const getGenres = async (_req, res, next) => {
  try {
    const genres = await Movie.distinct('genres');
    genres.sort();
    res.json({
      success: true,
      genres,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single movie by ID (plus similar titles)
// @route   GET /api/movies/:id
// @access  Public
export const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    const similar = await Movie.find({
      _id: { $ne: movie._id },
      genres: { $in: movie.genres },
    })
      .sort({ rating: -1 })
      .limit(6);

    res.json({
      success: true,
      movie,
      similar,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new movie
// @route   POST /api/movies
// @access  Private
export const createMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Movie created successfully',
      movie,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private
export const updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    res.json({
      success: true,
      message: 'Movie updated successfully',
      movie,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private
export const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    res.json({
      success: true,
      message: 'Movie deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
