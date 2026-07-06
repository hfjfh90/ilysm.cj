// =========================================================
// MONTHSARY SCRIPT — 3 POLAROID VERSION (walang music)
// =========================================================

// ---------- 1. FLOATING HEARTS (colorful) ----------
function spawnHeart() {
  var heart = document.createElement("div");
  heart.className = "heart";

  var emojis = ["💗", "💕", "💖", "💜", "🧡", "✨", "🌸"];
  var randomIndex = Math.floor(Math.random() * emojis.length);
  heart.textContent = emojis[randomIndex];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 16) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  document.body.appendChild(heart);
  setTimeout(removeHeart, 14000, heart);
}

function removeHeart(heart) {
  heart.remove();
}

setInterval(spawnHeart, 700);
for (var i = 0; i < 6; i++) {
  setTimeout(spawnHeart, i * 250);
}


// ---------- 2. BUKSAN ANG ENVELOPE ----------
function openEnvelope() {
  var envelope = document.getElementById("envelope");
  if (envelope.classList.contains("opened")) {
    return;
  }
  envelope.classList.add("opened");
  setTimeout(showLetter, 550);
}

function showLetter() {
  var letterStage = document.getElementById("letterStage");
  letterStage.classList.add("show");
  letterStage.scrollIntoView({ behavior: "smooth", block: "center" });
}

// isasara ang letter at ibabalik sa sarado ang envelope
function closeLetter() {
  var letterStage = document.getElementById("letterStage");
  var envelope = document.getElementById("envelope");

  letterStage.classList.remove("show");
  envelope.classList.remove("opened");

  envelope.scrollIntoView({ behavior: "smooth", block: "center" });
}
// ---------- 3. MONTH COUNTER (OPTIONAL) ----------
var MONTHSARY_START_DATE = null; // e.g. "2026-01-05"

function updateMonthCounter() {
  if (!MONTHSARY_START_DATE) {
    return;
  }

  var startDate = new Date(MONTHSARY_START_DATE);
  var today = new Date();

  var monthsPassed = (today.getFullYear() - startDate.getFullYear()) * 12;
  monthsPassed = monthsPassed + (today.getMonth() - startDate.getMonth());

  if (today.getDate() < startDate.getDate()) {
    monthsPassed = monthsPassed - 1;
  }
  monthsPassed = monthsPassed + 1;
  if (monthsPassed < 1) {
    monthsPassed = 1;
  }

  var suffix = "th";
  if (monthsPassed % 100 < 11 || monthsPassed % 100 > 13) {
    if (monthsPassed % 10 === 1) { suffix = "st"; }
    if (monthsPassed % 10 === 2) { suffix = "nd"; }
    if (monthsPassed % 10 === 3) { suffix = "rd"; }
  }

  document.querySelector(".month-counter").textContent = monthsPassed + suffix + " Monthsary";
}

updateMonthCounter();