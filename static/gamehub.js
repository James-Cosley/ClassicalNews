(function () {
    // =========================================================================
    // 135 GAMES CATALOG WITH 4-DIGIT CALCSOLVER CODES (1001 - 1135)
    // =========================================================================
    const PAPAS_LIST = [
        { name: "Papa's Pizzeria", dish: "Pizza", base: "Crispy Dough + Marinara", toppings: ["Pepperoni", "Mushrooms", "Olives", "Extra Cheese", "Basil"], cook: "Bake in Oven" },
        { name: "Papa's Burgeria", dish: "Burger", base: "Toasted Brioche Bun", toppings: ["Beef Patty", "Cheddar", "Lettuce", "Tomato", "Pickles"], cook: "Flip on Grill" },
        { name: "Papa's Taco Mia", dish: "Taco", base: "Crunchy Corn Shell", toppings: ["Seasoned Beef", "Salsa", "Guacamole", "Cheese", "Sour Cream"], cook: "Skillet Sear" },
        { name: "Papa's Freezeria", dish: "Sundae", base: "Vanilla Soft Serve", toppings: ["Strawberry Syrup", "Choc Chips", "Whipped Cream", "Cherry", "Nuts"], cook: "Blend Cup" },
        { name: "Papa's Pancakeria", dish: "Pancakes", base: "Buttermilk Stack", toppings: ["Maple Syrup", "Butter", "Blueberries", "Banana", "Whipped Cream"], cook: "Griddle Flip" },
        { name: "Papa's Wingeria", dish: "Wings", base: "Crispy Chicken Wings", toppings: ["Buffalo Sauce", "Honey BBQ", "Ranch", "Celery", "Sesame"], cook: "Deep Fry" },
        { name: "Papa's Hot Doggeria", dish: "Hot Dog", base: "Stadium Bun", toppings: ["Grilled Frank", "Mustard", "Relish", "Chili", "Onions"], cook: "Roller Grill" },
        { name: "Papa's Cupcakeria", dish: "Cupcakes", base: "Golden Batter", toppings: ["Vanilla Frosting", "Sprinkles", "Choc Drizzle", "Cherry", "Sugar Star"], cook: "Bake Tray" },
        { name: "Papa's Pastaria", dish: "Pasta", base: "Al Dente Penne", toppings: ["Alfredo", "Marinara", "Meatballs", "Parmesan", "Garlic Bread"], cook: "Boil Pot" },
        { name: "Papa's Donuteria", dish: "Donuts", base: "Yeast Ring", toppings: ["Pink Glaze", "Choc Icing", "Sprinkles", "Custard", "Powdered Sugar"], cook: "Fry & Flip" },
        { name: "Papa's Cheeseria", dish: "Grilled Cheese", base: "Sourdough Slices", toppings: ["Cheddar", "Swiss", "Bacon", "Tomato", "Pickle Spear"], cook: "Press Griddle" },
        { name: "Papa's Bakeria", dish: "Pie", base: "Butter Crust", toppings: ["Apple Filling", "Cherry Filling", "Lattice Top", "Whipped Cream", "Cinnamon"], cook: "Bake Pie" },
        { name: "Papa's Sushiria", dish: "Sushi Roll", base: "Nori & Rice", toppings: ["Salmon", "Avocado", "Cucumber", "Spicy Mayo", "Sesame"], cook: "Roll & Slice" },
        { name: "Papa's Scooperia", dish: "Cookie Sundae", base: "Warm Cookie", toppings: ["Mint Scoop", "Fudge", "Caramel", "Sprinkles", "Wafer"], cook: "Bake Cookie" },
        { name: "Papa's Mocharia", dish: "Cannoli & Latte", base: "Espresso & Milk", toppings: ["Mocha Syrup", "Foam", "Cinnamon", "Ricotta Shell", "Choc Chips"], cook: "Brew & Steam" },
        { name: "Papa's Cluckeria", dish: "Chicken Sandwich", base: "Potato Roll", toppings: ["Crispy Filet", "Spicy Mayo", "Pickles", "Coleslaw", "Pepper Jack"], cook: "Pressure Fry" }
    ];

    const ARCADE_TITLES = [
        ["Slope Runner", "runner", "#22c55e"],
        ["Tunnel Rush", "runner", "#38bdf8"],
        ["Geometry Dash", "flappy", "#facc15"],
        ["Subway Dash", "runner", "#f97316"],
        ["Crossy Road", "flappy", "#4ade80"],
        ["Drift Hunters", "runner", "#ef4444"],
        ["Moto X3M", "runner", "#f59e0b"],
        ["Retro Bowl", "pong", "#60a5fa"],
        ["Basketball Stars", "pong", "#fb923c"],
        ["Soccer Random", "pong", "#34d399"],
        ["1v1 Space Arena", "shooter", "#a855f7"],
        ["Rooftop Snipers", "shooter", "#f43f5e"],
        ["Galaxy Invaders", "shooter", "#38bdf8"],
        ["Asteroid Blaster", "shooter", "#eab308"],
        ["Brick Breaker Pro", "breakout", "#f97316"],
        ["Atari Breakout", "breakout", "#06b6d4"],
        ["Neon Arkanoid", "breakout", "#ec4899"],
        ["2048 Classic", "2048", "#f59e0b"],
        ["2048 Cupcakes", "2048", "#ec4899"],
        ["Google Snake", "snake", "#22c55e"],
        ["Slither Worm", "snake", "#a855f7"],
        ["Minesweeper", "minesweeper", "#94a3b8"],
        ["Memory Matrix", "memory", "#06b6d4"],
        ["Aim Trainer Blitz", "whack", "#ef4444"],
        ["Tic-Tac-Toe Pro", "tictactoe", "#60a5fa"]
    ];

    const CATALOG = [];
    // 1001: Multiplayer Among Us
    CATALOG.push({
        code: "1001",
        name: "Among Us: Starship Sabotage (Multiplayer)",
        cat: "Multiplayer",
        engine: "amongus",
        color: "#ef4444"
    });

    // 1002 - 1017: All 16 Papa's Gameria games
    PAPAS_LIST.forEach((p, idx) => {
        CATALOG.push({
            code: String(1002 + idx),
            name: p.name,
            cat: "Papa's Gameria",
            engine: "papas",
            papa: p,
            color: "#f97316"
        });
    });

    // 1018 - 1135: 118+ Browser Arcade, Runner, Puzzle & Action games
    const VARIANTS = ["", " 2", " Turbo", " Deluxe", " Remastered"];
    let nextCode = 1018;
    for (let v = 0; v < VARIANTS.length && nextCode <= 1135; v++) {
        for (let i = 0; i < ARCADE_TITLES.length && nextCode <= 1135; i++) {
            const [baseName, eng, col] = ARCADE_TITLES[i];
            CATALOG.push({
                code: String(nextCode++),
                name: baseName + VARIANTS[v],
                cat: eng === "2048" || eng === "minesweeper" || eng === "memory" ? "Puzzle" : "Arcade",
                engine: eng,
                speed: (v % 3) + 1,
                color: col
            });
        }
    }

    // =========================================================================
    // STATE
    // =========================================================================
    let codeMode = true;
    let view = "calc"; // "calc" | "grid" | "game"
    let calcExpr = "";
    let calcSub = "Code Mode ON — Type 0000 for 135 games or a 4-digit code";
    let activeGame = null;
    let activeServer = "Server 1 (US-West)";
    let activeLoop = null;
    let activeCleanup = null;
    let keyBuffer = "";

    function stopGame() {
        if (activeLoop) {
            clearInterval(activeLoop);
            activeLoop = null;
        }
        if (typeof activeCleanup === "function") {
            activeCleanup();
            activeCleanup = null;
        }
    }

    // =========================================================================
    // OVERLAY SHELL
    // =========================================================================
    function createOverlay() {
        if (document.getElementById("news-game-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "news-game-overlay";
        overlay.innerHTML = `
            <div class="cs-topbar">
                <div class="cs-brand">
                    <span>CalcSolver</span>
                    <span class="cs-badge">Scientific + Code Mode</span>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <label class="cs-switch-wrap" title="Enable 4-digit game codes & 0000 menu">
                        <input type="checkbox" id="cs-codemode-toggle" checked>
                        <span>Code Mode</span>
                    </label>
                    <button type="button" id="cs-open-0000" class="cs-btn primary">0000 Games (${CATALOG.length})</button>
                    <button type="button" id="cs-exit-btn" class="cs-btn danger">Exit</button>
                </div>
            </div>
            <div class="cs-main" id="cs-main"></div>
        `;
        document.body.appendChild(overlay);

        document.getElementById("cs-codemode-toggle").addEventListener("change", function () {
            codeMode = this.checked;
            calcSub = codeMode
                ? "Code Mode ON — Type 0000 for 135 games or a 4-digit code"
                : "Standard Calculator Mode";
            if (!codeMode && view !== "calc") {
                stopGame();
                view = "calc";
            }
            renderView();
        });

        document.getElementById("cs-open-0000").addEventListener("click", () => {
            stopGame();
            codeMode = true;
            document.getElementById("cs-codemode-toggle").checked = true;
            view = "grid";
            renderView();
        });

        document.getElementById("cs-exit-btn").addEventListener("click", () => {
            if (view === "game" || view === "grid") {
                stopGame();
                view = "calc";
                calcExpr = "";
                renderView();
            } else {
                closeGameHub();
            }
        });

        renderView();
    }

    function renderView() {
        const main = document.getElementById("cs-main");
        const exitBtn = document.getElementById("cs-exit-btn");
        if (!main) return;

        if (exitBtn) {
            exitBtn.textContent = view === "calc" ? "Close (Esc)" : "Exit to Calculator";
        }

        if (view === "calc") renderCalculator(main);
        else if (view === "grid") renderGamesGrid(main);
        else if (view === "game" && activeGame) renderGameFrame(main, activeGame);
    }

    // =========================================================================
    // VIEW 1: CALCSOLVER SCIENTIFIC CALCULATOR + CODE MODE
    // =========================================================================
    function renderCalculator(main) {
        const KEYS = [
            "sin", "cos", "tan", "log", "AC",
            "ln", "√", "x²", "(", ")",
            "7", "8", "9", "÷", "⌫",
            "4", "5", "6", "×", "%",
            "1", "2", "3", "-", "π",
            "0000", "0", ".", "+", "="
        ];

        main.innerHTML = `
            <div class="cs-calc-card">
                <div class="cs-display">
                    <div class="cs-subdisplay" id="cs-sub">${calcSub}</div>
                    <div class="cs-screen" id="cs-scr">${calcExpr || "0"}</div>
                </div>
                <div class="cs-keypad" id="cs-pad"></div>
            </div>
        `;

        const pad = document.getElementById("cs-pad");
        KEYS.forEach(k => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cs-key";
            if (["÷", "×", "-", "+"].includes(k)) btn.classList.add("op");
            if (k === "=") btn.classList.add("eq");
            if (k === "AC") btn.classList.add("ac");
            if (k === "0000") btn.style.color = "#38bdf8";
            btn.textContent = k;
            btn.addEventListener("click", () => handleCalcKey(k));
            pad.appendChild(btn);
        });
    }

    function updateCalcScreen(shake) {
        const scr = document.getElementById("cs-scr");
        const sub = document.getElementById("cs-sub");
        if (sub) sub.textContent = calcSub;
        if (scr) {
            scr.textContent = calcExpr || "0";
            if (shake) {
                scr.classList.remove("cs-shake");
                void scr.offsetWidth;
                scr.classList.add("cs-shake");
            }
        }
    }

    function handleCalcKey(k) {
        if (k === "AC") {
            calcExpr = "";
            updateCalcScreen(false);
            return;
        }
        if (k === "⌫") {
            calcExpr = calcExpr.slice(0, -1);
            updateCalcScreen(false);
            return;
        }

        if (k === "=") {
            const trimmed = calcExpr.trim();
            if (codeMode && /^\d{4}$/.test(trimmed)) {
                if (trimmed === "0000") {
                    calcExpr = "";
                    view = "grid";
                    renderView();
                    return;
                }
                const match = CATALOG.find(g => g.code === trimmed);
                if (match) {
                    calcExpr = "";
                    activeGame = match;
                    view = "game";
                    renderView();
                    return;
                } else {
                    calcExpr = "? ? ? ?";
                    updateCalcScreen(true);
                    setTimeout(() => {
                        calcExpr = "";
                        updateCalcScreen(false);
                    }, 700);
                    return;
                }
            }

            // Normal scientific evaluation
            try {
                let jsExpr = trimmed
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/π/g, "Math.PI")
                    .replace(/√\(/g, "Math.sqrt(")
                    .replace(/sin\(/g, "Math.sin((Math.PI/180)*")
                    .replace(/cos\(/g, "Math.cos((Math.PI/180)*")
                    .replace(/tan\(/g, "Math.tan((Math.PI/180)*")
                    .replace(/log\(/g, "Math.log10(")
                    .replace(/ln\(/g, "Math.log(")
                    .replace(/²/g, "**2")
                    .replace(/%/g, "/100");
                const result = Function(`"use strict"; return (${jsExpr})`)();
                calcSub = trimmed + " =";
                calcExpr = String(Number.isFinite(result) ? +result.toFixed(8) : "Error");
            } catch (e) {
                calcExpr = "Error";
            }
            updateCalcScreen(false);
            return;
        }

        if (["sin", "cos", "tan", "log", "ln", "√"].includes(k)) {
            calcExpr += k + "(";
        } else if (k === "x²") {
            calcExpr += "²";
        } else {
            calcExpr += k;
        }

        // Instant trigger if 0000 is typed in Code Mode
        if (codeMode && calcExpr === "0000") {
            calcExpr = "";
            view = "grid";
            renderView();
            return;
        }

        updateCalcScreen(false);
    }

    // =========================================================================
    // VIEW 2: 0000 GAMES GRID (SEARCH, CATEGORY FILTER, 4-DIGIT CODES)
    // =========================================================================
    function renderGamesGrid(main) {
        main.innerHTML = `
            <div class="cs-grid-wrap">
                <div class="cs-grid-toolbar">
                    <input type="text" id="cs-grid-search" class="cs-input" style="flex:1;min-width:200px;" placeholder="Search 135 games by name or 4-digit code (e.g. Among Us, Papa, Slope, 1001)...">
                    <select id="cs-grid-cat" class="cs-input">
                        <option value="All">All Categories (${CATALOG.length})</option>
                        <option value="Multiplayer">Multiplayer (Among Us)</option>
                        <option value="Papa's Gameria">Papa's Gameria (16)</option>
                        <option value="Arcade">Arcade &amp; Runners</option>
                        <option value="Puzzle">Puzzle &amp; 2048</option>
                    </select>
                </div>
                <div class="cs-games-grid" id="cs-tiles"></div>
            </div>
        `;

        const searchEl = document.getElementById("cs-grid-search");
        const catEl = document.getElementById("cs-grid-cat");

        function drawTiles() {
            const q = searchEl.value.trim().toLowerCase();
            const cat = catEl.value;
            const tiles = document.getElementById("cs-tiles");
            tiles.innerHTML = "";

            CATALOG.filter(g => {
                const okCat = cat === "All" || g.cat === cat;
                const okText = !q || g.name.toLowerCase().includes(q) || g.code.includes(q) || g.cat.toLowerCase().includes(q);
                return okCat && okText;
            }).forEach(g => {
                const card = document.createElement("div");
                card.className = "cs-game-tile";
                card.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                        <span class="cs-code-pill">${g.code}</span>
                        <span style="font-size:0.75rem;color:${g.color};font-weight:600;">${g.cat}</span>
                    </div>
                    <div style="font-weight:700;font-size:0.98rem;">${g.name}</div>
                `;
                card.addEventListener("click", () => {
                    activeGame = g;
                    view = "game";
                    renderView();
                });
                tiles.appendChild(card);
            });
        }

        searchEl.addEventListener("input", drawTiles);
        catEl.addEventListener("change", drawTiles);
        drawTiles();
        searchEl.focus();
    }

    // =========================================================================
    // VIEW 3: IN-PAGE GAME STAGE WITH SERVER PICKER & EXIT BUTTON
    // =========================================================================
    function renderGameFrame(main, game) {
        main.innerHTML = `
            <div style="width:100%;max-width:860px;display:flex;flex-direction:column;align-items:center;">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center;background:#111827;border:1px solid #374151;padding:10px 16px;border-radius:10px;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
                    <div>
                        <span class="cs-code-pill">${game.code}</span>
                        <strong style="margin-left:8px;font-size:1.05rem;">${game.name}</strong>
                    </div>
                    <div style="display:flex;gap:8px;align-items:center;">
                        <select id="cs-server-sel" class="cs-input" style="padding:5px 8px;font-size:0.8rem;">
                            <option ${activeServer === "Server 1 (US-West)" ? "selected" : ""}>Server 1 (US-West)</option>
                            <option ${activeServer === "Server 2 (US-East)" ? "selected" : ""}>Server 2 (US-East)</option>
                            <option ${activeServer === "Server 3 (EU-Central)" ? "selected" : ""}>Server 3 (EU-Central)</option>
                        </select>
                        <button type="button" id="cs-back-grid" class="cs-btn">All Games (0000)</button>
                    </div>
                </div>
                <div id="cs-game-stage" style="width:100%;display:flex;flex-direction:column;align-items:center;"></div>
            </div>
        `;

        document.getElementById("cs-server-sel").addEventListener("change", function () {
            activeServer = this.value;
        });
        document.getElementById("cs-back-grid").addEventListener("click", () => {
            stopGame();
            view = "grid";
            renderView();
        });

        const stage = document.getElementById("cs-game-stage");
        if (game.engine === "amongus") runAmongUsMP(stage);
        else if (game.engine === "papas") runPapasGameria(stage, game.papa);
        else if (game.engine === "runner") runRunner(stage, game);
        else if (game.engine === "flappy") runFlappy(stage, game);
        else if (game.engine === "shooter") runShooter(stage, game);
        else if (game.engine === "breakout") runBreakout(stage, game);
        else if (game.engine === "pong") runPong(stage, game);
        else if (game.engine === "2048") run2048(stage, game);
        else if (game.engine === "snake") runSnake(stage, game);
        else if (game.engine === "minesweeper") runMinesweeper(stage, game);
        else if (game.engine === "memory") runMemory(stage, game);
        else if (game.engine === "whack") runWhack(stage, game);
        else runTicTacToe(stage, game);
    }

    // =========================================================================
    // MULTIPLAYER AMONG US ENGINE
    // =========================================================================
    function runAmongUsMP(stage) {
        let pid = sessionStorage.getItem("ss_pid") || Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("ss_pid", pid);
        let roomCode = "";
        let roomState = null;
        let keys = {};

        stage.innerHTML = `
            <div id="au-lobby" style="background:#111827;border:1px solid #374151;padding:20px;border-radius:10px;width:100%;max-width:440px;">
                <h3 style="margin-top:0;">Multiplayer Crewmate Lobby</h3>
                <input id="au-name" class="cs-input" style="width:100%;box-sizing:border-box;margin-bottom:10px;" value="Crew_${pid.slice(0,3)}" placeholder="Your Name">
                <button id="au-create" class="cs-btn primary" style="width:100%;margin-bottom:12px;">Create New Room</button>
                <div style="display:flex;gap:8px;">
                    <input id="au-code-in" class="cs-input" style="flex:1;text-transform:uppercase;" placeholder="4-Letter Room Code">
                    <button id="au-join" class="cs-btn">Join Room</button>
                </div>
                <div id="au-err" style="color:#f87171;font-size:0.85rem;margin-top:8px;"></div>
            </div>
            <div id="au-arena" style="display:none;width:100%;gap:14px;flex-wrap:wrap;justify-content:center;">
                <div>
                    <div id="au-hud" style="display:flex;justify-content:space-between;background:#111827;padding:8px 12px;border-radius:8px;margin-bottom:8px;font-size:0.85rem;"></div>
                    <canvas id="au-cv" class="gh-canvas" width="500" height="350"></canvas>
                    <div id="au-actions" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"></div>
                </div>
                <div style="width:240px;background:#111827;border:1px solid #374151;border-radius:8px;padding:10px;display:flex;flex-direction:column;height:410px;">
                    <div style="font-weight:bold;border-bottom:1px solid #374151;padding-bottom:6px;margin-bottom:6px;">Comms &amp; Voting</div>
                    <div id="au-vote-box" style="margin-bottom:8px;"></div>
                    <div id="au-chat-log" style="flex:1;overflow-y:auto;font-size:0.8rem;margin-bottom:8px;"></div>
                    <form id="au-chat-form" style="display:flex;gap:4px;">
                        <input id="au-chat-in" class="cs-input" style="flex:1;padding:4px 8px;" placeholder="Chat...">
                        <button type="submit" class="cs-btn">Send</button>
                    </form>
                </div>
            </div>
        `;

        const TASK_ZONES = [
            { x: 70, y: 70, label: "Wiring" },
            { x: 430, y: 70, label: "Shields" },
            { x: 70, y: 280, label: "Engine" },
            { x: 430, y: 280, label: "Nav" }
        ];

        function kd(e) { keys[e.key.toLowerCase()] = true; }
        function ku(e) { keys[e.key.toLowerCase()] = false; }
        window.addEventListener("keydown", kd);
        window.addEventListener("keyup", ku);
        activeCleanup = () => {
            window.removeEventListener("keydown", kd);
            window.removeEventListener("keyup", ku);
        };

        async function api(url, body) {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
            return res.json();
        }

        document.getElementById("au-create").addEventListener("click", async () => {
            const name = document.getElementById("au-name").value.trim() || "Host";
            const data = await api("/api/mp/create", { name, pid });
            if (data.ok) enterArena(data.room);
        });

        document.getElementById("au-join").addEventListener("click", async () => {
            const name = document.getElementById("au-name").value.trim() || "Crewmate";
            const code = document.getElementById("au-code-in").value.trim().toUpperCase();
            const data = await api("/api/mp/join", { name, code, pid });
            if (data.ok) enterArena(data.room);
            else document.getElementById("au-err").textContent = data.error || "Room not found.";
        });

        document.getElementById("au-chat-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const inp = document.getElementById("au-chat-in");
            if (!inp.value.trim() || !roomCode) return;
            await api("/api/mp/sync", { code: roomCode, pid, action: "chat", text: inp.value });
            inp.value = "";
        });

        function enterArena(room) {
            roomCode = room.code;
            roomState = room;
            document.getElementById("au-lobby").style.display = "none";
            document.getElementById("au-arena").style.display = "flex";

            activeLoop = setInterval(async () => {
                if (!roomState || !roomState.players[pid]) return;
                const me = roomState.players[pid];
                if (roomState.phase === "playing" && me.alive) {
                    if (keys["w"] || keys["arrowup"]) me.y = Math.max(25, me.y - 4);
                    if (keys["s"] || keys["arrowdown"]) me.y = Math.min(325, me.y + 4);
                    if (keys["a"] || keys["arrowleft"]) me.x = Math.max(25, me.x - 4);
                    if (keys["d"] || keys["arrowright"]) me.x = Math.min(475, me.x + 4);
                }
                const res = await api("/api/mp/sync", { code: roomCode, pid, x: me.x, y: me.y });
                if (res.ok) {
                    roomState = res.room;
                    renderArena();
                }
            }, 140);
        }

        function renderArena() {
            const me = roomState.players[pid];
            if (!me) return;
            const roleText = roomState.phase === "lobby"
                ? "LOBBY"
                : me.role === "impostor"
                    ? "<span style='color:#ef4444;font-weight:bold;'>IMPOSTOR</span>"
                    : "<span style='color:#38bdf8;font-weight:bold;'>CREWMATE</span>";
            document.getElementById("au-hud").innerHTML = `
                <span>Room: <strong>${roomState.code}</strong> (${Object.keys(roomState.players).length})</span>
                <span>Role: ${roleText}</span>
                <span>Tasks: ${roomState.tasks_done}/${roomState.tasks_goal}</span>
            `;

            const actions = document.getElementById("au-actions");
            actions.innerHTML = "";
            if (roomState.phase === "lobby" || roomState.phase === "gameover") {
                if (roomState.host === pid) {
                    const startBtn = document.createElement("button");
                    startBtn.className = "cs-btn primary";
                    startBtn.textContent = roomState.phase === "gameover" ? "Play Again" : "Start Match";
                    startBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "start" });
                    actions.appendChild(startBtn);
                } else {
                    actions.innerHTML = "<span style='font-size:0.85rem;color:#94a3b8;'>Waiting for host to start...</span>";
                }
            } else if (roomState.phase === "playing" && me.alive) {
                const nearTask = TASK_ZONES.find(z => Math.hypot(me.x - z.x, me.y - z.y) < 48);
                if (me.role === "crew" && nearTask) {
                    const tBtn = document.createElement("button");
                    tBtn.className = "cs-btn primary";
                    tBtn.textContent = "Do " + nearTask.label + " Task";
                    tBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "task" });
                    actions.appendChild(tBtn);
                }
                if (me.role === "impostor") {
                    const victim = Object.values(roomState.players).find(
                        p => p.id !== pid && p.alive && p.role !== "impostor" && Math.hypot(me.x - p.x, me.y - p.y) < 55
                    );
                    if (victim) {
                        const kBtn = document.createElement("button");
                        kBtn.className = "cs-btn danger";
                        kBtn.textContent = "Eliminate " + victim.name;
                        kBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "kill", target: victim.id });
                        actions.appendChild(kBtn);
                    }
                }
                const mBtn = document.createElement("button");
                mBtn.className = "cs-btn";
                mBtn.textContent = "Emergency Meeting";
                mBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "meeting" });
                actions.appendChild(mBtn);
            }

            const voteBox = document.getElementById("au-vote-box");
            voteBox.innerHTML = "";
            if (roomState.phase === "meeting" && me.alive) {
                voteBox.innerHTML = "<div style='font-size:0.75rem;color:#fbbf24;margin-bottom:4px;'>VOTE TO EJECT:</div>";
                Object.values(roomState.players).filter(p => p.alive).forEach(p => {
                    const vb = document.createElement("button");
                    vb.className = "cs-btn";
                    vb.style.cssText = "padding:3px 7px;font-size:0.75rem;margin:2px;";
                    vb.textContent = p.name + (me.voted === p.id ? " ✓" : "");
                    vb.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "vote", vote_for: p.id });
                    voteBox.appendChild(vb);
                });
            }

            const chatLog = document.getElementById("au-chat-log");
            chatLog.innerHTML = roomState.chat.map(c => `<div><strong>${c.sender}:</strong> ${c.text}</div>`).join("");
            chatLog.scrollTop = chatLog.scrollHeight;

            const cv = document.getElementById("au-cv");
            if (!cv) return;
            const ctx = cv.getContext("2d");
            ctx.fillStyle = "#030712";
            ctx.fillRect(0, 0, 500, 350);
            ctx.strokeStyle = "#334155";
            ctx.strokeRect(20, 20, 460, 310);

            TASK_ZONES.forEach(z => {
                ctx.fillStyle = "#eab308";
                ctx.fillRect(z.x - 14, z.y - 14, 28, 28);
                ctx.fillStyle = "#fff";
                ctx.font = "11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(z.label, z.x, z.y + 26);
            });

            Object.values(roomState.players).forEach(p => {
                if (!p.alive && p.id !== pid) return;
                ctx.globalAlpha = p.alive ? 1 : 0.4;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x - 12, p.y - 15, 24, 28);
                ctx.fillStyle = "#bae6fd";
                ctx.fillRect(p.x - 4, p.y - 9, 14, 7);
                ctx.fillStyle = "#fff";
                ctx.font = "bold 11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(p.name, p.x, p.y - 20);
                ctx.globalAlpha = 1;
            });

            if (roomState.phase === "gameover") {
                ctx.fillStyle = "rgba(0,0,0,0.8)";
                ctx.fillRect(0, 125, 500, 90);
                ctx.fillStyle = "#facc15";
                ctx.font = "bold 19px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(roomState.winner, 250, 178);
            }
        }
    }

    // =========================================================================
    // PAPA'S GAMERIA ENGINE (ALL 16 RESTAURANTS)
    // =========================================================================
    function runPapasGameria(stage, cfg) {
        const CUSTOMERS = ["Cooper", "Penny", "Wally", "Rita", "Mitch", "Akari", "Alberto", "Clover"];
        let tips = 0, served = 0, order = null, picked = [], cook = 0, station = "order";

        function nextCustomer() {
            const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
            const wanted = [...cfg.toppings].sort(() => Math.random() - 0.5).slice(0, 3);
            const target = [50, 75, 90][Math.floor(Math.random() * 3)];
            order = { cust, wanted, target };
            picked = [];
            cook = 0;
            station = "order";
            drawKitchen();
        }

        function drawKitchen() {
            const box = document.getElementById("papa-box");
            if (!box) return;

            const nav = `
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #374151;padding-bottom:10px;margin-bottom:14px;">
                    <div><strong>Tips:</strong> $${tips.toFixed(2)} &bull; <strong>Served:</strong> ${served}</div>
                    <div style="display:flex;gap:6px;">
                        <button class="cs-btn" data-st="order">1. Order</button>
                        <button class="cs-btn" data-st="build">2. Build</button>
                        <button class="cs-btn" data-st="cook">3. Cook</button>
                        <button class="cs-btn" data-st="serve">4. Serve</button>
                    </div>
                </div>
            `;

            const ticket = `
                <div style="background:#fef3c7;color:#111827;padding:12px;border-radius:6px;width:195px;font-family:monospace;">
                    <div style="font-weight:bold;border-bottom:1px dashed #64748b;padding-bottom:4px;">TICKET: ${order.cust}</div>
                    <div style="font-size:0.78rem;margin:6px 0;"><strong>Base:</strong> ${cfg.base}</div>
                    <ul style="margin:4px 0 8px 16px;padding:0;font-size:0.78rem;">
                        ${order.wanted.map(t => `<li>${t}</li>`).join("")}
                    </ul>
                    <div style="font-size:0.78rem;"><strong>Cook Target:</strong> ${order.target}%</div>
                </div>
            `;

            let work = "";
            if (station === "order") {
                work = `<div style="flex:1;"><h3>${order.cust} is ordering!</h3><button id="p-build" class="cs-btn primary">Take Ticket &rarr; Build ${cfg.dish}</button></div>`;
            } else if (station === "build") {
                work = `
                    <div style="flex:1;">
                        <h4 style="margin-top:0;">Build ${cfg.dish}:</h4>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
                            ${cfg.toppings.map(t => {
                                const on = picked.includes(t);
                                return `<button class="cs-btn p-top" data-t="${t}" style="${on ? 'background:#16a34a;' : ''}">${on ? '✓ ' : '+ '}${t}</button>`;
                            }).join("")}
                        </div>
                        <button id="p-cook" class="cs-btn primary">Send to ${cfg.cook} &rarr;</button>
                    </div>
                `;
            } else if (station === "cook") {
                work = `
                    <div style="flex:1;text-align:center;">
                        <h4 style="margin-top:0;">${cfg.cook} — Stop near ${order.target}%!</h4>
                        <div style="width:100%;height:22px;background:#030712;border:1px solid #4b5563;border-radius:10px;overflow:hidden;margin:12px 0;">
                            <div id="p-bar" style="width:${cook}%;height:100%;background:#f97316;"></div>
                        </div>
                        <div id="p-pct" style="font-size:1.2rem;font-weight:bold;margin-bottom:10px;">${cook}%</div>
                        <button id="p-pull" class="cs-btn primary">Pull &amp; Serve &rarr;</button>
                    </div>
                `;
            } else {
                const matched = order.wanted.filter(w => picked.includes(w)).length;
                const extra = picked.filter(s => !order.wanted.includes(s)).length;
                const topPct = Math.max(0, Math.round(((matched - extra) / order.wanted.length) * 100));
                const cookPct = Math.max(0, 100 - Math.abs(cook - order.target) * 2);
                const score = Math.round((topPct + cookPct) / 2);
                const tip = +(score * 0.05).toFixed(2);
                work = `
                    <div style="flex:1;text-align:center;">
                        <h3>Score: ${score}% (+$${tip.toFixed(2)} Tip)</h3>
                        <button id="p-next" class="cs-btn primary" data-tip="${tip}">Next Customer &rarr;</button>
                    </div>
                `;
            }

            box.innerHTML = `${nav}<div style="display:flex;gap:16px;flex-wrap:wrap;">${work}${ticket}</div>`;

            box.querySelectorAll("[data-st]").forEach(b => b.addEventListener("click", () => {
                stopGame();
                station = b.dataset.st;
                drawKitchen();
                if (station === "cook") startTimer();
            }));
            document.getElementById("p-build")?.addEventListener("click", () => { station = "build"; drawKitchen(); });
            box.querySelectorAll(".p-top").forEach(b => b.addEventListener("click", () => {
                const t = b.dataset.t;
                picked = picked.includes(t) ? picked.filter(x => x !== t) : [...picked, t];
                drawKitchen();
            }));
            document.getElementById("p-cook")?.addEventListener("click", () => { station = "cook"; drawKitchen(); startTimer(); });
            document.getElementById("p-pull")?.addEventListener("click", () => { stopGame(); station = "serve"; drawKitchen(); });
            document.getElementById("p-next")?.addEventListener("click", function () {
                tips += parseFloat(this.dataset.tip || "0");
                served++;
                nextCustomer();
            });
        }

        function startTimer() {
            stopGame();
            activeLoop = setInterval(() => {
                cook = Math.min(100, cook + 2);
                const bar = document.getElementById("p-bar");
                const pct = document.getElementById("p-pct");
                if (bar) bar.style.width = cook + "%";
                if (pct) pct.textContent = cook + "%";
                if (cook >= 100) stopGame();
            }, 140);
        }

        stage.innerHTML = `<div id="papa-box" style="background:#111827;border:1px solid #374151;padding:20px;border-radius:10px;width:100%;max-width:680px;"></div>`;
        nextCustomer();
    }

    // =========================================================================
    // ARCADE & PUZZLE ENGINES FOR 1018 - 1135
    // =========================================================================
    function runRunner(stage, game) {
        stage.innerHTML = `<div id="r-sc" style="margin-bottom:8px;">Left / Right Arrows to Dodge &bull; Score: 0</div><canvas id="r-cv" class="gh-canvas" width="360" height="400"></canvas>`;
        const cv = document.getElementById("r-cv");
        const ctx = cv.getContext("2d");
        let lane = 1, obs = [], score = 0, tick = 0;

        function onKey(e) {
            if (e.key === "ArrowLeft" && lane > 0) lane--;
            if (e.key === "ArrowRight" && lane < 2) lane++;
        }
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);

        activeLoop = setInterval(() => {
            tick++;
            if (tick % Math.max(18, 36 - game.speed * 5) === 0) {
                obs.push({ lane: Math.floor(Math.random() * 3), y: -30 });
            }
            obs.forEach(o => o.y += 4 + game.speed * 1.3);
            obs.forEach(o => {
                if (o.lane === lane && o.y > 315 && o.y < 365) {
                    obs = []; score = 0;
                    document.getElementById("r-sc").textContent = "Crashed! Score: 0";
                }
            });
            obs = obs.filter(o => {
                if (o.y > 410) { score += 10; document.getElementById("r-sc").textContent = "Score: " + score; return false; }
                return true;
            });

            ctx.fillStyle = "#030712";
            ctx.fillRect(0, 0, 360, 400);
            ctx.strokeStyle = "#1f2937";
            ctx.beginPath(); ctx.moveTo(120, 0); ctx.lineTo(120, 400); ctx.moveTo(240, 0); ctx.lineTo(240, 400); ctx.stroke();
            ctx.fillStyle = game.color;
            ctx.fillRect(lane * 120 + 35, 330, 50, 45);
            ctx.fillStyle = "#ef4444";
            obs.forEach(o => ctx.fillRect(o.lane * 120 + 30, o.y, 60, 30));
        }, 16);
    }

    function runFlappy(stage, game) {
        stage.innerHTML = `<div id="f-sc" style="margin-bottom:8px;">Click or Space to Jump &bull; Score: 0</div><canvas id="f-cv" class="gh-canvas" width="400" height="350"></canvas>`;
        const cv = document.getElementById("f-cv");
        const ctx = cv.getContext("2d");
        let y = 160, vy = 0, px = 400, gap = 110, score = 0;
        const jump = () => { vy = -6; };
        const onKey = e => { if (e.code === "Space") { e.preventDefault(); jump(); } };
        cv.addEventListener("click", jump);
        window.addEventListener("keydown", onKey);
        activeCleanup = () => { cv.removeEventListener("click", jump); window.removeEventListener("keydown", onKey); };

        activeLoop = setInterval(() => {
            vy += 0.35; y += vy; px -= 2.6 + game.speed * 0.6;
            if (px < -50) { px = 400; gap = 60 + Math.random() * 150; score++; document.getElementById("f-sc").textContent = "Score: " + score; }
            if (y < 0 || y > 330 || (px < 90 && px + 50 > 65 && (y < gap || y + 20 > gap + 105))) {
                y = 160; vy = 0; px = 400; score = 0; document.getElementById("f-sc").textContent = "Reset! Score: 0";
            }
            ctx.fillStyle = "#030712"; ctx.fillRect(0, 0, 400, 350);
            ctx.fillStyle = "#22c55e"; ctx.fillRect(px, 0, 50, gap); ctx.fillRect(px, gap + 105, 50, 350);
            ctx.fillStyle = game.color; ctx.fillRect(65, y, 24, 20);
        }, 16);
    }

    function runShooter(stage, game) {
        stage.innerHTML = `<div id="s-sc" style="margin-bottom:8px;">Arrows Move &bull; Space Fire &bull; Score: 0</div><canvas id="s-cv" class="gh-canvas" width="400" height="360"></canvas>`;
        const cv = document.getElementById("s-cv");
        const ctx = cv.getContext("2d");
        let sx = 185, l = false, r = false, sc = 0, b = [], en = [], tick = 0;
        const kd = e => { if (e.key === "ArrowLeft") l = true; if (e.key === "ArrowRight") r = true; if (e.code === "Space") { e.preventDefault(); b.push({ x: sx + 13, y: 325 }); } };
        const ku = e => { if (e.key === "ArrowLeft") l = false; if (e.key === "ArrowRight") r = false; };
        window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
        activeCleanup = () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };

        activeLoop = setInterval(() => {
            tick++;
            if (l && sx > 0) sx -= 5;
            if (r && sx < 370) sx += 5;
            if (tick % 35 === 0) en.push({ x: Math.random() * 370, y: -20 });
            b.forEach(x => x.y -= 7); b = b.filter(x => x.y > -10);
            en.forEach(e => {
                e.y += 1.8 + game.speed * 0.4;
                b.forEach(x => { if (x.x > e.x && x.x < e.x + 26 && x.y > e.y && x.y < e.y + 20) { e.dead = true; x.y = -40; sc += 10; document.getElementById("s-sc").textContent = "Score: " + sc; } });
            });
            en = en.filter(e => !e.dead && e.y < 360);
            ctx.fillStyle = "#030712"; ctx.fillRect(0, 0, 400, 360);
            ctx.fillStyle = game.color; ctx.fillRect(sx, 330, 30, 16);
            ctx.fillStyle = "#facc15"; b.forEach(x => ctx.fillRect(x.x, x.y, 4, 10));
            ctx.fillStyle = "#ef4444"; en.forEach(e => ctx.fillRect(e.x, e.y, 26, 20));
        }, 16);
    }

    function runBreakout(stage, game) {
        stage.innerHTML = `<div id="b-sc" style="margin-bottom:8px;">Left / Right Arrows &bull; Score: 0</div><canvas id="b-cv" class="gh-canvas" width="420" height="340"></canvas>`;
        const cv = document.getElementById("b-cv");
        const ctx = cv.getContext("2d");
        let px = 170, l = false, r = false, bx = 210, by = 250, vx = 3, vy = -3, sc = 0;
        const bricks = [];
        for (let row = 0; row < 4; row++) for (let col = 0; col < 7; col++) bricks.push({ x: 15 + col * 56, y: 20 + row * 22, on: true });
        const kd = e => { if (e.key === "ArrowLeft") l = true; if (e.key === "ArrowRight") r = true; };
        const ku = e => { if (e.key === "ArrowLeft") l = false; if (e.key === "ArrowRight") r = false; };
        window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
        activeCleanup = () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };

        activeLoop = setInterval(() => {
            if (l && px > 0) px -= 6;
            if (r && px < 340) px += 6;
            bx += vx; by += vy;
            if (bx < 6 || bx > 414) vx = -vx;
            if (by < 6) vy = -vy;
            if (by > 312 && by < 324 && bx > px && bx < px + 80) vy = -Math.abs(vy);
            if (by > 340) { bx = 210; by = 250; vy = -3; sc = 0; }
            bricks.forEach(br => { if (br.on && bx > br.x && bx < br.x + 50 && by > br.y && by < br.y + 16) { br.on = false; vy = -vy; sc += 10; document.getElementById("b-sc").textContent = "Score: " + sc; } });
            ctx.fillStyle = "#030712"; ctx.fillRect(0, 0, 420, 340);
            ctx.fillStyle = game.color; bricks.forEach(br => { if (br.on) ctx.fillRect(br.x, br.y, 50, 16); });
            ctx.fillStyle = "#fff"; ctx.fillRect(px, 316, 80, 10); ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
        }, 16);
    }

    function runPong(stage, game) {
        stage.innerHTML = `<div id="p-sc" style="margin-bottom:8px;">Up / Down Arrows &bull; 0 : 0</div><canvas id="p-cv" class="gh-canvas" width="440" height="300"></canvas>`;
        const cv = document.getElementById("p-cv");
        const ctx = cv.getContext("2d");
        let py = 115, cy = 115, u = false, d = false, bx = 220, by = 150, vx = 3.5, vy = 2.5, ps = 0, cs = 0;
        const kd = e => { if (e.key === "ArrowUp") u = true; if (e.key === "ArrowDown") d = true; };
        const ku = e => { if (e.key === "ArrowUp") u = false; if (e.key === "ArrowDown") d = false; };
        window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
        activeCleanup = () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };

        activeLoop = setInterval(() => {
            if (u && py > 0) py -= 5;
            if (d && py < 230) py += 5;
            cy += (by - (cy + 35)) * 0.08;
            bx += vx; by += vy;
            if (by < 6 || by > 294) vy = -vy;
            if (bx < 22 && by > py && by < py + 70) vx = Math.abs(vx);
            if (bx > 418 && by > cy && by < cy + 70) vx = -Math.abs(vx);
            if (bx < 0) { cs++; bx = 220; by = 150; vx = 3.5; }
            if (bx > 440) { ps++; bx = 220; by = 150; vx = -3.5; }
            document.getElementById("p-sc").textContent = `You ${ps} : ${cs} CPU`;
            ctx.fillStyle = "#030712"; ctx.fillRect(0, 0, 440, 300);
            ctx.fillStyle = game.color; ctx.fillRect(10, py, 10, 70);
            ctx.fillStyle = "#ef4444"; ctx.fillRect(420, cy, 10, 70);
            ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
        }, 16);
    }

    function runSnake(stage, game) {
        stage.innerHTML = `<div id="sn-sc" style="margin-bottom:8px;">Arrow Keys &bull; Score: 0</div><canvas id="sn-cv" class="gh-canvas" width="380" height="380"></canvas>`;
        const cv = document.getElementById("sn-cv");
        const ctx = cv.getContext("2d");
        const box = 20;
        let snake = [{ x: 180, y: 180 }], dx = box, dy = 0, food = { x: 80, y: 80 }, sc = 0;
        const onKey = e => {
            if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -box; }
            else if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = box; }
            else if (e.key === "ArrowLeft" && dx === 0) { dx = -box; dy = 0; }
            else if (e.key === "ArrowRight" && dx === 0) { dx = box; dy = 0; }
        };
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);

        activeLoop = setInterval(() => {
            const h = { x: snake[0].x + dx, y: snake[0].y + dy };
            if (h.x < 0 || h.x >= 380 || h.y < 0 || h.y >= 380 || snake.some(s => s.x === h.x && s.y === h.y)) {
                snake = [{ x: 180, y: 180 }]; dx = box; dy = 0; sc = 0;
                return;
            }
            snake.unshift(h);
            if (h.x === food.x && h.y === food.y) {
                sc += 10; document.getElementById("sn-sc").textContent = "Score: " + sc;
                food = { x: Math.floor(Math.random() * 19) * box, y: Math.floor(Math.random() * 19) * box };
            } else snake.pop();
            ctx.fillStyle = "#030712"; ctx.fillRect(0, 0, 380, 380);
            ctx.fillStyle = "#ef4444"; ctx.fillRect(food.x, food.y, 18, 18);
            ctx.fillStyle = game.color; snake.forEach(s => ctx.fillRect(s.x, s.y, 18, 18));
        }, 105);
    }

    function run2048(stage, game) {
        let board = [[2, 0, 0, 0], [0, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
        stage.innerHTML = `<div style="margin-bottom:8px;">Arrow Keys to Merge</div><div id="g2" style="display:grid;grid-template-columns:repeat(4,70px);gap:8px;background:#1f2937;padding:10px;border-radius:8px;"></div>`;
        const draw = () => {
            const g = document.getElementById("g2");
            if (!g) return;
            g.innerHTML = "";
            board.flat().forEach(v => {
                const d = document.createElement("div");
                d.style.cssText = `height:70px;display:flex;align-items:center;justify-content:center;background:${v ? game.color : "#374151"};color:${v ? "#0f172a" : "#fff"};border-radius:6px;font-weight:bold;font-size:1.3rem;`;
                d.textContent = v || "";
                g.appendChild(d);
            });
        };
        const slide = r => {
            const a = r.filter(Boolean);
            for (let i = 0; i < a.length - 1; i++) if (a[i] === a[i + 1]) { a[i] *= 2; a[i + 1] = 0; }
            const c = a.filter(Boolean); while (c.length < 4) c.push(0); return c;
        };
        const onKey = e => {
            const prev = JSON.stringify(board);
            if (e.key === "ArrowLeft") board = board.map(slide);
            else if (e.key === "ArrowRight") board = board.map(r => slide(r.slice().reverse()).reverse());
            else if (e.key === "ArrowUp") for (let c = 0; c < 4; c++) { const col = slide([board[0][c], board[1][c], board[2][c], board[3][c]]); for (let r = 0; r < 4; r++) board[r][c] = col[r]; }
            else if (e.key === "ArrowDown") for (let c = 0; c < 4; c++) { const col = slide([board[3][c], board[2][c], board[1][c], board[0][c]]).reverse(); for (let r = 0; r < 4; r++) board[r][c] = col[r]; }
            if (JSON.stringify(board) !== prev) {
                const em = []; board.forEach((r, ri) => r.forEach((v, ci) => { if (!v) em.push([ri, ci]); }));
                if (em.length) { const [r, c] = em[Math.floor(Math.random() * em.length)]; board[r][c] = 2; }
                draw();
            }
        };
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);
        draw();
    }

    function runMinesweeper(stage, game) {
        const mines = new Set(); while (mines.size < 10) mines.add(Math.floor(Math.random() * 64));
        stage.innerHTML = `<div id="ms-st" style="margin-bottom:8px;">10 Mines Hidden</div><div id="ms-g" style="display:grid;grid-template-columns:repeat(8,38px);gap:4px;"></div>`;
        const g = document.getElementById("ms-g");
        for (let i = 0; i < 64; i++) {
            const b = document.createElement("button"); b.className = "cs-btn"; b.style.cssText = "height:38px;padding:0;";
            b.onclick = () => {
                if (mines.has(i)) { b.textContent = "💣"; b.style.background = "#991b1b"; document.getElementById("ms-st").textContent = "Boom!"; }
                else {
                    let c = 0, r = Math.floor(i / 8), col = i % 8;
                    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                        const nr = r + dr, nc = col + dc;
                        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && mines.has(nr * 8 + nc)) c++;
                    }
                    b.textContent = c || ""; b.style.background = game.color; b.style.color = "#0f172a";
                }
            };
            g.appendChild(b);
        }
    }

    function runMemory(stage, game) {
        const deck = ["🚀", "🎯", "🎲", "🏆", "⚡", "🔥", "💎", "🎵", "🚀", "🎯", "🎲", "🏆", "⚡", "🔥", "💎", "🎵"].sort(() => Math.random() - 0.5);
        let first = null;
        stage.innerHTML = `<div id="mm-g" style="display:grid;grid-template-columns:repeat(4,70px);gap:8px;"></div>`;
        const g = document.getElementById("mm-g");
        deck.forEach(sym => {
            const b = document.createElement("button"); b.className = "cs-btn"; b.style.cssText = "height:70px;font-size:1.6rem;"; b.textContent = "?";
            b.onclick = () => {
                if (b.dataset.on) return;
                b.textContent = sym; b.dataset.on = "1";
                if (!first) first = { b, sym };
                else if (first.sym === sym) { b.style.background = game.color; first.b.style.background = game.color; first = null; }
                else { const p = first; first = null; setTimeout(() => { b.textContent = "?"; p.b.textContent = "?"; delete b.dataset.on; delete p.b.dataset.on; }, 550); }
            };
            g.appendChild(b);
        });
    }

    function runWhack(stage, game) {
        let sc = 0, act = -1;
        stage.innerHTML = `<div id="wh-st" style="margin-bottom:8px;">Score: 0</div><div id="wh-g" style="display:grid;grid-template-columns:repeat(3,80px);gap:8px;"></div>`;
        const g = document.getElementById("wh-g"), cells = [];
        for (let i = 0; i < 9; i++) {
            const b = document.createElement("button"); b.className = "cs-btn"; b.style.cssText = "height:80px;font-size:1.5rem;";
            b.onclick = () => { if (i === act) { sc += 10; act = -1; b.textContent = ""; document.getElementById("wh-st").textContent = "Score: " + sc; } };
            cells.push(b); g.appendChild(b);
        }
        activeLoop = setInterval(() => {
            cells.forEach(c => c.textContent = "");
            act = Math.floor(Math.random() * 9);
            cells[act].textContent = "🎯";
        }, 650);
    }

    function runTicTacToe(stage, game) {
        const c = Array(9).fill(""); let t = "X";
        stage.innerHTML = `<div id="tt-g" style="display:grid;grid-template-columns:repeat(3,80px);gap:8px;"></div>`;
        const g = document.getElementById("tt-g");
        c.forEach((_, i) => {
            const b = document.createElement("button"); b.className = "cs-btn"; b.style.cssText = "height:80px;font-size:1.7rem;";
            b.onclick = () => { if (!c[i]) { c[i] = t; b.textContent = t; b.style.color = game.color; t = t === "X" ? "O" : "X"; } };
            g.appendChild(b);
        });
    }

    // =========================================================================
    // OPEN / CLOSE TRIGGERS
    // =========================================================================
    function openGameHub() {
        createOverlay();
        const overlay = document.getElementById("news-game-overlay");
        if (overlay) overlay.classList.add("open");
    }

    function closeGameHub() {
        stopGame();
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
            const overlay = document.getElementById("news-game-overlay");
            const isOpen = overlay && overlay.classList.contains("open");

            if (e.key === "Escape" && isOpen) {
                if (view === "game" || view === "grid") {
                    stopGame();
                    view = "calc";
                    renderView();
                } else {
                    closeGameHub();
                }
                return;
            }

            // Allow physical keyboard typing directly into CalcSolver calculator
            if (isOpen && view === "calc") {
                if (/^[0-9+\-*/().%]$/.test(e.key)) {
                    e.preventDefault();
                    handleCalcKey(e.key === "*" ? "×" : e.key === "/" ? "÷" : e.key);
                } else if (e.key === "Enter") {
                    e.preventDefault();
                    handleCalcKey("=");
                } else if (e.key === "Backspace") {
                    e.preventDefault();
                    handleCalcKey("⌫");
                }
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
