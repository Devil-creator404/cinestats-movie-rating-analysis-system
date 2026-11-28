// ============================================================
//  CineStats – Core Application Logic
//  Handles localStorage, CRUD, search, sort, business rules
// ============================================================

const DB_KEY = "cinestats_movies_v1";

// ── Storage helpers ──────────────────────────────────────────
function loadMovies() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { console.error("Load error", e); }
  // Seed from generated dataset on first run
  saveMovies(INITIAL_MOVIES);
  return INITIAL_MOVIES;
}

function saveMovies(movies) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(movies));
  } catch (e) { console.error("Save error", e); }
}

function resetToDefault() {
  saveMovies(INITIAL_MOVIES);
  return INITIAL_MOVIES;
}

// ── Business Rules ───────────────────────────────────────────
// Rule 1: Movies rated below 5.0 cannot enter the Top 10 list.
function isTop10Eligible(movie) {
  return movie.rating >= 5.0;
}

// Rule 2: Movies with fewer than 100 votes are marked "Low Confidence".
function getConfidenceLabel(votes) {
  return votes < 100 ? "Low Confidence" : "Standard";
}

// Rule 3: A movie cannot belong to more than 3 genres.
function validateGenres(genres) {
  if (!Array.isArray(genres)) return false;
  const unique = [...new Set(genres.filter(Boolean))];
  return unique.length >= 1 && unique.length <= 3;
}

// ── CRUD Operations ──────────────────────────────────────────
function addMovie(movieData) {
  const movies = loadMovies();
  if (!validateGenres(movieData.genres)) {
    return { success: false, error: "A movie must have 1–3 unique genres (Business Rule #3)." };
  }
  const newId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1;
  const newMovie = {
    id: newId,
    title: movieData.title.trim(),
    genres: [...new Set(movieData.genres.filter(Boolean))].slice(0, 3),
    year: parseInt(movieData.year),
    rating: parseFloat(movieData.rating),
    votes: parseInt(movieData.votes) || 0,
    boxOffice: parseFloat(movieData.boxOffice) || 0,
    budget: parseFloat(movieData.budget) || 0,
    runtime: parseInt(movieData.runtime) || 0,
    director: movieData.director || "Unknown",
    studio: movieData.studio || "Independent",
    language: movieData.language || "English",
    awards: parseInt(movieData.awards) || 0,
    oscars: parseInt(movieData.oscars) || 0,
    sequel: movieData.sequel === true || movieData.sequel === "true",
    franchise: movieData.franchise === true || movieData.franchise === "true",
    confidence: getConfidenceLabel(parseInt(movieData.votes) || 0)
  };
  movies.push(newMovie);
  saveMovies(movies);
  return { success: true, movie: newMovie };
}

function deleteMovie(id) {
  let movies = loadMovies();
  const idx = movies.findIndex(m => m.id === parseInt(id));
  if (idx === -1) return { success: false, error: "Movie not found." };
  movies.splice(idx, 1);
  saveMovies(movies);
  return { success: true };
}

function editMovie(id, updates) {
  let movies = loadMovies();
  const idx = movies.findIndex(m => m.id === parseInt(id));
  if (idx === -1) return { success: false, error: "Movie not found." };
  if (updates.genres && !validateGenres(updates.genres)) {
    return { success: false, error: "A movie must have 1–3 unique genres (Business Rule #3)." };
  }
  movies[idx] = {
    ...movies[idx],
    ...updates,
    id: movies[idx].id,
    confidence: getConfidenceLabel(parseInt(updates.votes ?? movies[idx].votes))
  };
  if (updates.genres) movies[idx].genres = [...new Set(updates.genres.filter(Boolean))].slice(0, 3);
  saveMovies(movies);
  return { success: true, movie: movies[idx] };
}

