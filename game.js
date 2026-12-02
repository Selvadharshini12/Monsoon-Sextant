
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

// Canvas Setup
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Draw Background
function drawBackground() {
    ctx.fillStyle = "#8bc5b0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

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

    ctx.fillStyle = "#315f75";
    ctx.fillRect(430, 170, 35, 300);

    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("HILLSIDE PADDY SLUICES", 285, 35);
}

// Horizon Mirrors
let mirrors = [
    { x: 200, y: 250, angle: 0, size: 50 },
    { x: 450, y: 350, angle: 0, size: 50 },
    { x: 700, y: 250, angle: 0, size: 50 }
];

// Moving Shoals
let shoals = [
    { x: 320, y: 250, speed: 2, radius: 15, hit: false },
    { x: 580, y: 350, speed: -2, radius: 15, hit: false }
];

// Draw Mirrors
function drawMirrors() {
    mirrors.forEach(function(mirror) {
        ctx.save();
        ctx.translate(mirror.x, mirror.y);
        ctx.rotate(mirror.angle);

        ctx.fillStyle = "#f4d58d";
        ctx.fillRect(-mirror.size / 2, -5, mirror.size, 10);

        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.strokeRect(-mirror.size / 2, -5, mirror.size, 10);

        ctx.restore();
    });
}

// Draw Shoals
function drawShoals() {
    shoals.forEach(function(shoal) {
        ctx.beginPath();
        ctx.fillStyle = "#263d52";
        ctx.arc(shoal.x, shoal.y, shoal.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Move Shoals
function updateShoals() {
    shoals.forEach(function(shoal) {
        shoal.x += shoal.speed;

        if (shoal.x > 850 || shoal.x < 50) {
            shoal.speed *= -1;
        }
    });
}

// Collision Detection
// Collision Detection
// Water Overflow and Collision Detection
function checkCollision() {

    if (gameState.isGameOver) {
        return;
    }

    shoals.forEach(function(shoal) {
        mirrors.forEach(function(mirror) {

            let dx = mirror.x - shoal.x;
            let dy = mirror.y - shoal.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 70 && !shoal.hit) {

                gameState.waterLevel += 10;
                shoal.hit = true;

                if (gameState.waterLevel >= 100) {
                    gameState.waterLevel = 100;
                    gameState.isGameOver = true;

                    document.getElementById("gameMessage").textContent =
                        "GAME OVER! Monsoon water overflowed!";
                }

                updateGameInfo();
            }

            if (distance >= 70) {
                shoal.hit = false;
            }

        });
    });
}


// Keyboard Controls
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
});

// Main Game Loop
function gameLoop() {

    drawBackground();

    updateShoals();

    checkCollision();

    drawMirrors();

    drawShoals();

    requestAnimationFrame(gameLoop);
}

gameLoop();

// Start Game
updateGameInfo();
gameLoop();
