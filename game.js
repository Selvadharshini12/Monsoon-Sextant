
// MONSOON SEXTANT - GAME

// Game State
let gameState = {
    level: 1,
    score: 0,
    waterLevel: 0,
    isRunning: true,
    isGameOver: false,
    isWon: false
};

// Update HUD
function updateGameInfo() {
    document.getElementById("level").textContent = gameState.level;
    document.getElementById("score").textContent = gameState.score;
    document.getElementById("water").textContent = gameState.waterLevel + "%";
}

// Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Background
function drawBackground() {
    ctx.fillStyle = "#8bc5b0";
    ctx.fillRect(0, 0, 900, 500);

    ctx.fillStyle = "#426b3c";
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(250, 60);
    ctx.lineTo(480, 170);
    ctx.lineTo(700, 50);
    ctx.lineTo(900, 160);
    ctx.lineTo(900, 500);
    ctx.lineTo(0, 500);
    ctx.fill();

    for (let i = 0; i < 5; i++) {
        let y = 190 + i * 55;
        let x = 40 + i * 25;
        let width = 820 - i * 50;

        ctx.fillStyle = "#75a85b";
        ctx.fillRect(x, y, width, 25);

        ctx.fillStyle = "#4c9bd3";
        ctx.fillRect(x, y + 25, width, 18);
    }

    ctx.fillStyle = "#315f75";
    ctx.fillRect(430, 170, 35, 300);

    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("HILLSIDE PADDY SLUICES", 285, 35);
}

// Mirrors
let mirrors = [
    { x: 200, y: 250, angle: 0, size: 50 },
    { x: 450, y: 350, angle: 0, size: 50 },
    { x: 700, y: 250, angle: 0, size: 50 }
];

// Shoals
let shoals = [
    { x: 320, y: 250, speed: 2, radius: 15, hit: false },
    { x: 580, y: 350, speed: -2, radius: 15, hit: false },
    { x: 450, y: 430, speed: 0, radius: 15, hit: false }
];

// Draw Mirrors
function drawMirrors() {
    mirrors.forEach(function(mirror) {
        ctx.save();
        ctx.translate(mirror.x, mirror.y);
        ctx.rotate(mirror.angle);

        ctx.fillStyle = "#f4d58d";
        ctx.fillRect(-25, -5, 50, 10);

        ctx.strokeStyle = "white";
        ctx.strokeRect(-25, -5, 50, 10);

        // Direction Indicator
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -35);
        ctx.strokeStyle = "red";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();
    });
}

