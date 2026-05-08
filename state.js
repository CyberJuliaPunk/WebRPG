// state.js
export let player = {
    x: 2500, y: 2500, hp: 100, maxHp: 100, lvl: 1, xp: 0, nextXp: 100,
    speed: 5.5, angle: 0, head: '👨', name: 'Герой',
    isBlocking: false, isAttacking: false, atkPhase: 0,
    weaponSize: 55, lastHurt: 0, bob: 0, lastHurtTime: 0
};

export let enemies = [];
export let worldObjects = [];
export let camera = { x: 0, y: 0 };
export let gameActive = { value: false };
export let wave = { value: 1 };

export let touch = { 
    active: false, 
    x: 0, 
    y: 0,
    initialPinchDist: 0,
    currentZoom: 0.75 
};

export function resetGameState() {
    player.hp = player.maxHp;
    player.x = 2500;
    player.y = 2500;
    player.xp = 0;
    player.lvl = 1;
    enemies.length = 0;
    wave.value = 1;
    touch.active = false;
}