
// =====================================
// GAMEZONE 2.0 - OBSŁUGA STRONY
// =====================================

const gameArea = document.getElementById("gameArea");
const panels = document.querySelectorAll(".game-panel");

// Otwieranie gier
document.querySelectorAll(".play-button").forEach(button => {
    button.addEventListener("click", () => {
        const game = button.dataset.game;

        panels.forEach(panel => panel.classList.remove("active"));

        document.getElementById(game).classList.add("active");
        gameArea.classList.add("active");

        gameArea.scrollIntoView({ behavior: "smooth" });
    });
});

// Zamykanie gier
document.getElementById("closeGame").addEventListener("click", () => {
    gameArea.classList.remove("active");
    panels.forEach(panel => panel.classList.remove("active"));
});


// =====================================
// GRA 1 - SUPER CLICKER
// =====================================

let clickScore = 0;

const clickScoreDisplay = document.getElementById("clickScore");

document.getElementById("clickButton").addEventListener("click", () => {
    clickScore++;
    clickScoreDisplay.textContent = clickScore;
});

document.getElementById("resetClicker").addEventListener("click", () => {
    clickScore = 0;
    clickScoreDisplay.textContent = clickScore;
});


// =====================================
// GRA 2 - ZGADNIJ LICZBĘ
// =====================================

let secretNumber;
let attempts;

function newGuessGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("guessMessage").textContent = "Powodzenia! 🍀";
    document.getElementById("guessInput").value = "";
}

newGuessGame();

document.getElementById("guessButton").addEventListener("click", () => {
    const input = document.getElementById("guessInput");
    const guess = Number(input.value);
    const message = document.getElementById("guessMessage");

    if (!input.value || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "Wpisz liczbę od 1 do 100!";
        return;
    }

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess === secretNumber) {
        message.textContent = `🎉 BRAWO! Zgadłeś w ${attempts} próbach!`;
    } else if (guess < secretNumber) {
        message.textContent = "⬆️ Za mało! Spróbuj większej liczby.";
    } else {
        message.textContent = "⬇️ Za dużo! Spróbuj mniejszej liczby.";
    }
});

document.getElementById("guessInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.getElementById("guessButton").click();
    }
});

document.getElementById("resetGuess").addEventListener("click", newGuessGame);


// =====================================
// GRA 3 - PAPIER, KAMIEŃ, NOŻYCE
// =====================================

const choices = ["kamień", "papier", "nożyce"];

let playerScore = 0;
let computerScore = 0;

function updateRpsScore() {
    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("computerScore").textContent = computerScore;
}

document.querySelectorAll(".rps-buttons button").forEach(button => {
    button.addEventListener("click", () => {
        const player = button.dataset.choice;

        const computer = choices[
            Math.floor(Math.random() * choices.length)
        ];

        let result = "";

        if (player === computer) {
            result = "🤝 REMIS!";
        } else if (
            (player === "kamień" && computer === "nożyce") ||
            (player === "papier" && computer === "kamień") ||
            (player === "nożyce" && computer === "papier")
        ) {
            playerScore++;
            result = "🏆 WYGRAŁEŚ!";
        } else {
            computerScore++;
            result = "💀 PRZEGRAŁEŚ!";
        }

        document.getElementById("rpsMessage").textContent =
            `${result} Ty: ${player} | Komputer: ${computer}`;

        updateRpsScore();
    });
});

document.getElementById("resetRps").addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("rpsMessage").textContent =
        "Czekam na Twój ruch!";

    updateRpsScore();
});

console.log("🎮 GameZone 2.0 działa!");
