(function () {
    // =========================================================================
    // FULL GAME CATALOG WITH REAL EMBEDDABLE HTML5 URLS & 4-DIGIT CODES
    // =========================================================================
    const CATALOG = [
        // 1001: Live Multiplayer Among Us Room Game
        {
            code: "1001",
            name: "Among Us: Starship Sabotage (Multiplayer)",
            cat: "Multiplayer",
            mode: "mp",
            color: "#ef4444"
        },

        // 1002 - 1017: All 16 Original Papa's Gameria HTML5/Ruffle Games
        { code: "1002", name: "Papa's Pizzeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pizzeria/", "https://unblockedgames88.gitlab.io/game/papas-pizzeria.html"] },
        { code: "1003", name: "Papa's Burgeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-burgeria/", "https://unblockedgames88.gitlab.io/game/papas-burgeria.html"] },
        { code: "1004", name: "Papa's Taco Mia", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-taco-mia/", "https://unblockedgames88.gitlab.io/game/papas-taco-mia.html"] },
        { code: "1005", name: "Papa's Freezeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-freezeria/", "https://unblockedgames88.gitlab.io/game/papas-freezeria.html"] },
        { code: "1006", name: "Papa's Pancakeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pancakeria/", "https://unblockedgames88.gitlab.io/game/papas-pancakeria.html"] },
        { code: "1007", name: "Papa's Wingeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-wingeria/", "https://unblockedgames88.gitlab.io/game/papas-wingeria.html"] },
        { code: "1008", name: "Papa's Hot Doggeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-hot-doggeria/", "https://unblockedgames88.gitlab.io/game/papas-hot-doggeria.html"] },
        { code: "1009", name: "Papa's Cupcakeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cupcakeria/", "https://unblockedgames88.gitlab.io/game/papas-cupcakeria.html"] },
        { code: "1010", name: "Papa's Pastaria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pastaria/", "https://unblockedgames88.gitlab.io/game/papas-pastaria.html"] },
        { code: "1011", name: "Papa's Donuteria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-donuteria/", "https://unblockedgames88.gitlab.io/game/papas-donuteria.html"] },
        { code: "1012", name: "Papa's Cheeseria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cheeseria/", "https://unblockedgames88.gitlab.io/game/papas-cheeseria.html"] },
        { code: "1013", name: "Papa's Bakeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-bakeria/", "https://unblockedgames88.gitlab.io/game/papas-bakeria.html"] },
        { code: "1014", name: "Papa's Sushiria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-sushiria/", "https://unblockedgames88.gitlab.io/game/papas-sushiria.html"] },
        { code: "1015", name: "Papa's Scooperia", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-scooperia/", "https://unblockedgames88.gitlab.io/game/papas-scooperia.html"] },
        { code: "1016", name: "Papa's Mocharia", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-mocharia/"] },
        { code: "1017", name: "Papa's Cluckeria", cat: "Papa's Gameria", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cluckeria/"] },

        // 1018+: Popular Original HTML5 Browser Games
        { code: "1018", name: "Slope", cat: "Arcade", mode: "iframe", color: "#22c55e", urls: ["https://dnrweqffuwjtx.cloudfront.net/slope/", "https://unblockedgames88.gitlab.io/game/slope.html"] },
        { code: "1019", name: "2048", cat: "Puzzle", mode: "iframe", color: "#f59e0b", urls: ["https://play2048.co/", "https://dnrweqffuwjtx.cloudfront.net/2048/"] },
        { code: "1020", name: "Retro Bowl", cat: "Sports", mode: "iframe", color: "#60a5fa", urls: ["https://dnrweqffuwjtx.cloudfront.net/retro-bowl/", "https://unblockedgames88.gitlab.io/game/retro-bowl.html"] },
        { code: "1021", name: "Drift Hunters", cat: "Racing", mode: "iframe", color: "#ef4444", urls: ["https://dnrweqffuwjtx.cloudfront.net/drift-hunters/", "https://unblockedgames88.gitlab.io/game/drift-hunters.html"] },
        { code: "1022", name: "Geometry Dash", cat: "Arcade", mode: "iframe", color: "#facc15", urls: ["https://dnrweqffuwjtx.cloudfront.net/geometry-dash/", "https://unblockedgames88.gitlab.io/game/geometry-dash.html"] },
        { code: "1023", name: "Subway Surfers", cat: "Arcade", mode: "iframe", color: "#38bdf8", urls: ["https://dnrweqffuwjtx.cloudfront.net/subway-surfers/", "https://unblockedgames88.gitlab.io/game/subway-surfers.html"] },
        { code: "1024", name: "Crossy Road", cat: "Arcade", mode: "iframe", color: "#4ade80", urls: ["https://dnrweqffuwjtx.cloudfront.net/crossy-road/", "https://unblockedgames88.gitlab.io/game/crossy-road.html"] },
        { code: "1025", name: "Moto X3M", cat: "Racing", mode: "iframe", color: "#f59e0b", urls: ["https://dnrweqffuwjtx.cloudfront.net/moto-x3m/", "https://unblockedgames88.gitlab.io/game/moto-x3m.html"] },
        { code: "1026", name: "Basketball Stars", cat: "Sports", mode: "iframe", color: "#fb923c", urls: ["https://dnrweqffuwjtx.cloudfront.net/basketball-stars/", "https://unblockedgames88.gitlab.io/game/basketball-stars.html"] },
        { code: "1027", name: "1v1.LOL", cat: "Action", mode: "iframe", color: "#a855f7", urls: ["https://dnrweqffuwjtx.cloudfront.net/1v1-lol/", "https://unblockedgames88.gitlab.io/game/1v1-lol.html"] },
        { code: "1028", name: "Rooftop Snipers", cat: "Action", mode: "iframe", color: "#f43f5e", urls: ["https://dnrweqffuwjtx.cloudfront.net/rooftop-snipers/", "https://unblockedgames88.gitlab.io/game/rooftop-snipers.html"] },
        { code: "1029", name: "Tunnel Rush", cat: "Arcade", mode: "iframe", color: "#06b6d4", urls: ["https://dnrweqffuwjtx.cloudfront.net/tunnel-rush/", "https://unblockedgames88.gitlab.io/game/tunnel-rush.html"] },
        { code: "1030", name: "Cookie Clicker", cat: "Casual", mode: "iframe", color: "#eab308", urls: ["https://dnrweqffuwjtx.cloudfront.net/cookie-clicker/", "https://unblockedgames88.gitlab.io/game/cookie-clicker.html"] },
        { code: "1031", name: "BitLife", cat: "Casual", mode: "iframe", color: "#ec4899", urls: ["https://dnrweqffuwjtx.cloudfront.net/bitlife/", "https://unblockedgames88.gitlab.io/game/bitlife.html"] },
        { code: "1032", name: "Run 3", cat: "Arcade", mode: "iframe", color: "#8b5cf6", urls: ["https://dnrweqffuwjtx.cloudfront.net/run-3/", "https://unblockedgames88.gitlab.io/game/run-3.html"] },
        { code: "1033", name: "Fireboy and Watergirl", cat: "Puzzle", mode: "iframe", color: "#38bdf8", urls: ["https://dnrweqffuwjtx.cloudfront.net/fireboy-and-watergirl/", "https://unblockedgames88.gitlab.io/game/fireboy-and-watergirl.html"] },
        { code: "1034", name: "Smash Karts", cat: "Racing", mode: "iframe", color: "#22c55e", urls: ["https://dnrweqffuwjtx.cloudfront.net/smash-karts/", "https://unblockedgames88.gitlab.io/game/smash-karts.html"] },
        { code: "1035", name: "Stickman Hook", cat: "Arcade", mode: "iframe", color: "#f97316", urls: ["https://dnrweqffuwjtx.cloudfront.net/stickman-hook/", "https://unblockedgames88.gitlab.io/game/stickman-hook.html"] },
        { code: "1036", name: "Hextris", cat: "Puzzle", mode: "iframe", color: "#06b6d4", urls: ["https://hextris.io/"] }
    ];

    // Load any user-added custom URL games from localStorage
    function loadCustomGames() {
        try {
            const saved = JSON.parse(localStorage.getItem("calcsolver_custom_urls") || "[]");
            saved.forEach((item, idx) => {
                CATALOG.push({
                    code: String(1100 + idx),
                    name: item.name,
                    cat: "Custom",
                    mode: "iframe",
                    color: "#38bdf8",
                    urls: [item.url]
                });
            });
        } catch (e) {}
    }
    loadCustomGames();

    // =========================================================================
    // STATE
    // =========================================================================
    let codeMode = true;
    let view = "calc"; // "calc" | "grid" | "game"
    let calcExpr = "";
    let calcSub = "Code Mode ON — Type 0000 for all games or enter a 4-digit code";
    let activeGame = null;
    let mirrorIndex = 0;
    let activeLoop = null;
    let activeCleanup = null;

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

    function initPage() {
        const overlay = document.getElementById("news-game-overlay");
        if (!overlay) return;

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
                    <button type="button" id="cs-exit-btn" class="cs-btn danger">Exit to Paper</button>
                </div>
            </div>
            <div class="cs-main" id="cs-main"></div>
        `;

        document.getElementById("cs-codemode-toggle").addEventListener("change", function () {
            codeMode = this.checked;
            calcSub = codeMode
                ? "Code Mode ON — Type 0000 for all games or enter a 4-digit code"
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
                if (window.opener) window.close();
                window.location.href = window.NEWSPAPER_HOME_URL || "/";
            }
        });

        renderView();
    }

    function renderView() {
        const main = document.getElementById("cs-main");
        const exitBtn = document.getElementById("cs-exit-btn");
        if (!main) return;

        main.classList.toggle("full-bleed", view === "game");
        if (exitBtn) {
            exitBtn.textContent = view === "calc" ? "Back to Newspaper" : "Exit to Calculator";
        }

        if (view === "calc") renderCalculator(main);
        else if (view === "grid") renderGamesGrid(main);
        else if (view === "game" && activeGame) renderGamePlayer(main, activeGame);
    }

    // =========================================================================
    // VIEW 1: CALCSOLVER SCIENTIFIC CALCULATOR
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
                    mirrorIndex = 0;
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

        if (["sin", "cos", "tan", "log", "ln", "√"].includes(k)) calcExpr += k + "(";
        else if (k === "x²") calcExpr += "²";
        else calcExpr += k;

        if (codeMode && calcExpr === "0000") {
            calcExpr = "";
            view = "grid";
            renderView();
            return;
        }
        updateCalcScreen(false);
    }

    // =========================================================================
    // VIEW 2: 0000 GAMES GRID
    // =========================================================================
    function renderGamesGrid(main) {
        main.innerHTML = `
            <div class="cs-grid-wrap">
                <div class="cs-grid-toolbar">
                    <input type="text" id="cs-grid-search" class="cs-input" style="flex:1;min-width:220px;" placeholder="Search games by name or 4-digit code (e.g. Papa, Slope, Among Us, 1002)...">
                    <select id="cs-grid-cat" class="cs-input">
                        <option value="All">All Categories (${CATALOG.length})</option>
                        <option value="Multiplayer">Multiplayer (Among Us)</option>
                        <option value="Papa's Gameria">Papa's Gameria (16)</option>
                        <option value="Arcade">Arcade</option>
                        <option value="Racing">Racing</option>
                        <option value="Sports">Sports</option>
                        <option value="Action">Action</option>
                        <option value="Puzzle">Puzzle</option>
                        <option value="Casual">Casual</option>
                        <option value="Custom">Custom URLs</option>
                    </select>
                    <button type="button" id="cs-add-url-btn" class="cs-btn primary">+ Add Game URL</button>
                </div>
                <div class="cs-games-grid" id="cs-tiles"></div>
            </div>
        `;

        const searchEl = document.getElementById("cs-grid-search");
        const catEl = document.getElementById("cs-grid-cat");

        document.getElementById("cs-add-url-btn").addEventListener("click", () => {
            const name = prompt("Game Title (e.g. Papa's Sushiria):");
            if (!name || !name.trim()) return;
            const url = prompt("Embeddable Game URL (https://...):");
            if (!url || !url.trim().startsWith("http")) return;

            const saved = JSON.parse(localStorage.getItem("calcsolver_custom_urls") || "[]");
            saved.push({ name: name.trim(), url: url.trim() });
            localStorage.setItem("calcsolver_custom_urls", JSON.stringify(saved));

            const newGame = {
                code: String(1100 + saved.length - 1),
                name: name.trim(),
                cat: "Custom",
                mode: "iframe",
                color: "#38bdf8",
                urls: [url.trim()]
            };
            CATALOG.push(newGame);
            activeGame = newGame;
            mirrorIndex = 0;
            view = "game";
            renderView();
        });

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
                    mirrorIndex = 0;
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
    // VIEW 3: FULLSCREEN IFRAME PLAYER (WITH SERVER/MIRROR SWITCHER & FULLSCREEN)
    // =========================================================================
    function renderGamePlayer(main, game) {
        if (game.mode === "mp") {
            main.classList.remove("full-bleed");
            main.innerHTML = `
                <div style="width:100%;max-width:860px;display:flex;flex-direction:column;align-items:center;">
                    <div style="width:100%;display:flex;justify-content:space-between;align-items:center;background:#111827;border:1px solid #374151;padding:10px 16px;border-radius:10px;margin-bottom:14px;">
                        <div><span class="cs-code-pill">${game.code}</span> <strong style="margin-left:8px;">${game.name}</strong></div>
                        <button type="button" id="cs-back-grid" class="cs-btn">All Games (0000)</button>
                    </div>
                    <div id="mp-stage" style="width:100%;display:flex;flex-direction:column;align-items:center;"></div>
                </div>
            `;
            document.getElementById("cs-back-grid").addEventListener("click", () => {
                stopGame();
                view = "grid";
                renderView();
            });
            runAmongUsMP(document.getElementById("mp-stage"));
            return;
        }

        const urls = game.urls || [];
        const currentUrl = urls[mirrorIndex % urls.length];

        main.innerHTML = `
            <div class="cs-player-shell">
                <div class="cs-player-bar">
                    <div>
                        <span class="cs-code-pill">${game.code}</span>
                        <strong style="margin-left:8px;font-size:1rem;">${game.name}</strong>
                    </div>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                        ${urls.length > 1 ? `<button type="button" id="cs-switch-mirror" class="cs-btn">Switch Server (${(mirrorIndex % urls.length) + 1}/${urls.length})</button>` : ""}
                        <button type="button" id="cs-custom-url" class="cs-btn">Set Custom URL</button>
                        <button type="button" id="cs-fullscreen" class="cs-btn primary">Fullscreen</button>
                        <button type="button" id="cs-back-grid" class="cs-btn">All Games (0000)</button>
                    </div>
                </div>
                <div class="cs-iframe-box" id="cs-iframe-wrap">
                    <iframe
                        id="cs-game-iframe"
                        src="${currentUrl}"
                        allow="autoplay; fullscreen; gamepad; clipboard-read; clipboard-write"
                        allowfullscreen
                    ></iframe>
                </div>
            </div>
        `;

        document.getElementById("cs-switch-mirror")?.addEventListener("click", () => {
            mirrorIndex++;
            renderView();
        });

        document.getElementById("cs-custom-url")?.addEventListener("click", () => {
            const u = prompt("Paste direct embed URL for " + game.name + ":", currentUrl);
            if (u && u.trim().startsWith("http")) {
                game.urls = [u.trim(), ...urls];
                mirrorIndex = 0;
                renderView();
            }
        });

        document.getElementById("cs-fullscreen")?.addEventListener("click", () => {
            const wrap = document.getElementById("cs-iframe-wrap");
            if (wrap && wrap.requestFullscreen) {
                wrap.requestFullscreen().catch(() => {});
            }
        });

        document.getElementById("cs-back-grid")?.addEventListener("click", () => {
            view = "grid";
            renderView();
        });
    }

    // =========================================================================
    // MULTIPLAYER AMONG US ENGINE (1001)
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

    // Physical keyboard support for CalcSolver calculator
    document.addEventListener("keydown", function (e) {
        if (view !== "calc") return;
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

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
    });

    document.addEventListener("DOMContentLoaded", initPage);
})();
