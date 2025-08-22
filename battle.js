// Character Selection
function selectCharacter(name) {
  alert(`${name} selected! Prepare for battle.`);
  // You can store this in a variable if you want to use it later
}

// Voting System
let gojoVotes = 0;
let leviVotes = 0;

function vote(name) {
  if (name === 'Gojo') gojoVotes++;
  else if (name === 'Levi') leviVotes++;

  document.getElementById('gojoVotes').textContent = gojoVotes;
  document.getElementById('leviVotes').textContent = leviVotes;

  updateLeaderboard();
}

// Leaderboard
function updateLeaderboard() {
  const fighters = [
    { name: 'Gojo', votes: gojoVotes },
    { name: 'Levi', votes: leviVotes }
  ];

  fighters.sort((a, b) => b.votes - a.votes);

  const list = fighters.map(f => `<li>${f.name}: ${f.votes} votes</li>`).join('');
  document.getElementById('leaderboardList').innerHTML = list;
}

// Attack Logic
let enemyHP = 100;

function attack() {
  const damage = Math.floor(Math.random() * 20) + 5;
  enemyHP = Math.max(0, enemyHP - damage);
  document.getElementById('enemyHPBar').style.width = `${enemyHP}%`;

  const sound = new Audio('assets/attack.mp3'); // Make sure this file exists
  sound.play();

  if (enemyHP === 0) {
    alert("Enemy defeated!");
  }
}
