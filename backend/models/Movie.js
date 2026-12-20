import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    type: {
      type: String,
      enum: ['movie', 'series'],
      default: 'movie',
    },
    genres: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one genre is required',
      },
    },
    releaseYear: {
      type: Number,
      required: [true, 'Release year is required'],
      min: 1900,
      max: 2100,
    },
    duration: {
      type: String,
      required: true, // e.g., "2h 14m" or "3 Seasons"
    },
    ageRating: {
      type: String,
      enum: ['G', 'PG', 'PG-13', 'R', 'TV-G', 'TV-PG', 'TV-14', 'TV-MA'],
      default: 'TV-14',
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 8.0,
    },
    matchScore: {
      type: Number,
      min: 50,
      max: 100,
      default: 94,
    },
    thumbnailUrl: {
      type: String,
      required: [true, 'Thumbnail URL is required'],
    },
    backdropUrl: {
      type: String,
      required: [true, 'Backdrop URL is required'],
    },
    videoUrl: {
      type: String,
      required: [true, 'Video URL is required'],
    },
    trailerUrl: {
      type: String,
      default: '',
    },
    director: {
      type: String,
      default: 'Unknown',
    },
    cast: {
      type: [String],
      default: [],
    },
    language: {
      type: String,
      default: 'English',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    trending: {
      type: Boolean,
      default: false,
    },
    isOriginal: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for fast search across title, description, cast, and director
movieSchema.index({
  title: 'text',
  description: 'text',
  cast: 'text',
  director: 'text',
  genres: 'text',
});

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;
