
let secret = Math.floor(Math.random() * 100) + 1;


let score = 10;

const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const scoreDisplay = document.getElementById("score");


function checkGuess() {
  let guess = Number(guessInput.value);

  if (!guess) {
    message.textContent = "Enter a number!";
  }
  else if (guess === secret) {
    message.textContent = "🎉 Correct! You win!";
  }
  else if (guess > secret) {
    message.textContent = "📉 Too high!";
    score--;
  }
  else {
    message.textContent = "📈 Too low!";
    score--;
  }

  scoreDisplay.textContent = "Score: " + score;
}


checkBtn.addEventListener("click", checkGuess);