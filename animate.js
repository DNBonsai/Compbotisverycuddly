window.particles = window.particles || [];

const COLORS = ["#00ffcc", "#ffffff", "#66ccff"];

function spawnParticle() {
    window.particles.push({
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 10,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 1.5 + 0.5,
        alpha: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
}

function animate() {

    // Robot drag logic
    if (window.dragging) {

        let x = window.mouseX - window.offsetX;
        let y = window.mouseY - window.offsetY;

        const pad = 10;
        const size = 100;

        x = Math.max(pad, Math.min(window.innerWidth - size - pad, x));
        y = Math.max(pad, Math.min(window.innerHeight - size - pad, y));

        window.robot.style.left = x + "px";
        window.robot.style.top = y + "px";
    }

    // -------------------------
    // PIXEL PARTICLE SYSTEM
    // -------------------------

    const ctx = window.pixelCtx;

    if (ctx) {

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (window.particles.length < 80) {
            spawnParticle();
        }

        for (let i = window.particles.length - 1; i >= 0; i--) {

            const p = window.particles[i];

            p.y -= p.speed;
            p.x += Math.sin(p.y * 0.01) * 0.5;
            p.alpha -= 0.005;

            if (p.alpha <= 0) {
                window.particles.splice(i, 1);
                continue;
            }

            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        ctx.globalAlpha = 1;
    }

    requestAnimationFrame(animate);
}

animate();