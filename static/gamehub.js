(function () {
    const ENGINES = [
        { type: "snake", tag: "Arcade", themes: ["#22c55e", "#38bdf8", "#f59e0b", "#a855f7", "#ec4899"] },
        { type: "breakout", tag: "Arcade", themes: ["#f97316", "#06b6d4", "#eab308", "#8b5cf6", "#10b981"] },
        { type: "pong", tag: "Sports", themes: ["#60a5fa", "#34d399", "#fbbf24", "#f472b6", "#c084fc"] },
        { type: "flappy", tag: "Reflex", themes: ["#facc15", "#4ade80", "#38bdf8", "#fb7185", "#a78bfa"] },
        { type: "shooter", tag: "Action", themes: ["#ef4444", "#3b82f6", "#14b8a6", "#f59e0b", "#d946ef"] },
        { type: "2048", tag: "Puzzle", themes: ["#f59e0b", "#6366f1", "#10b981", "#ec4899", "#0ea5e9"] },
        { type: "minesweeper", tag: "Puzzle", themes: ["#94a3b8", "#38bdf8", "#4ade80", "#fbbf24", "#f87171"] },
        { type: "memory", tag: "Puzzle", themes: ["#a855f7", "#06b6d4", "#f97316", "#22c55e", "#eab308"] },
        { type: "whack", tag: "Reflex", themes: ["#ef4444", "#22c55e", "#3b82f6", "#eab308", "#ec4899"] },
        { type: "tictactoe", tag: "Classic", themes: ["#60a5fa", "#f43f5e", "#10b981", "#f59e0b", "#8b5cf6"] }
    ];

    const PREFIXES = [
        "Classic", "Neon", "Turbo", "Hyper", "Retro", "Shadow", "Cosmic", "Cyber", "Crystal", "Solar",
        "Midnight", "Quantum", "Pixel", "Ultra", "Blaze", "Frost", "Thunder", "Omega", "Nova", "Apex",
        "Emerald", "Crimson", "Golden", "Stealth", "Vortex"
    ];

    const BASE_TITLES = {
        snake: ["Snake", "Viper Run", "Serpent Dash", "Byte Worm", "Grid Crawler"],
        breakout: ["Breakout", "Brick Blaster", "Wall Smash", "Prism Breaker", "Block Buster"],
        pong: ["Pong", "Cyber Paddle", "Rally Pro", "Table Tennis", "Laser Pong"],
        flappy: ["Sky Hopper", "Jetpack Glide", "Wing Dash", "Cloud Flyer", "Tunnel Runner"],
        shooter: ["Star Defender", "Alien Swarm", "Galactic Patrol", "Meteor Storm", "Void Fighter"],
        "2048": ["2048", "Power Tiles", "Number Merge", "Double Up", "2048 Turbo"],
        minesweeper: ["Minesweeper", "Hazard Grid", "Bomb Squad", "Safe Step", "Mine Hunter"],
        memory: ["Memory Match", "Card Flip", "Mind Pairs", "Symbol Recall", "Brain Grid"],
        whack: ["Target Blitz", "Reflex Pop", "Quick Tap", "Speed Strike", "Mole Smash"],
        tictactoe: ["Tic-Tac-Toe", "Three-in-a-Row", "Grid Duel", "X & O Arena", "Tactics 3x3"]
    };

    function buildCatalog() {
        const list = [];
        let code = 1001;

        for (let i = 0; i < 250; i++) {
            const engineObj = ENGINES[i % ENGINES.length];
            const prefix = PREFIXES[Math.floor(i / ENGINES.length) % PREFIXES.length];
            const titlePool = BASE_TITLES[engineObj.type];
            const baseName = titlePool[i % titlePool.length];
            const speedTier = (i % 3) + 1; // 1 = Normal, 2 = Fast, 3 = Turbo
            const color = engineObj.themes[i % engineObj.themes.length];

            list.push({
                code: "#" + code++,
                id: "game-" + i,
                name: `${prefix} ${baseName}`,
                type: engineObj.type,
                tag: engineObj.tag,
                speed: speedTier,
                color: color
            });
        }

        try {
            const saved = JSON.parse(localStorage.getItem("classical_custom_games") || "[]");
            saved.forEach((g, idx) => {
                list.push({
                    code: "#" + (1251 + idx),
                    id: "custom-" + idx,
                    name: g.name,
                    type: g.type || "snake",
                    tag: "Custom",
                    speed: 2,
                    color: "#38bdf8"
                });
            });
        } catch (e) {}

        return list;
    }

    let CATALOG = buildCatalog();
    let activeLoop = null;
    let activeCleanup = null;
    let keyBuffer = "";
    let currentCategory = "All";

    function stopCurrentGame() {
        if (activeLoop) {
            clearInterval(activeLoop);
            activeLoop = null;
        }
        if (typeof activeCleanup === "function") {
            activeCleanup();
            activeCleanup = null;
        }
    }

    function createHubDOM() {
        if (document.getElementById("news-game-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "news-game-overlay";
        overlay.innerHTML = `
            <div class="gh-topbar">
                <div class="gh-title">Archive Reading Room &mdash; <span id="gh-count">${CATALOG.length}</span> Playable Games</div>
                <div class="gh-controls">
                    <select id="gh-cat" class="gh-search">
                        <option value="All">All Categories (${CATALOG.length})</option>
                        <option value="Arcade">Arcade</option>
                        <option value="Action">Action</option>
                        <option value="Puzzle">Puzzle</option>
                        <option value="Reflex">Reflex</option>
                        <option value="Sports">Sports</option>
                        <option value="Classic">Classic</option>
                        <option value="Custom">Custom</option>
                    </select>
                    <input type="text" id="gh-filter" class="gh-search" placeholder="Search 250+ games...">
                    <button type="button" id="gh-add-btn" class="gh-btn">+ Add Game</button>
                    <button type="button" id="gh-close" class="gh-btn danger">Esc / Close</button>
                </div>
            </div>
            <div class="gh-body">
                <div class="gh-sidebar" id="gh-list"></div>
                <div class="gh-stage" id="gh-stage"></div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById("gh-close").addEventListener("click", closeGameHub);
        document.getElementById("gh-filter").addEventListener("input", renderGameList);
        document.getElementById("gh-cat").addEventListener("change", function () {
            currentCategory = this.value;
            renderGameList();
        });
        document.getElementById("gh-add-btn").addEventListener("click", promptAddGame);

        renderGameList();
        launchGame(CATALOG[0]);
    }

    function promptAddGame() {
        const name = prompt("Enter a name for your new game:");
        if (!name || !name.trim()) return;
        const type = prompt(
            "Choose engine type (snake, breakout, pong, flappy, shooter, 2048, minesweeper, memory, whack, tictactoe):",
            "snake"
        );
        const validTypes = ENGINES.map(e => e.type);
        const chosen = validTypes.includes((type || "").trim().toLowerCase())
            ? type.trim().toLowerCase()
            : "snake";

        try {
            const saved = JSON.parse(localStorage.getItem("classical_custom_games") || "[]");
            saved.push({ name: name.trim(), type: chosen });
            localStorage.setItem("classical_custom_games", JSON.stringify(saved));
        } catch (e) {}

        CATALOG = buildCatalog();
        document.getElementById("gh-count").textContent = CATALOG.length;
        renderGameList();
        launchGame(CATALOG[CATALOG.length - 1]);
    }

    function renderGameList() {
        const list = document.getElementById("gh-list");
        const filterEl = document.getElementById("gh-filter");
        if (!list) return;

        const q = (filterEl ? filterEl.value : "").trim().toLowerCase();
        list.innerHTML = "";

        const filtered = CATALOG.filter(g => {
            const matchCat = currentCategory === "All" || g.tag === currentCategory;
            const matchText = !q || g.name.toLowerCase().includes(q) || g.code.includes(q) || g.tag.toLowerCase().includes(q);
            return matchCat && matchText;
        });

        filtered.forEach(game => {
            const item = document.createElement("div");
            item.className = "gh-game-item";
            item.dataset.id = game.id;
            item.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${game.name}</strong>
                    <span style="font-size:0.72rem;color:#9ca3af;">${game.code}</span>
                </div>
                <div style="font-size:0.76rem;color:${game.color};margin-top:2px;">
                    ${game.tag} &bull; Speed ${game.speed}x
                </div>
            `;
            item.addEventListener("click", () => launchGame(game));
            list.appendChild(item);
        });
    }

    function launchGame(game) {
        stopCurrentGame();
        document.querySelectorAll(".gh-game-item").forEach(el => {
            el.classList.toggle("active", el.dataset.id === game.id);
        });

        const stage = document.getElementById("gh-stage");
        if (!stage) return;

        const header = `
            <div style="text-align:center;margin-bottom:10px;">
                <span style="font-size:0.78rem;color:${game.color};text-transform:uppercase;letter-spacing:1px;">
                    ${game.code} &bull; ${game.tag} &bull; Speed ${game.speed}x
                </span>
                <h2 style="margin:4px 0;">${game.name}</h2>
            </div>
        `;

        switch (game.type) {
            case "snake":
                runSnake(stage, header, game);
                break;
            case "breakout":
                runBreakout(stage, header, game);
                break;
            case "pong":
                runPong(stage, header, game);
                break;
            case "flappy":
                runFlappy(stage, header, game);
                break;
            case "shooter":
                runShooter(stage, header, game);
                break;
            case "2048":
                run2048(stage, header, game);
                break;
            case "minesweeper":
                runMinesweeper(stage, header, game);
                break;
            case "memory":
                runMemory(stage, header, game);
                break;
            case "whack":
                runWhack(stage, header, game);
                break;
            default:
                runTicTacToe(stage, header, game);
        }
    }

    // 1. SNAKE
    function runSnake(stage, header, game) {
        stage.innerHTML = `${header}<div id="g-score" style="margin-bottom:8px;">Use Arrow Keys &bull; Score: 0</div><canvas id="g-cv" class="gh-canvas" width="400" height="400"></canvas>`;
        const cv = document.getElementById("g-cv");
        const ctx = cv.getContext("2d");
        const box = 20;
        let snake = [{ x: 200, y: 200 }];
        let dx = box, dy = 0;
        let food = { x: 100, y: 100 };
        let score = 0;

        function onKey(e) {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
            if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -box; }
            else if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = box; }
            else if (e.key === "ArrowLeft" && dx === 0) { dx = -box; dy = 0; }
            else if (e.key === "ArrowRight" && dx === 0) { dx = box; dy = 0; }
        }
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);

        const intervalMs = Math.max(55, 130 - game.speed * 22);
        activeLoop = setInterval(() => {
            const head = { x: snake[0].x + dx, y: snake[0].y + dy };
            if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400 || snake.some(s => s.x === head.x && s.y === head.y)) {
                snake = [{ x: 200, y: 200 }];
                dx = box; dy = 0; score = 0;
                document.getElementById("g-score").textContent = "Crashed! Score reset to 0";
                return;
            }
            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score += 10 * game.speed;
                document.getElementById("g-score").textContent = "Score: " + score;
                food = { x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box };
            } else {
                snake.pop();
            }
            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 400, 400);
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(food.x, food.y, box - 2, box - 2);
            ctx.fillStyle = game.color;
            snake.forEach(s => ctx.fillRect(s.x, s.y, box - 2, box - 2));
        }, intervalMs);
    }

    // 2. BREAKOUT
    function runBreakout(stage, header, game) {
        stage.innerHTML = `${header}<div id="g-score" style="margin-bottom:8px;">Left / Right Arrows &bull; Score: 0</div><canvas id="g-cv" class="gh-canvas" width="420" height="360"></canvas>`;
        const cv = document.getElementById("g-cv");
        const ctx = cv.getContext("2d");
        let paddleX = 170, left = false, right = false;
        let ballX = 210, ballY = 260;
        let vx = 2.5 + game.speed * 0.7, vy = -(2.5 + game.speed * 0.7);
        let score = 0;

        const rows = 3 + (game.speed % 3);
        const cols = 7;
        const bricks = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                bricks.push({ x: 15 + c * 56, y: 25 + r * 22, alive: true });
            }
        }

        function down(e) {
            if (e.key === "ArrowLeft") left = true;
            if (e.key === "ArrowRight") right = true;
        }
        function up(e) {
            if (e.key === "ArrowLeft") left = false;
            if (e.key === "ArrowRight") right = false;
        }
        window.addEventListener("keydown", down);
        window.addEventListener("keyup", up);
        activeCleanup = () => {
            window.removeEventListener("keydown", down);
            window.removeEventListener("keyup", up);
        };

        activeLoop = setInterval(() => {
            if (left && paddleX > 0) paddleX -= 6;
            if (right && paddleX < 340) paddleX += 6;

            ballX += vx;
            ballY += vy;
            if (ballX < 6 || ballX > 414) vx = -vx;
            if (ballY < 6) vy = -vy;

            if (ballY > 332 && ballY < 344 && ballX > paddleX && ballX < paddleX + 80) {
                vy = -Math.abs(vy);
            }

            if (ballY > 360) {
                ballX = 210; ballY = 260; vy = -Math.abs(vy); score = 0;
                document.getElementById("g-score").textContent = "Missed! Score: 0";
            }

            bricks.forEach(b => {
                if (b.alive && ballX > b.x && ballX < b.x + 50 && ballY > b.y && ballY < b.y + 16) {
                    b.alive = false;
                    vy = -vy;
                    score += 10;
                    document.getElementById("g-score").textContent = "Score: " + score;
                }
            });

            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 420, 360);
            ctx.fillStyle = game.color;
            bricks.forEach(b => { if (b.alive) ctx.fillRect(b.x, b.y, 50, 16); });
            ctx.fillStyle = "#fff";
            ctx.fillRect(paddleX, 336, 80, 10);
            ctx.beginPath();
            ctx.arc(ballX, ballY, 6, 0, Math.PI * 2);
            ctx.fill();
        }, 16);
    }

    // 3. PONG
    function runPong(stage, header, game) {
        stage.innerHTML = `${header}<div id="g-score" style="margin-bottom:8px;">Up / Down Arrows &bull; You 0 : 0 CPU</div><canvas id="g-cv" class="gh-canvas" width="440" height="320"></canvas>`;
        const cv = document.getElementById("g-cv");
        const ctx = cv.getContext("2d");
        let py = 125, cy = 125, up = false, down = false;
        let bx = 220, by = 160, vx = 3 + game.speed, vy = 2.5;
        let pScore = 0, cScore = 0;

        function kd(e) {
            if (["ArrowUp", "ArrowDown"].includes(e.key)) e.preventDefault();
            if (e.key === "ArrowUp") up = true;
            if (e.key === "ArrowDown") down = true;
        }
        function ku(e) {
            if (e.key === "ArrowUp") up = false;
            if (e.key === "ArrowDown") down = false;
        }
        window.addEventListener("keydown", kd);
        window.addEventListener("keyup", ku);
        activeCleanup = () => {
            window.removeEventListener("keydown", kd);
            window.removeEventListener("keyup", ku);
        };

        activeLoop = setInterval(() => {
            if (up && py > 0) py -= 5;
            if (down && py < 250) py += 5;

            const aiSpeed = 2 + game.speed * 0.9;
            if (cy + 35 < by) cy += aiSpeed;
            else if (cy + 35 > by) cy -= aiSpeed;

            bx += vx; by += vy;
            if (by < 6 || by > 314) vy = -vy;

            if (bx < 22 && by > py && by < py + 70) vx = Math.abs(vx);
            if (bx > 418 && by > cy && by < cy + 70) vx = -Math.abs(vx);

            if (bx < 0) { cScore++; bx = 220; by = 160; vx = Math.abs(vx); }
            if (bx > 440) { pScore++; bx = 220; by = 160; vx = -Math.abs(vx); }
            document.getElementById("g-score").textContent = `You ${pScore} : ${cScore} CPU`;

            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 440, 320);
            ctx.fillStyle = game.color;
            ctx.fillRect(10, py, 10, 70);
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(420, cy, 10, 70);
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.arc(bx, by, 6, 0, Math.PI * 2);
            ctx.fill();
        }, 16);
    }

    // 4. FLAPPY FLYER
    function runFlappy(stage, header, game) {
        stage.innerHTML = `${header}<div id="g-score" style="margin-bottom:8px;">Click or Press Space to Flap &bull; Score: 0</div><canvas id="g-cv" class="gh-canvas" width="400" height="360"></canvas>`;
        const cv = document.getElementById("g-cv");
        const ctx = cv.getContext("2d");
        let y = 160, vy = 0, pipeX = 400, gapY = 120, score = 0;

        function flap() { vy = -6.2; }
        function onKey(e) { if (e.code === "Space") { e.preventDefault(); flap(); } }
        cv.addEventListener("click", flap);
        window.addEventListener("keydown", onKey);
        activeCleanup = () => {
            cv.removeEventListener("click", flap);
            window.removeEventListener("keydown", onKey);
        };

        activeLoop = setInterval(() => {
            vy += 0.35;
            y += vy;
            pipeX -= 2.4 + game.speed * 0.6;

            if (pipeX < -50) {
                pipeX = 400;
                gapY = 60 + Math.random() * 160;
                score++;
                document.getElementById("g-score").textContent = "Score: " + score;
            }

            const hitPipe = pipeX < 95 && pipeX + 50 > 65 && (y < gapY || y + 20 > gapY + 105);
            if (y < 0 || y > 340 || hitPipe) {
                y = 160; vy = 0; pipeX = 400; score = 0;
                document.getElementById("g-score").textContent = "Bonk! Score: 0";
            }

            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 400, 360);
            ctx.fillStyle = "#22c55e";
            ctx.fillRect(pipeX, 0, 50, gapY);
            ctx.fillRect(pipeX, gapY + 105, 50, 360);
            ctx.fillStyle = game.color;
            ctx.fillRect(65, y, 24, 20);
        }, 16);
    }

    // 5. SPACE SHOOTER
    function runShooter(stage, header, game) {
        stage.innerHTML = `${header}<div id="g-score" style="margin-bottom:8px;">Arrows Move &bull; Space Shoots &bull; Score: 0</div><canvas id="g-cv" class="gh-canvas" width="400" height="380"></canvas>`;
        const cv = document.getElementById("g-cv");
        const ctx = cv.getContext("2d");
        let shipX = 185, left = false, right = false, score = 0;
        let bullets = [], enemies = [];

        function kd(e) {
            if (["ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
            if (e.code === "ArrowLeft") left = true;
            if (e.code === "ArrowRight") right = true;
            if (e.code === "Space") bullets.push({ x: shipX + 13, y: 340 });
        }
        function ku(e) {
            if (e.code === "ArrowLeft") left = false;
            if (e.code === "ArrowRight") right = false;
        }
        window.addEventListener("keydown", kd);
        window.addEventListener("keyup", ku);
        activeCleanup = () => {
            window.removeEventListener("keydown", kd);
            window.removeEventListener("keyup", ku);
        };

        let tick = 0;
        activeLoop = setInterval(() => {
            tick++;
            if (left && shipX > 0) shipX -= 5;
            if (right && shipX < 370) shipX += 5;

            if (tick % Math.max(22, 55 - game.speed * 10) === 0) {
                enemies.push({ x: Math.random() * 370, y: -20 });
            }

            bullets.forEach(b => b.y -= 7);
            bullets = bullets.filter(b => b.y > -10);

            enemies.forEach(en => en.y += 1.6 + game.speed * 0.5);

            enemies.forEach(en => {
                bullets.forEach(b => {
                    if (b.x > en.x && b.x < en.x + 26 && b.y > en.y && b.y < en.y + 22) {
                        en.dead = true;
                        b.y = -50;
                        score += 15;
                        document.getElementById("g-score").textContent = "Score: " + score;
                    }
                });
                if (en.y > 360) {
                    en.dead = true;
                    score = Math.max(0, score - 10);
                    document.getElementById("g-score").textContent = "Score: " + score;
                }
            });
            enemies = enemies.filter(en => !en.dead);

            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 400, 380);
            ctx.fillStyle = game.color;
            ctx.fillRect(shipX, 345, 30, 18);
            ctx.fillStyle = "#facc15";
            bullets.forEach(b => ctx.fillRect(b.x, b.y, 4, 10));
            ctx.fillStyle = "#ef4444";
            enemies.forEach(en => ctx.fillRect(en.x, en.y, 26, 22));
        }, 16);
    }

    // 6. 2048
    function run2048(stage, header, game) {
        let board = [[2, 0, 0, 0], [0, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
        stage.innerHTML = `${header}<div style="margin-bottom:8px;">Use Arrow Keys to Merge Tiles</div><div id="g-2048" style="display:grid;grid-template-columns:repeat(4,72px);gap:8px;background:#1f2430;padding:10px;border-radius:8px;"></div>`;

        function draw() {
            const grid = document.getElementById("g-2048");
            if (!grid) return;
            grid.innerHTML = "";
            board.flat().forEach(v => {
                const d = document.createElement("div");
                d.style.cssText = `height:72px;display:flex;align-items:center;justify-content:center;background:${v ? game.color : "#2d3446"};color:${v ? "#0f172a" : "#fff"};border-radius:6px;font-weight:bold;font-size:1.3rem;`;
                d.textContent = v || "";
                grid.appendChild(d);
            });
        }
        function slide(row) {
            const a = row.filter(Boolean);
            for (let i = 0; i < a.length - 1; i++) {
                if (a[i] === a[i + 1]) { a[i] *= 2; a[i + 1] = 0; }
            }
            const c = a.filter(Boolean);
            while (c.length < 4) c.push(0);
            return c;
        }
        function spawn() {
            const empty = [];
            board.forEach((r, ri) => r.forEach((v, ci) => { if (!v) empty.push([ri, ci]); }));
            if (empty.length) {
                const [r, c] = empty[Math.floor(Math.random() * empty.length)];
                board[r][c] = Math.random() < 0.9 ? 2 : 4;
            }
        }
        function onKey(e) {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) e.preventDefault();
            const prev = JSON.stringify(board);
            if (e.key === "ArrowLeft") board = board.map(slide);
            else if (e.key === "ArrowRight") board = board.map(r => slide(r.slice().reverse()).reverse());
            else if (e.key === "ArrowUp") {
                for (let c = 0; c < 4; c++) {
                    const col = slide([board[0][c], board[1][c], board[2][c], board[3][c]]);
                    for (let r = 0; r < 4; r++) board[r][c] = col[r];
                }
            } else if (e.key === "ArrowDown") {
                for (let c = 0; c < 4; c++) {
                    const col = slide([board[3][c], board[2][c], board[1][c], board[0][c]]).reverse();
                    for (let r = 0; r < 4; r++) board[r][c] = col[r];
                }
            }
            if (JSON.stringify(board) !== prev) { spawn(); draw(); }
        }
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);
        draw();
    }

    // 7. MINESWEEPER
    function runMinesweeper(stage, header, game) {
        const size = 8;
        const mineCount = 8 + game.speed * 2;
        const mines = new Set();
        while (mines.size < mineCount) mines.add(Math.floor(Math.random() * size * size));

        stage.innerHTML = `${header}<div id="g-ms" style="margin-bottom:8px;">Clear all safe tiles (${mineCount} mines)</div><div id="ms-grid" style="display:grid;grid-template-columns:repeat(8,38px);gap:4px;"></div>`;
        const grid = document.getElementById("ms-grid");
        let revealed = 0;

        for (let i = 0; i < size * size; i++) {
            const btn = document.createElement("button");
            btn.className = "gh-btn";
            btn.style.cssText = "height:38px;padding:0;font-weight:bold;";
            btn.addEventListener("click", () => {
                if (btn.disabled) return;
                btn.disabled = true;
                if (mines.has(i)) {
                    btn.textContent = "💣";
                    btn.style.background = "#991b1b";
                    document.getElementById("g-ms").textContent = "Boom! Hit a mine.";
                    grid.querySelectorAll("button").forEach(b => b.disabled = true);
                } else {
                    const r = Math.floor(i / size), c = i % size;
                    let count = 0;
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            const nr = r + dr, nc = c + dc;
                            if (nr >= 0 && nr < size && nc >= 0 && nc < size && mines.has(nr * size + nc)) count++;
                        }
                    }
                    btn.textContent = count || "";
                    btn.style.background = game.color;
                    btn.style.color = "#0f172a";
                    revealed++;
                    if (revealed === size * size - mineCount) {
                        document.getElementById("g-ms").textContent = "Board Cleared! You Win!";
                    }
                }
            });
            grid.appendChild(btn);
        }
    }

    // 8. MEMORY MATCH
    function runMemory(stage, header, game) {
        const icons = ["🚀", "🎯", "🎲", "🏆", "⚡", "🔥", "💎", "🎵"];
        const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
        let first = null, lock = false, matches = 0;

        stage.innerHTML = `${header}<div id="g-mem" style="margin-bottom:8px;">Find all 8 pairs!</div><div id="mem-grid" style="display:grid;grid-template-columns:repeat(4,72px);gap:8px;"></div>`;
        const grid = document.getElementById("mem-grid");

        deck.forEach(sym => {
            const card = document.createElement("button");
            card.className = "gh-btn";
            card.style.cssText = "height:72px;font-size:1.7rem;";
            card.textContent = "?";
            card.addEventListener("click", () => {
                if (lock || card.dataset.open) return;
                card.textContent = sym;
                card.dataset.open = "1";
                card.style.background = game.color;
                card.style.color = "#0f172a";

                if (!first) {
                    first = { card, sym };
                } else {
                    if (first.sym === sym) {
                        matches++;
                        first = null;
                        if (matches === 8) document.getElementById("g-mem").textContent = "All Pairs Matched!";
                    } else {
                        lock = true;
                        const prev = first;
                        first = null;
                        setTimeout(() => {
                            card.textContent = "?";
                            prev.card.textContent = "?";
                            delete card.dataset.open;
                            delete prev.card.dataset.open;
                            card.style.background = "";
                            prev.card.style.background = "";
                            card.style.color = "#fff";
                            prev.card.style.color = "#fff";
                            lock = false;
                        }, 650);
                    }
                }
            });
            grid.appendChild(card);
        });
    }

    // 9. WHACK-A-MOLE / TARGET BLITZ
    function runWhack(stage, header, game) {
        let score = 0, timeLeft = 15, activeIdx = -1;
        stage.innerHTML = `${header}<div id="g-whack" style="margin-bottom:8px;">Time: 15s &bull; Score: 0</div><div id="whack-grid" style="display:grid;grid-template-columns:repeat(3,85px);gap:8px;"></div>`;
        const grid = document.getElementById("whack-grid");
        const cells = [];

        for (let i = 0; i < 9; i++) {
            const btn = document.createElement("button");
            btn.className = "gh-btn";
            btn.style.cssText = "height:85px;font-size:1.6rem;";
            btn.addEventListener("click", () => {
                if (i === activeIdx && timeLeft > 0) {
                    score += 10;
                    activeIdx = -1;
                    btn.textContent = "";
                    btn.style.background = "";
                    document.getElementById("g-whack").textContent = `Time: ${timeLeft}s • Score: ${score}`;
                }
            });
            cells.push(btn);
            grid.appendChild(btn);
        }

        const hopMs = Math.max(420, 900 - game.speed * 150);
        const hopper = setInterval(() => {
            cells.forEach(c => { c.textContent = ""; c.style.background = ""; });
            activeIdx = Math.floor(Math.random() * 9);
            cells[activeIdx].textContent = "🎯";
            cells[activeIdx].style.background = game.color;
        }, hopMs);

        activeLoop = setInterval(() => {
            timeLeft--;
            document.getElementById("g-whack").textContent = `Time: ${timeLeft}s • Score: ${score}`;
            if (timeLeft <= 0) {
                clearInterval(hopper);
                stopCurrentGame();
                cells.forEach(c => { c.textContent = ""; c.style.background = ""; c.disabled = true; });
                document.getElementById("g-whack").textContent = `Time's Up! Final Score: ${score}`;
            }
        }, 1000);

        activeCleanup = () => clearInterval(hopper);
    }

    // 10. TIC-TAC-TOE
    function runTicTacToe(stage, header, game) {
        const cells = Array(9).fill("");
        let turn = "X";
        stage.innerHTML = `${header}<div id="g-ttt" style="margin-bottom:8px;">Turn: X</div><div id="ttt-grid" style="display:grid;grid-template-columns:repeat(3,85px);gap:8px;"></div>`;
        const grid = document.getElementById("ttt-grid");
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

        cells.forEach((_, idx) => {
            const btn = document.createElement("button");
            btn.className = "gh-btn";
            btn.style.cssText = "height:85px;font-size:1.8rem;";
            btn.addEventListener("click", () => {
                if (cells[idx]) return;
                cells[idx] = turn;
                btn.textContent = turn;
                btn.style.color = turn === "X" ? game.color : "#f87171";
                if (wins.some(w => w.every(i => cells[i] === turn))) {
                    document.getElementById("g-ttt").textContent = turn + " Wins!";
                    grid.querySelectorAll("button").forEach(b => b.disabled = true);
                } else if (cells.every(Boolean)) {
                    document.getElementById("g-ttt").textContent = "Draw Game!";
                } else {
                    turn = turn === "X" ? "O" : "X";
                    document.getElementById("g-ttt").textContent = "Turn: " + turn;
                }
            });
            grid.appendChild(btn);
        });
    }

    function openGameHub() {
        createHubDOM();
        const overlay = document.getElementById("news-game-overlay");
        if (overlay) overlay.classList.add("open");
    }

    function closeGameHub() {
        stopCurrentGame();
        const overlay = document.getElementById("news-game-overlay");
        if (overlay) overlay.classList.remove("open");
    }

    window.openGameHub = openGameHub;
    window.closeGameHub = closeGameHub;

    document.addEventListener("DOMContentLoaded", function () {
        const searchForm = document.getElementById("archive-search-form");
        const searchInput = document.getElementById("archive-search-input");

        if (searchInput && searchForm) {
            searchInput.addEventListener("input", function () {
                if (this.value.trim().toLowerCase() === "play") {
                    this.value = "";
                    this.blur();
                    openGameHub();
                }
            });

            searchForm.addEventListener("submit", function (e) {
                if (searchInput.value.trim().toLowerCase() === "play") {
                    e.preventDefault();
                    searchInput.value = "";
                    searchInput.blur();
                    openGameHub();
                }
            });
        }

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                closeGameHub();
                return;
            }
            const tag = (e.target && e.target.tagName) || "";
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

            if (e.key.length === 1) {
                keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-4);
                if (keyBuffer === "play") {
                    keyBuffer = "";
                    openGameHub();
                }
            }
        });
    });
})();
