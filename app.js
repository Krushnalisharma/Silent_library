
// Taking HTML access
const face = document.getElementById("face");
const noise = document.getElementById("noise");
const meter = document.getElementById("m");
const button = document.getElementById("b");
const scoreText = document.getElementById("s");

// Realistic library noises

const loudNoises = [
  "📚 A bookshelf CRASHES!",
  "📱 Someone's phone BLASTS music!",
  "🤧 Someone sneezes LOUDLY!",
  "🚪 Someone SLAMS the door!",
  "🪑 A chair SCRAPES across the floor!",
  "📖 Someone drops a heavy book!"
];

const quietNoises = [
  "📖 Someone turns a page softly",
  "⌨️ Someone types quietly",
  "👟 Someone walks on tiptoes",
  "📱 A phone vibrates silently",
  "🖊️ Someone drops a pen",
  "🤫 Everyone is studying quietly"
];

// The game's memory
let playing = false;
let isLoud = false;
let score = 0;
let tickle = 0;

let noiseTimer;
let tickleTimer;

// Display message in the noise box
function showMessage(text, loud) {
  noise.textContent = text;
  noise.className = loud ? "loud" : "";
  isLoud = loud;
}

// Random picking function
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Silence for a moment, then a noise
function waitForNoise() {
  showMessage("…silence…", false);

  noiseTimer = setTimeout(
    makeNoise,
    500 + Math.random() * 1500
  );
}

// Generate a random library event
function makeNoise() {

  if (Math.random() < 0.6) {
    showMessage(pickRandom(loudNoises), true);
  } else {
    showMessage(pickRandom(quietNoises), false);
  }

  // Events become faster as the score increases
  const time = Math.max(500, 1300 - score * 60);

  noiseTimer = setTimeout(waitForNoise, time);
}

// Increase sneeze pressure
function growTickle() {

  tickle = tickle + 1 + score * 0.08;

  meter.value = tickle / 100;

  if (tickle > 70) {
    face.textContent = "🤧";
  } else if (tickle > 35) {
    face.textContent = "😖";
  }

  if (tickle >= 100) {
    gameOver("It exploded out of you!");
  }
}

// Start the game
function startGame() {

  playing = true;
  score = 0;
  tickle = 0;

  meter.value = 0;
  face.textContent = "🤨";

  button.textContent = "ACHOO!";

  scoreText.textContent = "Sneezes hidden: 0";

  waitForNoise();

  tickleTimer = setInterval(growTickle, 100);
}

// Player attempts to sneeze
function sneeze() {

  if (!isLoud) {
    gameOver("SHHHH! The librarian heard you.");
    return;
  }

  score = score + 1;
  tickle = 0;

  meter.value = 0;
  face.textContent = "🥳";

  scoreText.textContent = "Sneezes hidden: " + score;

  clearTimeout(noiseTimer);

  waitForNoise();
}

// Game over
function gameOver(reason) {

  playing = false;

  clearTimeout(noiseTimer);
  clearInterval(tickleTimer);

  showMessage(reason, false);

  face.textContent = "🫣";
  button.textContent = "Try again";

  button.disabled = true;

  setTimeout(function () {
    button.disabled = false;
  }, 600);
}

// Sneeze button click event
button.onclick = function () {

  if (playing) {
    sneeze();
  } else {
    startGame();
  }

};
