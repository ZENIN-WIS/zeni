function signUp() {
  alert("Sign-up functionality coming soon!");
}

function logIn() {
  alert("Log-in functionality coming soon!");
}

function continueAsGuest() {
  document.getElementById("welcomeText").textContent = "You're browsing as a guest!";
}

function startQuiz() {
  window.location.href = "quiz.html";
}

function loadWatchlistToDashboard() {
  const container = document.getElementById("dashboardWatchlist");
  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  container.innerHTML = "";

  if (watchlist.length === 0) {
    container.innerHTML = "<p>No anime in your watchlist yet.</p>";
    return;
  }

  watchlist.forEach(anime => {
    const isWatched = anime.watched === true;

    const card = document.createElement("div");
    card.className = "anime-card";
    card.innerHTML = `
      <img src="${anime.coverImage?.large || anime.image}" alt="${anime.title.english || anime.title.romaji || anime.title}" />
      <h3>${anime.title.english || anime.title.romaji || anime.title}</h3>
      <p><strong>Genres:</strong> ${anime.genres?.join(', ') || 'N/A'}</p>
      <p><strong>Score:</strong> ${anime.averageScore || anime.score || 'N/A'}</p>
      <p><strong>Episodes:</strong> ${anime.episodes || 'N/A'}</p>
      <button onclick="toggleWatched('${anime.id}')">
        ${isWatched ? '✅ Watched' : '☐ Mark as Watched'}
      </button>
    `;
    container.appendChild(card);
  });
}

function toggleWatched(id) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  watchlist = watchlist.map(anime => {
    if (anime.id === id) {
      anime.watched = !anime.watched;
    }
    return anime;
  });
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  loadWatchlistToDashboard(); // re-render
}

window.onload = () => {
  continueAsGuest();
  loadWatchlistToDashboard();
};
