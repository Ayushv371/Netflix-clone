# Netflix Clone — Full-Stack Streaming Platform

A full-stack Netflix clone built with **React.js**, **Vite**, **Tailwind CSS**, **Node.js**, **Express.js**, and **MongoDB**.

Includes JWT authentication, movie & TV series browsing, genre filtering and sorting, debounced live search, a persistent personal watchlist (`My List`), a custom fullscreen HTML5 video player, and a RESTful API backend.

## Project Structure

```text
Netflix/
├── package.json              # Root convenience scripts
├── backend/                  # Node.js + Express + MongoDB REST API
│   ├── server.js
│   ├── config/db.js
│   ├── models/
│   │   ├── User.js           # User schema with bcrypt hashing & watchlist refs
│   │   └── Movie.js          # Movie / series schema with text search index
│   ├── middleware/
│   │   ├── authMiddleware.js # JWT verification & token generation
│   │   └── errorMiddleware.js# Centralized 404 & Mongoose error handler
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   └── watchlistController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── watchlistRoutes.js
│   └── seed/
│       ├── moviesData.js     # 18 curated movies & series with sample MP4 streams
│       └── seed.js           # CLI seed script (catalog + demo user)
└── frontend/                 # React 18 + Vite + Tailwind CSS client
    ├── vite.config.js        # Dev proxy /api -> http://localhost:5000
    ├── tailwind.config.js
    └── src/
        ├── api/client.js     # Axios client with JWT Bearer interceptor
        ├── context/AuthContext.jsx
        ├── components/       # Navbar, HeroBanner, MovieRow, MovieCard, MovieModal, VideoPlayer, Footer, ProtectedRoute
        └── pages/            # HomePage, BrowsePage, SearchPage, WatchlistPage, LoginPage, RegisterPage
```


## RESTful API Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/register` | Public | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Private | Get logged-in user profile |
| `PUT` | `/api/auth/profile` | Private | Update user name or avatar |

### Movies & Series (`/api/movies`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/movies` | Public | List titles with `?search=`, `?genre=`, `?type=`, `?sort=`, `?page=`, `?limit=` |
| `GET` | `/api/movies/featured` | Public | Get featured hero banner titles |
| `GET` | `/api/movies/trending` | Public | Get trending titles |
| `GET` | `/api/movies/genres` | Public | Get all distinct genres |
| `GET` | `/api/movies/:id` | Public | Get movie details and similar titles |
| `POST` | `/api/movies` | Private | Create a new movie/series |
| `PUT` | `/api/movies/:id` | Private | Update an existing movie/series |
| `DELETE` | `/api/movies/:id` | Private | Delete a movie/series |

### Watchlist (`/api/watchlist`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/watchlist` | Private | Get authenticated user's saved titles |
| `POST` | `/api/watchlist/:movieId` | Private | Add a title to My List |
| `DELETE` | `/api/watchlist/:movieId` | Private | Remove a title from My List |

### Health Check

- `GET /api/health` → `{ "success": true, "status": "OK" }`

## Video Player Keyboard Shortcuts

- `Space` — Play / Pause
- `M` — Mute / Unmute
- `F` — Toggle Fullscreen
- `Esc` — Exit player
