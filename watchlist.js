const staticAnime = [
  {
    title: "Attack on Titan",
    genres: ["Action", "Drama", "Fantasy", "Mystery"],
    score: 84,
    episodes: 25,
    image: "https://cdn.anime.com/aot.jpg"
  },
  {
    title: "Death Note",
    genres: ["Mystery", "Psychological", "Supernatural", "Thriller"],
    score: 84,
    episodes: 37,
    image: "https://cdn.anime.com/deathnote.jpg"
  },
  {
    title: "JUJUTSU KAISEN",
    genres: ["Action", "Drama", "Supernatural"],
    score: 85,
    episodes: 24,
    image: "https://cdn.anime.com/jujutsu.jpg"
  },
  // Add more from your image list here...
];

function getWatchlist() {
  const localList = JSON.parse(localStorage.getItem("watchlist")) || [];
  return [...staticAnime, ...localList];
}

function renderWatchlist() {
  const grid = document.getElementById("animeGrid");
  const watchlist = getWatchlist();

  watchlist.forEach(anime => {
    const card = document.createElement("div");
    card.className = "anime-card";
    card.innerHTML = `
      <img src="${anime.image || 'https://cdn.anime.com/default.jpg'}" alt="${anime.title}" />
      <h3>${anime.title}</h3>
      <p><strong>Genres:</strong> ${anime.genres.join(', ')}</p>
      <p><strong>Score:</strong> ${anime.score || 'N/A'}</p>
      <p><strong>Episodes:</strong> ${anime.episodes || 'N/A'}</p>
    `;
    grid.appendChild(card);
  });
}

window.onload = renderWatchlist;
