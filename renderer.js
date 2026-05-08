// renderer.js
import { player, enemies, worldObjects, camera, touch } from './state.js';
import { SCALES } from './config.js';

export function drawEntity(ctx, icon, x, y, angle, size, hurt = 0, bob = 0) {
    ctx.save();
    ctx.translate(x, y + Math.sin(bob || 0) * 4);
    ctx.rotate(angle - Math.PI / 2);
    
    if (hurt > 0) {
        ctx.filter = 'brightness(2.2) saturate(2.5) hue-rotate(-30deg)';
    }
    
    ctx.font = `${size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(icon, 0, 0);
    ctx.restore();
}

export function drawAll(ctx, canvas) {
    ctx.fillStyle = '#0f2b0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const zoom = touch.currentZoom || 0.75;
    camera.x = player.x - (canvas.width / 2) / zoom;
    camera.y = player.y - (canvas.height / 2) / zoom;

    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(-camera.x, -camera.y);

    // Сортировка по Y для корректного наложения
    const entities = [
        ...worldObjects.map(o => ({ type: 'object', y: o.y, data: o })),
        ...enemies.map(e => ({ type: 'enemy', y: e.y, data: e })),
        { type: 'player', y: player.y, data: player }
    ].sort((a, b) => a.y - b.y);

    entities.forEach(ent => {
        const d = ent.data;

        if (ent.type === 'object') {
            ctx.font = `${d.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(d.icon, d.x, d.y);
        } 
        else if (ent.type === 'enemy') {
            drawEntity(ctx, d.icon, d.x, d.y, d.angle, SCALES.enemy, d.lastHurt || 0);
            
            // HP bar
            const hpWidth = 38;
            ctx.fillStyle = '#000';
            ctx.fillRect(d.x - hpWidth/2, d.y - 48, hpWidth, 5);
            ctx.fillStyle = '#ff4444';
            ctx.fillRect(d.x - hpWidth/2, d.y - 48, hpWidth * (d.hp / d.maxHp), 5);
        } 
        else { // player
            drawEntity(ctx, d.head, d.x, d.y, d.angle, SCALES.player, d.lastHurt || 0, d.bob);

            // HP bar игрока
            ctx.fillStyle = '#000';
            ctx.fillRect(d.x - 30, d.y - 58, 60, 7);
            ctx.fillStyle = '#00ff88';
            ctx.fillRect(d.x - 30, d.y - 58, 60 * (d.hp / d.maxHp), 7);

            // Атака
            if (d.isAttacking) {
                ctx.save();
                ctx.translate(d.x, d.y);
                ctx.rotate(d.angle + d.atkPhase - Math.PI / 2);
                ctx.font = '58px serif';
                ctx.fillText('🗡️', 0, 55);
                ctx.restore();
            }

            // Блок
            if (d.isBlocking) {
                ctx.save();
                ctx.translate(d.x, d.y);
                ctx.rotate(d.angle - Math.PI / 2);
                ctx.font = '48px serif';
                ctx.fillText('🛡️', 0, 48);
                ctx.restore();
            }
        }
    });

    ctx.restore();
}