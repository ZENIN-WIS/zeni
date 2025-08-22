document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');

  document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');
  const q4 = document.querySelector('input[name="q4"]:checked');
  const q5 = document.querySelector('input[name="q5"]:checked');

  let result = "";

  if (!q1 || !q2 || !q3 || !q4 || !q5) {
    result = "Please answer all questions to reveal your anime character!";
  } else {
    const combo = `${q1.value}-${q2.value}-${q3.value}-${q4.value}-${q5.value}`;

    switch (combo) {
      case "power-chaotic-headband-willpower-leader":
        result = "You are Naruto — fiery, determined, and born to lead!";
        break;
      case "speed-calm-cloak-intellect-strategist":
        result = "You are Lelouch — brilliant, composed, and always ten steps ahead.";
        break;
      case "magic-loyal-sword-compassion-wildcard":
        result = "You are Tanjiro — kind-hearted, fierce, and full of resolve.";
        break;
      case "speed-chaotic-headband-willpower-wildcard":
        result = "You are Killua — unpredictable, fast, and loyal to the core.";
        break;
      case "magic-calm-cloak-intellect-strategist":
        result = "You are Kurapika — intelligent, mysterious, and driven by justice.";
        break;
      case "power-loyal-sword-compassion-leader":
        result = "You are Erwin Smith — strong, loyal, and a true commander.";
        break;
      case "magic-chaotic-cloak-intellect-wildcard":
        result = "You are Gojo — limitless power with a chaotic charm.";
        break;
      case "speed-loyal-headband-compassion-strategist":
        result = "You are Mikasa — silent strength and unwavering loyalty.";
        break;
      case "power-calm-sword-willpower-leader":
        result = "You are Guts — relentless, stoic, and forged by battle.";
        break;
      case "magic-loyal-cloak-compassion-strategist":
        result = "You are Itachi — wise, tragic, and fiercely protective.";
        break;
      case "speed-chaotic-cloak-intellect-leader":
        result = "You are Light Yagami — genius with a god complex.";
        break;
      case "power-chaotic-sword-willpower-wildcard":
        result = "You are Bakugo — explosive, intense, and always fired up!";
        break;
      case "magic-calm-headband-intellect-strategist":
        result = "You are Senku — science is your superpower.";
        break;
      case "speed-loyal-cloak-compassion-leader":
        result = "You are Luffy — cheerful, brave, and the heart of your crew.";
        break;
      case "power-loyal-headband-willpower-wildcard":
        result = "You are Inosuke — wild, fearless, and surprisingly loyal.";
        break;
      default:
        const fallbackCharacters = {
          power: "You are Yami from Black Clover — brute force with a heart of gold.",
          speed: "You are Zenitsu — lightning fast and full of surprises.",
          magic: "You are Asta — no magic, but all guts.",
        };
        result = fallbackCharacters[q1.value];
    }
  }

  document.getElementById("resultText").textContent = result;
  document.getElementById("quizResult").style.display = "block";
});


  document.getElementById("resultText").textContent = result;
  document.getElementById("quizResult").style.display = "block";
});