// Draw Light Beams
function drawLightBeams() {
    mirrors.forEach(function(mirror) {
        let beamAngle = mirror.angle - Math.PI / 2;

        let endX = mirror.x + Math.cos(beamAngle) * 100;
        let endY = mirror.y + Math.sin(beamAngle) * 100;

        ctx.beginPath();
        ctx.moveTo(mirror.x, mirror.y);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = "#fff176";
        ctx.lineWidth = 4;
        ctx.stroke();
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

// Draw Sextant Target
function drawTarget() {
    ctx.beginPath();
    ctx.arc(450, 100, 20, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffff00";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(450, 100, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#ff4500";
    ctx.fill();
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
function checkCollision() {
    shoals.forEach(function(shoal) {
        let touching = false;

        mirrors.forEach(function(mirror) {
            let dx = mirror.x - shoal.x;
            let dy = mirror.y - shoal.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 70) {
                touching = true;
            }
        });

        if (touching && !shoal.hit && !gameState.isGameOver) {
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

        if (!touching) {
            shoal.hit = false;
        }
    });
}

// Check Mirror Alignment
function checkAlignment() {
    if (gameState.isGameOver || gameState.isWon) {
        return;
    }

    let targetX = 450;
    let targetY = 100;
    let alignedCount = 0;

    mirrors.forEach(function(mirror) {
        let targetAngle = Math.atan2(
            targetY - mirror.y,
            targetX - mirror.x
        );

        let requiredAngle = targetAngle + Math.PI / 2;

        let difference = Math.atan2(
            Math.sin(mirror.angle - requiredAngle),
            Math.cos(mirror.angle - requiredAngle)
        );

        if (Math.abs(difference) < 0.15) {
            alignedCount++;
        }
    });

    if (alignedCount === 3) {

        if (gameState.level === 1) {
            gameState.level = 2;

            // Increase speed of first two shoals
            shoals[0].speed *= 1.5;
            shoals[1].speed *= 1.5;

            // Activate third shoal
            shoals[2].speed = 3;

            // Reset mirrors
            mirrors.forEach(function(mirror) {
                mirror.angle = 0;
            });

            document.getElementById("gameMessage").textContent =
                "LEVEL 2 UNLOCKED! Three shoals are attacking!";

            updateGameInfo();

        } else {
            gameState.isWon = true;

            document.getElementById("gameMessage").textContent =
                "CONGRATULATIONS! YOU COMPLETED LEVEL 2!";
        }

    } else {
        document.getElementById("gameMessage").textContent =
            "Mirrors aligned: " + alignedCount + "/3";
    }
}

// Keyboard Controls
document.addEventListener("keydown", function(event) {

    if (gameState.isGameOver || gameState.isWon) {
        return;
    }

    if (event.key === "a" || event.key === "A") {
        mirrors[0].angle =
            (mirrors[0].angle + Math.PI / 12) % (Math.PI * 2);

    } else if (event.key === "s" || event.key === "S") {
        mirrors[1].angle =
            (mirrors[1].angle + Math.PI / 12) % (Math.PI * 2);

    } else if (event.key === "d" || event.key === "D") {
        mirrors[2].angle =
            (mirrors[2].angle + Math.PI / 12) % (Math.PI * 2);

    } else {
        return;
    }

    gameState.score += 10;

    updateGameInfo();
    checkAlignment();
});

// Main Game Loop

// Main Game Loop
function gameLoop() {

    drawBackground();

    if (gameState.isRunning && !gameState.isGameOver && !gameState.isWon) {
        updateShoals();
        checkCollision();
        checkAlignment();
    }

    drawLightBeams();
    drawMirrors();
    drawShoals();
    drawTarget();

    requestAnimationFrame(gameLoop);
}


// Restart Game
function restartGame() {

    gameState.level = 1;
    gameState.score = 0;
    gameState.waterLevel = 0;
    gameState.isRunning = true;
    gameState.isGameOver = false;
    gameState.isWon = false;

    // Reset Mirrors
    mirrors.forEach(function(mirror) {
        mirror.angle = 0;
    });

    // Reset First Shoal
    shoals[0].x = 320;
    shoals[0].y = 250;
    shoals[0].speed = 2;
    shoals[0].hit = false;

    // Reset Second Shoal
    shoals[1].x = 580;
    shoals[1].y = 350;
    shoals[1].speed = -2;
    shoals[1].hit = false;

    // Reset Third Shoal
    shoals[2].x = 450;
    shoals[2].y = 430;
    shoals[2].speed = 0;
    shoals[2].hit = false;

    // Update Screen
    updateGameInfo();
// Reset Pause Button
document.getElementById("pauseBtn").textContent = "Pause Game";
    document.getElementById("gameMessage").textContent =
        "GAME RESTARTED! GOOD LUCK!";
}

// Connect Pause and Resume Button
const pauseButton = document.getElementById("pauseBtn");

pauseButton.addEventListener("click", function() {

    if (gameState.isGameOver || gameState.isWon) {
        return;
    }

    if (gameState.isRunning) {
        gameState.isRunning = false;
        pauseButton.textContent = "Resume Game";

        document.getElementById("gameMessage").textContent =
            "GAME PAUSED!";
    } else {
        gameState.isRunning = true;
        pauseButton.textContent = "Pause Game";

        document.getElementById("gameMessage").textContent =
            "GAME RESUMED! GOOD LUCK!";
    }
});

// Connect Restart Button
const restartButton = document.getElementById("restartBtn");

restartButton.addEventListener("click", function() {
    restartGame();
});

// Connect Start Button
const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", function() {

    if (gameState.isGameOver || gameState.isWon) {
        restartGame();
    }

    document.getElementById("gameMessage").textContent =
        "GAME STARTED! ALIGN THE MIRRORS!";
});

// Start Game
updateGameInfo();
checkAlignment();
gameLoop();
