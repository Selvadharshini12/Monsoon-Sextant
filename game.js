
// Monsoon Sextant - Game Environment

// Game State Variables

let gameState = {
    level: 1,
    score: 0,
    waterLevel: 0,
    isRunning: false,
    isGameOver: false,
    isWon: false
};

// Update the game information on screen
function updateGameInfo() {
    document.getElementById("level").textContent = gameState.level;
    document.getElementById("score").textContent = gameState.score;
    document.getElementById("water").textContent = gameState.waterLevel + "%";
}

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game environment settings
const environment = {
    background: "#8bc5b0",
    water: "#4c9bd3",
    land: "#547b43",
    path: "#b5d9c1"
};

// Draw the hillside background
function drawBackground() {
    ctx.fillStyle = environment.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Hills
    ctx.fillStyle = environment.land;
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(250, 60);
    ctx.lineTo(480, 170);
    ctx.lineTo(700, 50);
    ctx.lineTo(900, 160);
    ctx.lineTo(900, 500);
    ctx.lineTo(0, 500);
    ctx.closePath();
    ctx.fill();

    // Paddy terraces
    for (let i = 0; i < 4; i++) {
        let y = 230 + i * 65;

        ctx.fillStyle = environment.path;
        ctx.fillRect(50 + i * 35, y, 800 - i * 70, 18);

        ctx.fillStyle = environment.water;
        ctx.fillRect(50 + i * 35, y + 18, 800 - i * 70, 25);
    }

    // Sluice channels
    ctx.fillStyle = "#315f75";
    ctx.fillRect(430, 170, 35, 300);

    // Environment title
    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("HILLSIDE PADDY SLUICES", 285, 35);
}

// Draw initial environment
function drawGame() {
    drawBackground();

function drawBackground() {

    // Sky background
    ctx.fillStyle = "#8bc5b0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Green hillside
    ctx.fillStyle = "#426b3c";
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(250, 60);
    ctx.lineTo(480, 170);
    ctx.lineTo(700, 50);
    ctx.lineTo(900, 160);
    ctx.lineTo(900, 500);
    ctx.lineTo(0, 500);
    ctx.closePath();
    ctx.fill();

    // Terrace layers
    for (let i = 0; i < 5; i++) {

        let y = 190 + i * 55;
        let x = 40 + i * 25;
        let width = 820 - i * 50;

        // Paddy land
        ctx.fillStyle = "#75a85b";
        ctx.fillRect(x, y, width, 25);

        // Water channel
        ctx.fillStyle = "#4c9bd3";
        ctx.fillRect(x, y + 25, width, 18);

        // Terrace boundary
        ctx.strokeStyle = "#d3e5a4";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, 43);
    }

    // Environment title
    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("HILLSIDE PADDY SLUICES", 285, 35);
}

}

drawGame();
updateGameInfo();
