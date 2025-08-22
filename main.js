// Hover effect for anime cards
document.querySelectorAll(".anime-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "transform 0.3s ease";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

// Meme of the Day (placeholder)
const memeSpot = document.createElement("div");
memeSpot.innerHTML = `
  <h3>Meme of the Day</h3>
  <img src="assets/images/meme.jpg" alt="Anime Meme" style="width:100%; border-radius:8px;" />
`;
document.querySelector("main").appendChild(memeSpot);
