// ============================================================
//  CineStats – Movie Rating Analysis System
//  Auto-generated dataset  (345 records — last 3 digits of ID)
// ============================================================

const GENRES = ["Action","Comedy","Drama","Horror","Romance","Sci-Fi","Thriller","Animation","Documentary","Fantasy"];
const DIRECTORS = ["Christopher Nolan","Greta Gerwig","Steven Spielberg","Ava DuVernay","Martin Scorsese",
  "Denis Villeneuve","Kathryn Bigelow","Quentin Tarantino","Patty Jenkins","Jordan Peele",
  "Alfonso Cuarón","Chloe Zhao","David Fincher","Wes Anderson","James Cameron"];
const STUDIOS = ["Warner Bros","Universal","Paramount","Sony","Disney","Netflix","A24","Lionsgate","MGM","Apple TV+"];

const MOVIE_TITLES = [
  "Neon Requiem","Shattered Meridian","The Last Cartographer","Paper Wolves","Golden Epoch",
  "Silent Frequency","Borrowed Light","Iron Carnival","The Pale Garden","Storm Protocol",
  "Echoes of Babel","Midnight Theory","Crimson Longitude","The Hollow Prince","Dust & Starlight",
  "Circuit of Ghosts","Undercurrent","The Wax Museum Murders","Lavender State","Synthetic Dusk",
  "Fault Lines","The Atlas Paradox","Memory Archipelago","Burning Meridian","Cold Latitude",
  "The Silver Cartridge","Veil of Mercury","Shockwave Sonata","The Amber Lobby","Orbit 7",
  "Fog of Numbers","Quartz Rebellion","The Copper Heir","Phase Shift","Distant Canopy",
  "The Ironwood Letters","Broken Symmetry","Cascade Protocol","Ember Serenade","The Mirage Code",
  "Verdant Hour","Riven Sky","The Blackthorn Files","Solstice Engine","Phantom Cartography",
  "Gilded Entropy","The Obsidian Road","Tidal Frequency","Marble Dreams","Storm in the Keyhole",
  "The Lunar Archive","Fracture Point","Canvas of Fire","Parallel Oath","The Iron Almanac",
  "Hollow Ground","Signal Drift","The Copper Garden","Zenith Falls","Wayward Compass",
  "Prism Divide","The Sulphur Hours","Cobalt Requiem","The Gilded Margin","Thunder Covenant",
  "The Paper Engine","Crystal Fugue","Ashen Protocol","The Neon Archive","Hollow Meridian",
  "The Quartz Lobby","Ember Protocol","The Marble Code","Fracture Frequency","Distant Cartography",
  "The Silver Epoch","Storm Archipelago","The Copper Paradox","Circuit Serenade","Riven Latitude",
  "Lavender Protocol","The Atlas Engine","Memory Meridian","Burning Cartography","Cold Protocol",
  "The Amber Archive","Gilded Frequency","The Obsidian Epoch","Tidal Paradox","Marble Protocol",
  "Phase Archipelago","The Ironwood Code","Broken Frequency","Cascade Cartography","Ember Epoch",
  "The Mirage Engine","Verdant Protocol","Riven Code","The Blackthorn Epoch","Solstice Frequency",
  "Phantom Protocol","Gilded Code","The Obsidian Cartography","Tidal Epoch","Marble Frequency",
  "Storm Code","The Lunar Protocol","Fracture Cartography","Canvas Epoch","Parallel Frequency",
  "The Iron Protocol","Hollow Code","Signal Epoch","The Copper Frequency","Zenith Cartography",
  "Wayward Protocol","Prism Code","The Sulphur Epoch","Cobalt Frequency","The Gilded Protocol",
  "Thunder Code","The Paper Cartography","Crystal Epoch","Ashen Frequency","The Neon Protocol",
  "Hollow Code II","The Quartz Epoch","Ember Frequency","The Marble Protocol","Fracture Code",
  "Distant Epoch","The Silver Frequency","Storm Protocol II","The Copper Code","Circuit Epoch",
  "Riven Frequency","Lavender Code","The Atlas Protocol","Memory Epoch","Burning Frequency",
  "Cold Code","The Amber Protocol","Gilded Epoch II","The Obsidian Frequency","Tidal Code",
  "Marble Epoch","Phase Frequency","The Ironwood Protocol","Broken Code","Cascade Epoch",
  "Ember Frequency II","The Mirage Protocol","Verdant Code","Riven Epoch","The Blackthorn Frequency",
  "Solstice Code","Phantom Epoch","Gilded Frequency II","The Obsidian Protocol II","Tidal Epoch II",
  "Marble Code II","Storm Epoch","The Lunar Frequency","Fracture Protocol II","Canvas Code",
  "Parallel Epoch","The Iron Frequency","Hollow Protocol II","Signal Code","The Copper Epoch",
  "Zenith Frequency","Wayward Code","Prism Epoch","The Sulphur Frequency","Cobalt Code",
  "The Gilded Epoch II","Thunder Protocol","The Paper Frequency","Crystal Code","Ashen Epoch",
  "The Neon Frequency","Hollow Epoch","The Quartz Code","Ember Epoch II","The Marble Frequency",
  "Fracture Epoch","Distant Frequency","The Silver Code","Storm Frequency","The Copper Protocol",
  "Circuit Frequency","Riven Protocol","Lavender Epoch","The Atlas Frequency","Memory Code",
  "Burning Epoch","Cold Frequency","The Amber Code","Gilded Protocol","The Obsidian Epoch II",
  "Tidal Frequency II","Marble Code III","Phase Epoch","The Ironwood Frequency","Broken Epoch",
  "Cascade Frequency","Ember Code","The Mirage Epoch","Verdant Frequency","Riven Code II",
  "The Blackthorn Protocol","Solstice Epoch","Phantom Frequency","Gilded Code II","The Obsidian Code",
  "Tidal Protocol","Marble Frequency II","Storm Code II","The Lunar Epoch","Fracture Frequency II",
  "Canvas Protocol","Parallel Code","The Iron Epoch","Hollow Frequency","Signal Protocol",
  "The Copper Code II","Zenith Protocol","Wayward Epoch","Prism Frequency","The Sulphur Code",
  "Cobalt Protocol","The Gilded Code","Thunder Epoch","The Paper Protocol","Crystal Frequency",
  "Ashen Code","The Neon Epoch","Hollow Protocol III","The Quartz Frequency","Ember Protocol II",
  "The Marble Epoch","Fracture Code II","Distant Protocol","The Silver Epoch II","Storm Epoch II",
  "The Copper Frequency II","Circuit Code","Riven Epoch II","Lavender Frequency","The Atlas Code",
  "Memory Protocol","Burning Code","Cold Epoch","The Amber Frequency","Gilded Code III",
  "The Obsidian Protocol III","Tidal Code II","Marble Protocol II","Phase Code","The Ironwood Epoch",
  "Broken Frequency II","Cascade Code","Ember Epoch III","The Mirage Frequency","Verdant Epoch",
  "Riven Frequency II","The Blackthorn Code","Solstice Protocol II","Phantom Code","Gilded Epoch III",
  "The Obsidian Frequency II","Tidal Frequency III","Marble Epoch II","Storm Protocol III",
  "The Lunar Code","Fracture Epoch II","Canvas Frequency","Parallel Protocol","The Iron Code",
  "Hollow Epoch II","Signal Frequency","The Copper Protocol II","Zenith Code","Wayward Frequency",
  "Prism Protocol","The Sulphur Epoch II","Cobalt Epoch","The Gilded Frequency II","Thunder Frequency",
  "The Paper Code","Crystal Protocol","Ashen Protocol II","The Neon Code","Hollow Code III",
  "The Quartz Protocol","Ember Code II","The Marble Code II","Fracture Protocol III","Distant Code",
  "The Silver Protocol","Storm Code III","The Copper Epoch II","Circuit Protocol","Riven Code III",
  "Lavender Protocol II","The Atlas Epoch","Memory Frequency","Burning Protocol","Cold Code II",
  "The Amber Epoch","Gilded Frequency III","The Obsidian Code II","Tidal Epoch III","Marble Code IV",
  "Phase Protocol II","The Ironwood Code II","Broken Protocol","Cascade Epoch II","Ember Frequency III",
  "The Mirage Code II","Verdant Code II","Riven Protocol II","The Blackthorn Epoch II","Solstice Frequency II",
  "Phantom Epoch II","Gilded Protocol II","The Obsidian Epoch III","Tidal Code III","Marble Frequency III",
  "Storm Frequency II","The Lunar Protocol II","Fracture Code III","Canvas Epoch II","Parallel Frequency II",
  "The Iron Protocol II","Hollow Frequency II","Signal Epoch II","The Copper Frequency III","Zenith Epoch",
  "Wayward Protocol II","Prism Code II","The Sulphur Protocol","Cobalt Frequency","The Gilded Epoch III",
  "Thunder Code II","The Paper Epoch","Crystal Epoch II","Ashen Frequency II","The Neon Protocol II",
  "Hollow Frequency III","The Quartz Epoch II","Ember Protocol III"
];

function seededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function generateDataset() {
  const rng = seededRandom(20251345);
  const movies = [];
  const currentYear = 2024;

  for (let i = 0; i < 345; i++) {
    const r = () => rng();
    const id = i + 1;
    const title = MOVIE_TITLES[i] || `Film ${id}`;
    const genre1 = GENRES[Math.floor(r() * GENRES.length)];
    let genre2 = GENRES[Math.floor(r() * GENRES.length)];
    let genre3 = r() > 0.6 ? GENRES[Math.floor(r() * GENRES.length)] : null;
    if (genre2 === genre1) genre2 = GENRES[(GENRES.indexOf(genre1) + 1) % GENRES.length];
    if (genre3 && (genre3 === genre1 || genre3 === genre2)) genre3 = null;
    const genres = [genre1, genre2, ...(genre3 ? [genre3] : [])];

    const year = 1990 + Math.floor(r() * 35);
    const rating = Math.round((r() * 9 + 1) * 10) / 10; // 1.0 – 10.0
    const votes = Math.floor(r() * 500000) + 10;
    const boxOffice = Math.floor(r() * 900 + 10); // millions
    const budget = Math.floor(r() * 300 + 5);
    const runtime = 75 + Math.floor(r() * 120);
    const director = DIRECTORS[Math.floor(r() * DIRECTORS.length)];
    const studio = STUDIOS[Math.floor(r() * STUDIOS.length)];
    const language = r() > 0.8 ? (r() > 0.5 ? "French" : "Japanese") : "English";
    const awards = Math.floor(r() * 15);
    const oscars = awards > 5 ? Math.floor(r() * 5) : 0;
    const sequel = r() > 0.75;
    const franchise = r() > 0.6;

    // Business Rule #3: max 3 genres enforced above
    // Business Rule #2: votes < 100 → "Low Confidence"
    const confidence = votes < 100 ? "Low Confidence" : "Standard";

    movies.push({
      id, title, genres, year, rating, votes, boxOffice, budget, runtime,
      director, studio, language, awards, oscars, sequel, franchise, confidence
    });
  }
  return movies;
}

const INITIAL_MOVIES = generateDataset();
