import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Movie from '../models/Movie.js';
import User from '../models/User.js';
import { moviesData } from './moviesData.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing existing movies...');
    await Movie.deleteMany({});

    console.log(`Inserting ${moviesData.length} movies and series...`);
    const insertedMovies = await Movie.insertMany(moviesData);

    // Ensure demo account exists for quick testing
    const demoEmail = 'demo@netflixclone.dev';
    let demoUser = await User.findOne({ email: demoEmail });

    if (!demoUser) {
      demoUser = await User.create({
        name: 'Demo Viewer',
        email: demoEmail,
        password: 'password123',
        watchlist: insertedMovies.slice(0, 3).map((m) => m._id),
      });
      console.log(`Created demo user: ${demoEmail} / password123`);
    } else {
      demoUser.watchlist = insertedMovies.slice(0, 3).map((m) => m._id);
      await demoUser.save();
      console.log(`Updated demo user watchlist: ${demoEmail}`);
    }

    console.log(`Seed complete! Inserted ${insertedMovies.length} titles.`);
  } catch (error) {
    console.error('Seed error:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