// ── Search & Filter ──────────────────────────────────────────
function searchMovies(query, filters = {}) {
  let movies = loadMovies();
  const q = (query || "").toLowerCase().trim();

  if (q) {
    movies = movies.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.studio.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q))
    );
  }

  if (filters.genre) {
    movies = movies.filter(m => m.genres.includes(filters.genre));
  }
  if (filters.yearFrom) {
    movies = movies.filter(m => m.year >= parseInt(filters.yearFrom));
  }
  if (filters.yearTo) {
    movies = movies.filter(m => m.year <= parseInt(filters.yearTo));
  }
  if (filters.ratingMin) {
    movies = movies.filter(m => m.rating >= parseFloat(filters.ratingMin));
  }
  if (filters.ratingMax) {
    movies = movies.filter(m => m.rating <= parseFloat(filters.ratingMax));
  }
  if (filters.studio) {
    movies = movies.filter(m => m.studio === filters.studio);
  }
  if (filters.language) {
    movies = movies.filter(m => m.language === filters.language);
  }
  if (filters.confidence) {
    movies = movies.filter(m => m.confidence === filters.confidence);
  }

  return movies;
}

// ── Sort ─────────────────────────────────────────────────────
function sortMovies(movies, field, direction = "asc") {
  const dir = direction === "desc" ? -1 : 1;
  return [...movies].sort((a, b) => {
    let av = a[field], bv = b[field];
    if (typeof av === "string") av = av.toLowerCase();
    if (typeof bv === "string") bv = bv.toLowerCase();
    if (av < bv) return -dir;
    if (av > bv) return dir;
    return 0;
  });
}

// ── Statistics helpers ────────────────────────────────────────
function getStats() {
  const movies = loadMovies();
  const total = movies.length;
  const avgRating = (movies.reduce((s, m) => s + m.rating, 0) / total).toFixed(2);
  const avgBoxOffice = (movies.reduce((s, m) => s + m.boxOffice, 0) / total).toFixed(1);
  const totalAwards = movies.reduce((s, m) => s + m.awards, 0);
  const totalOscars = movies.reduce((s, m) => s + m.oscars, 0);

  const byGenre = {};
  movies.forEach(m => m.genres.forEach(g => {
    byGenre[g] = (byGenre[g] || 0) + 1;
  }));

  const byYear = {};
  movies.forEach(m => { byYear[m.year] = (byYear[m.year] || 0) + 1; });

  const byStudio = {};
  movies.forEach(m => { byStudio[m.studio] = (byStudio[m.studio] || 0) + 1; });

  const byRatingBracket = { "1–2": 0, "2–4": 0, "4–6": 0, "6–8": 0, "8–10": 0 };
  movies.forEach(m => {
    if (m.rating <= 2) byRatingBracket["1–2"]++;
    else if (m.rating <= 4) byRatingBracket["2–4"]++;
    else if (m.rating <= 6) byRatingBracket["4–6"]++;
    else if (m.rating <= 8) byRatingBracket["6–8"]++;
    else byRatingBracket["8–10"]++;
  });

  // Top 10: Business Rule #1 (rating >= 5.0), then by rating desc
  const top10 = movies
    .filter(isTop10Eligible)
    .sort((a, b) => b.rating - a.rating || b.votes - a.votes)
    .slice(0, 10);

  const directorStats = {};
  movies.forEach(m => {
    if (!directorStats[m.director]) directorStats[m.director] = { count: 0, totalRating: 0 };
    directorStats[m.director].count++;
    directorStats[m.director].totalRating += m.rating;
  });
  const topDirectors = Object.entries(directorStats)
    .map(([name, d]) => ({ name, count: d.count, avgRating: (d.totalRating / d.count).toFixed(2) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return { total, avgRating, avgBoxOffice, totalAwards, totalOscars, byGenre, byYear, byStudio, byRatingBracket, top10, topDirectors, movies };
}

// ── Pagination ────────────────────────────────────────────────
function paginate(arr, page, perPage = 20) {
  const total = arr.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return { data: arr.slice(start, start + perPage), page: safePage, totalPages, total };
}
