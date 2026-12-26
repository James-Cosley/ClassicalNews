/* Caiman /admin 500 Interactive Labs Engine */
(function() {
    const CATEGORIES = [
        { id: "archive", label: "Physics & Motion", count: 100, colors: ["#f43f5e", "#fb7185"] },
        { id: "visual", label: "Visualizers & Art", count: 100, colors: ["#8b5cf6", "#a78bfa"] },
        { id: "synth",  label: "Sound & Synths",    count: 100, colors: ["#06b6d4", "#22d3ee"] },
        { id: "puzzle", label: "Brain & Reflex",    count: 100, colors: ["#10b981", "#34d399"] },
        { id: "stem",   label: "STEM & Simulators", count: 100, colors: ["#f59e0b", "#fbbf24"] }
    ];

    const SUBTYPES = {
        archive: ["Neon Dodger", "Brick Breaker", "Space Defender", "Orbit Hopper", "Meteor Blaster", "Tunnel Dash", "Gravity Lander", "Paddle Rally", "Star Collector", "Laser Dodge"],
        visual: ["Particle Well", "Kaleidoscope", "Matrix Rain", "Fractal Bloom", "Firework Show", "Boids Swarm", "Warp Starfield", "Spirograph", "Wave Interference", "Life Automaton"],
        synth:  ["Chiptune Pad", "Beat Sequencer", "Mouse Theremin", "Chord Synth", "Retro FX Lab", "Pulse Arpeggio", "Harmonic Bell", "Bassline Loop", "Drone Space", "Rhythm Grid"],
        puzzle: ["Reflex Timer", "Aim Targets", "Memory Flash", "Lights Out", "Hue Matcher", "Math Sprint", "Pattern Lock", "Quick Clicker", "Sequence Recall", "Grid Flip"],
        stem:   ["Orbit Sim", "Sort Visualizer", "Prime Spiral", "Pendulum Wave", "Vector Field", "Probability Dice", "Wave Optics", "Binary Lab", "Golden Ratio", "Chaos Attractor"]
    };

    function makeThumbDataUrl(cat, idx, title) {
        const svg = `<svg xmlns="http://w3.org" width="320" height="200" viewBox="0 0 320 200">
            <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#0d1117"/><stop offset="100%" stop-color="${cat.colors[0]}"/>
            </linearGradient></defs>
            <rect width="320" height="200" fill="url(#g)"/>
            <circle cx="${60 + (idx * 37) % 200}" cy="${40 + (idx * 29) % 120}" r="${22 + (idx % 25)}" fill="${cat.colors[1]}" fill-opacity="0.35"/>
            <rect x="18" y="18" width="284" height="164" rx="8" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
            <text x="160" y="96" fill="#ffffff" font-family="system-ui,sans-serif" font-size="16" font-weight="800" text-anchor="middle">${title}</text>
            <text x="160" y="122" fill="rgba(255,255,255,0.8)" font-family="monospace" font-size="12" text-anchor="middle">${cat.label.toUpperCase()} #${idx + 1}</text>
        </svg>`;
        return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
    }

    const LAB_ITEMS = [];
    let globalCounter = 0;
    CATEGORIES.forEach(function(cat) {
        const subs = SUBTYPES[cat.id];
        for (let i = 0; i < cat.count; i++) {
            const sub = subs[i % subs.length];
            const variant = Math.floor(i / subs.length) + 1;
            const title = sub + " v" + variant;
            const seed = globalCounter + 1;
            LAB_ITEMS.push({
                name: title,
                url: "lab://" + cat.id + "/" + seed + "?mode=" + encodeURIComponent(sub) + "&v=" + variant,
                thumb: makeThumbDataUrl(cat, i, title),
                labMeta: { cat: cat.id, sub: sub, variant: variant, seed: seed, colors: cat.colors }
            });
            globalCounter++;
        }
    });

    window.CAHS_500_LABS = LAB_ITEMS;

    // Interactive Built-In Canvas / Synth / Puzzle Runner for lab:// URLs
    let activeAnim = null;
    window.launchBuiltInLab = function(item) {
        const box = document.getElementById("game-box");
        const frame = document.getElementById("game-frame");
        if (!box) return;
        if (activeAnim) { cancelAnimationFrame(activeAnim); activeAnim = null; }
        if (frame) { frame.src = "about:blank"; frame.style.display = "none"; }

        let host = document.getElementById("cahs-lab-stage");
        if (!host) {
            host = document.createElement("div");
            host.id = "cahs-lab-stage";
            host.style.cssText = "width:100%;height:100%;background:#06090f;color:#e6edf3;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;font-family:system-ui,sans-serif;";
            box.appendChild(host);
        }
        host.style.display = "flex";
        const meta = item.labMeta;
        const speedMult = 1 + (meta.variant * 0.14);
        const hue = (meta.seed * 37) % 360;

        host.innerHTML =
            '<div style="position:absolute;top:10px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;z-index:5;">' +
            '<span style="font-weight:800;font-size:0.9rem;color:hsl(' + hue + ',85%,68%);">' + item.name + ' (' + meta.cat.toUpperCase() + ')</span>' +
            '<span id="lab-hud-score" style="font-family:monospace;font-size:0.95rem;background:rgba(255,255,255,0.08);padding:4px 10px;border-radius:4px;">Score: 0</span>' +
            '</div>' +
            '<canvas id="lab-canvas" width="760" height="440" style="max-width:96%;max-height:82%;background:#090d16;border:1px solid #30363d;border-radius:6px;cursor:crosshair;"></canvas>' +
            '<div id="lab-hint" style="margin-top:8px;font-size:0.8rem;color:#8b949e;">Move mouse or click inside canvas to interact!</div>';

        const cvs = document.getElementById("lab-canvas");
        const ctx = cvs.getContext("2d");
        const scoreEl = document.getElementById("lab-hud-score");
        let score = 0, mx = 380, my = 220, clicking = false;
        cvs.addEventListener("mousemove", function(e) {
            const r = cvs.getBoundingClientRect();
            mx = (e.clientX - r.left) * (cvs.width / r.width);
            my = (e.clientY - r.top) * (cvs.height / r.height);
        });
        cvs.addEventListener("mousedown", function() {
            clicking = true;
            score += 10;
            if (scoreEl) scoreEl.textContent = "Score: " + score;
            if (meta.cat === "synth" && !window.adminMuted) {
                try {
                    const ac = new (window.AudioContext || window.webkitAudioContext)();
                    const osc = ac.createOscillator();
                    const gain = ac.createGain();
                    osc.type = ["sine", "triangle", "square", "sawtooth"][meta.seed % 4];
                    osc.frequency.value = 180 + (mx % 520);
                    gain.gain.setValueAtTime(0.12, ac.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.35);
                    osc.connect(gain); gain.connect(ac.destination);
                    osc.start(); osc.stop(ac.currentTime + 0.36);
                } catch (err) {}
            }
        });
        cvs.addEventListener("mouseup", function() { clicking = false; });

        const entities = Array.from({ length: 18 + (meta.variant * 3) }, function(_, k) {
            return {
                x: (k * 73) % 740 + 10,
                y: (k * 47) % 420 + 10,
                vx: ((k % 5) - 2 || 1.5) * speedMult,
                vy: (((k + 2) % 5) - 2 || -1.5) * speedMult,
                r: 8 + (k % 12),
                c: "hsl(" + ((hue + k * 24) % 360) + ",80%,60%)"
            };
        });

        let tick = 0;
        function loop() {
            tick++;
            ctx.fillStyle = meta.cat === "visual" ? "rgba(9,13,22,0.16)" : "#090d16";
            ctx.fillRect(0, 0, cvs.width, cvs.height);

            // Player / Cursor node
            ctx.beginPath();
            ctx.arc(mx, my, clicking ? 22 : 14, 0, Math.PI * 2);
            ctx.fillStyle = "hsl(" + hue + ",90%,65%)";
            ctx.fill();

            entities.forEach(function(en) {
                if (meta.cat === "stem") {
                    const dx = mx - en.x, dy = my - en.y;
                    const dist = Math.max(25, Math.hypot(dx, dy));
                    en.vx += (dx / dist) * 0.18 * speedMult;
                    en.vy += (dy / dist) * 0.18 * speedMult;
                    en.vx *= 0.985; en.vy *= 0.985;
                }
                en.x += en.vx; en.y += en.vy;
                if (en.x < en.r || en.x > cvs.width - en.r) en.vx *= -1;
                if (en.y < en.r || en.y > cvs.height - en.r) en.vy *= -1;

                if (Math.hypot(en.x - mx, en.y - my) < en.r + 16) {
                    score += 1;
                    if (scoreEl) scoreEl.textContent = "Score: " + score;
                    if (meta.cat === "archive" || meta.cat === "puzzle") {
                        en.x = Math.random() * 700 + 30;
                        en.y = 20;
                    }
                }
                ctx.beginPath();
                ctx.arc(en.x, en.y, en.r, 0, Math.PI * 2);
                ctx.fillStyle = en.c;
                ctx.fill();
            });
            activeAnim = requestAnimationFrame(loop);
        }
        loop();
    };
})();
