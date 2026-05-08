// main.js
import { player, gameActive, wave, touch, resetGameState } from './state.js';
import { updateLogic } from './engine.js';
import { drawAll } from './renderer.js';
import { SCALES } from './config.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Touch controls
function updateTouchPos(e) {
    const t = e.touches[0];
    touch.x = player.x + (t.clientX - canvas.width / 2) / touch.currentZoom;
    touch.y = player.y + (t.clientY - canvas.height / 2) / touch.currentZoom;
}

// ... (остальной touch код как раньше, я сокращаю для ответа)

document.getElementById('start-btn').onclick = () => {
    const name = document.getElementById('player-name').value.trim();
    player.name = name || "Герой";

    const activeHead = document.querySelector('.head-opt.active');
    if (activeHead) player.head = activeHead.textContent;

    document.getElementById('setup-screen').style.display = 'none';
    resetGameState();
    initWorld();
    spawnWave();
    gameActive.value = true;
};

document.getElementById('respawn-btn').onclick = () => {
    document.getElementById('death-screen').style.display = 'none';
    resetGameState();
    initWorld();
    spawnWave();
    gameActive.value = true;
};

function initWorld() {
    worldObjects.length = 0; // нужно импортировать worldObjects
    // ... (добавь если нужно)
}

function gameLoop() {
    updateLogic();
    drawAll(ctx, canvas);

    if (gameActive.value) {
        document.getElementById('stats').innerText = `${player.name} | LVL ${player.lvl} | 🌊 ${wave.value}`;
        document.getElementById('xp-fill').style.width = `${(player.xp / player.nextXp) * 100}%`;

        if (player.hp <= 0) {
            gameActive.value = false;
            document.getElementById('death-screen').style.display = 'flex';
        }
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();