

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

// Update game information
function updateGameInfo() {
    document.getElementById("level").textContent = gameState.level;
    document.getElementById("score").textContent = gameState.score;
    document.getElementById("water").textContent = gameState.waterLevel + "%";
}

// Canvas setup
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Draw background
function drawBackground() {
    // Sky
    ctx.fillStyle = "#8bc5b0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Hills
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

    // Paddy terraces
    for (let i = 0; i < 5; i++) {
        let y = 190 + i * 55;
        let x = 40 + i * 25;
        let width = 820 - i * 50;

        ctx.fillStyle = "#75a85b";
        ctx.fillRect(x, y, width, 25);

        ctx.fillStyle = "#4c9bd3";
        ctx.fillRect(x, y + 25, width, 18);

        ctx.strokeStyle = "#d3e5a4";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, 43);
    }

    // Sluice channel
    ctx.fillStyle = "#315f75";
    ctx.fillRect(430, 170, 35, 300);

    // Title
    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("HILLSIDE PADDY SLUICES", 285, 35);
}

// Horizon mirror objects
let mirrors = [
    { x: 200, y: 250, angle: 0, size: 50 },
    { x: 450, y: 350, angle: 0, size: 50 },
    { x: 700, y: 250, angle: 0, size: 50 }
];
// Moving Sea Shoals
let shoals = [
    { x: 320, y: 300, speed: 2, radius: 15 },
    { x: 580, y: 400, speed: -2, radius: 15 }
];

// Draw moving shoals
function drawShoals() {
    shoals.forEach(function(shoal) {
        ctx.beginPath();
        ctx.fillStyle = "#263d52";
        ctx.arc(shoal.x, shoal.y, shoal.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Update shoal positions
function updateShoals() {
    shoals.forEach(function(shoal) {
        shoal.x += shoal.speed;

        if (shoal.x > 850 || shoal.x < 50) {
            shoal.speed *= -1;
        }
    });
}

// Draw mirrors
function drawMirrors() {
    mirrors.forEach(function(mirror) {
        ctx.save();

        ctx.translate(mirror.x, mirror.y);
        ctx.rotate(mirror.angle);

        ctx.fillStyle = "#f4d58d";
        ctx.fillRect(-mirror.size / 2, -5, mirror.size, 10);

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.strokeRect(-mirror.size / 2, -5, mirror.size, 10);

        ctx.restore();
    });
}

// Draw complete game
function drawGame() {
    drawBackground();
    drawMirrors();
    drawShoals();
}

// Start drawing

drawGame();
updateGameInfo();
// Keyboard Controls for Mirror Rotation

document.addEventListener("keydown", function(event) {

    if (event.key === "a" || event.key === "A") {
        mirrors[0].angle += Math.PI / 12;
    }

    if (event.key === "s" || event.key === "S") {
        mirrors[1].angle += Math.PI / 12;
    }

    if (event.key === "d" || event.key === "D") {
        mirrors[2].angle += Math.PI / 12;
    }

    drawGame();
});
// Automatic Shoal Movement
function gameLoop() {
    drawBackground();
    drawMirrors();
    updateShoals();
    drawShoals();

    requestAnimationFrame(gameLoop);
}

gameLoop();