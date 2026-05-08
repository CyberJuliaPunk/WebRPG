// engine.js
import { player, enemies, worldObjects, gameActive, wave, touch } from './state.js';
import { SCALES } from './config.js';

export function updateLogic() {
    if (!gameActive.value) return;

    // Движение
    if (touch.active) {
        const dx = touch.x - player.x;
        const dy = touch.y - player.y;
        const dist = Math.hypot(dx, dy) || 1;

        player.angle = Math.atan2(dy, dx);

        const nx = player.x + (dx / dist) * player.speed;
        const ny = player.y + (dy / dist) * player.speed;

        let canX = true, canY = true;

        worldObjects.forEach(o => {
            const tx = o.x, ty = o.y + o.size * 0.35;
            const tr = o.size * 0.22;
            if (Math.hypot(nx - tx, player.y - ty) < tr + 28) canX = false;
            if (Math.hypot(player.x - tx, ny - ty) < tr + 28) canY = false;
        });

        if (canX) player.x = nx;
        if (canY) player.y = ny;

        player.bob = Math.sin(Date.now() / 90) * 3.5;
    } else {
        player.bob *= 0.85;
    }

    // Враги + бой
    for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        const dx = player.x - en.x;
        const dy = player.y - en.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 25) {
            en.angle = Math.atan2(dy, dx);
            en.x += (dx / dist) * 2.5;
            en.y += (dy / dist) * 2.5;
        }

        if (dist < 52) {
            if (!player.isBlocking && Date.now() - player.lastHurtTime > 650) {
                player.hp -= 12 + wave.value * 2;
                player.lastHurtTime = Date.now();
                player.lastHurt = 15;
            }
        }

        if (player.isAttacking && dist < player.weaponSize + 50) {
            en.hp -= 28;
            en.lastHurt = 12;
            if (en.hp <= 0) {
                enemies.splice(i, 1);
                player.xp += 20;
            }
        }
        if (en.lastHurt > 0) en.lastHurt--;
    }

    // Анимация атаки
    if (player.isAttacking) {
        player.atkPhase += 0.4;
        if (player.atkPhase > Math.PI * 2) {
            player.isAttacking = false;
            player.atkPhase = 0;
        }
    }
    if (player.lastHurt > 0) player.lastHurt--;

    // Level up
    if (player.xp >= player.nextXp) {
        player.lvl++;
        player.nextXp = Math.floor(player.nextXp * 1.65);
        player.maxHp += 30;
        player.hp = player.maxHp;
    }

    // Новая волна
    if (enemies.length === 0) {
        wave.value++;
        spawnWave();
    }
}

function spawnWave() {
    const count = 4 + Math.floor(wave.value * 1.6);
    for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = 500 + Math.random() * 400;
        enemies.push({
            x: player.x + Math.cos(a) * d,
            y: player.y + Math.sin(a) * d,
            hp: 35 + wave.value * 13,
            maxHp: 35 + wave.value * 13,
            icon: '🐺',
            angle: 0,
            lastHurt: 0
        });
    }
}