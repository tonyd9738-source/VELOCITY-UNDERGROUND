let gameState = "MENU";
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// This function is called by the HTML buttons
function startGame(chapter) {
    document.getElementById('menu-screen').style.display = 'none';
    document.getElementById('ui').style.display = 'flex';
    gameState = "PLAYING";
    initLevel(chapter);
}

let currentLevel = {
    sky: "#87CEEB",
    platColor: "#222",
    neonColor: "#00ffcc"
};

function initLevel(ch) {
    document.getElementById('current-chapter').innerText = "ZONE: " + ch;
    if (ch === 1) { // DAY
        currentLevel.sky = "#87CEEB";
        currentLevel.platColor = "#444";
        currentLevel.neonColor = "#333";
    } else if (ch === 2) { // SUNSET
        currentLevel.sky = "linear-gradient(to bottom, #ff5f6d, #ffc371)";
        currentLevel.platColor = "#222";
        currentLevel.neonColor = "#ff00ff";
    } else if (ch === 3) { // NIGHT
        currentLevel.sky = "#020005";
        currentLevel.platColor = "#111";
        currentLevel.neonColor = "#00ffcc";
    }
}

// THE MAIN LOOP
function gameLoop() {
    if (gameState === "PLAYING") {
        update(); // All your movement logic goes here
        draw();   // All your drawing logic goes here
    }
    requestAnimationFrame(gameLoop);
}

// Make sure you keep all your player.x, player.y, 
// and WASD logic inside the update function from the previous step!

gameLoop();


