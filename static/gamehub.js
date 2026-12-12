(function () {
    const PAPAS_GAMES = [
        { id: "papa-pizzeria", name: "Papa's Pizzeria", dish: "Pizza", base: "Crispy Dough + Marinara", toppings: ["Pepperoni", "Mushrooms", "Olives", "Extra Cheese", "Basil"], cookLabel: "Bake in Brick Oven", finishLabel: "Slice & Box" },
        { id: "papa-burgeria", name: "Papa's Burgeria", dish: "Burger", base: "Toasted Brioche Bun", toppings: ["Beef Patty", "Cheddar", "Lettuce", "Tomato", "Pickles"], cookLabel: "Flip on Grill", finishLabel: "Stack & Serve" },
        { id: "papa-tacomia", name: "Papa's Taco Mia", dish: "Taco", base: "Crunchy Corn Shell", toppings: ["Seasoned Beef", "Salsa", "Guacamole", "Shredded Cheese", "Sour Cream"], cookLabel: "Skillet Sear", finishLabel: "Plate & Garnish" },
        { id: "papa-freezeria", name: "Papa's Freezeria", dish: "Sundae", base: "Vanilla Soft Serve", toppings: ["Strawberry Syrup", "Chocolate Chips", "Whipped Cream", "Cherry", "Crushed Nuts"], cookLabel: "Blend Cup", finishLabel: "Top & Serve" },
        { id: "papa-pancakeria", name: "Papa's Pancakeria", dish: "Pancakes", base: "Buttermilk Stack", toppings: ["Maple Syrup", "Butter Pat", "Blueberries", "Banana Slices", "Whipped Cream"], cookLabel: "Griddle Flip", finishLabel: "Plate Breakfast" },
        { id: "papa-wingeria", name: "Papa's Wingeria", dish: "Wings", base: "Crispy Chicken Wings", toppings: ["Buffalo Sauce", "Honey BBQ", "Ranch Dip", "Celery Sticks", "Sesame Seeds"], cookLabel: "Deep Fry", finishLabel: "Arrange Platter" },
        { id: "papa-hotdoggeria", name: "Papa's Hot Doggeria", dish: "Hot Dog", base: "Steamed Stadium Bun", toppings: ["Grilled Frank", "Yellow Mustard", "Relish", "Chili", "Diced Onions"], cookLabel: "Roller Grill", finishLabel: "Wrap & Serve" },
        { id: "papa-cupcakeria", name: "Papa's Cupcakeria", dish: "Cupcakes", base: "Golden Batter Liner", toppings: ["Vanilla Frosting", "Rainbow Sprinkles", "Chocolate Drizzle", "Cherry", "Sugar Star"], cookLabel: "Bake Tray", finishLabel: "Frost & Box" },
        { id: "papa-pastaria", name: "Papa's Pastaria", dish: "Pasta", base: "Al Dente Penne", toppings: ["Alfredo Sauce", "Marinara", "Meatballs", "Parmesan", "Garlic Bread"], cookLabel: "Boil Pot", finishLabel: "Bowl & Serve" },
        { id: "papa-donuteria", name: "Papa's Donuteria", dish: "Donuts", base: "Raised Yeast Ring", toppings: ["Pink Glaze", "Chocolate Icing", "Sprinkles", "Custard Fill", "Powdered Sugar"], cookLabel: "Fry & Flip", finishLabel: "Glaze & Box" },
        { id: "papa-cheeseria", name: "Papa's Cheeseria", dish: "Grilled Cheese", base: "Sourdough Slices", toppings: ["Sharp Cheddar", "Swiss", "Crispy Bacon", "Tomato", "Pickle Spear"], cookLabel: "Press on Griddle", finishLabel: "Diagonal Cut" },
        { id: "papa-bakeria", name: "Papa's Bakeria", dish: "Pie", base: "Flaky Butter Crust", toppings: ["Apple Filling", "Cherry Filling", "Lattice Top", "Whipped Cream", "Cinnamon"], cookLabel: "Bake Pie", finishLabel: "Slice & Serve" },
        { id: "papa-sushiria", name: "Papa's Sushiria", dish: "Sushi Roll", base: "Nori & Sushi Rice", toppings: ["Salmon", "Avocado", "Cucumber", "Spicy Mayo", "Sesame Seeds"], cookLabel: "Roll & Slice", finishLabel: "Plate with Tea" },
        { id: "papa-scooperia", name: "Papa's Scooperia", dish: "Cookie Sundae", base: "Warm Chocolate Chip Cookie", toppings: ["Mint Scoop", "Fudge Sauce", "Caramel", "Sprinkles", "Wafer Stick"], cookLabel: "Bake Cookie", finishLabel: "Scoop & Serve" },
        { id: "papa-mocharia", name: "Papa's Mocharia", dish: "Cannoli & Latte", base: "Espresso & Milk", toppings: ["Mocha Syrup", "Steamed Foam", "Cinnamon Dust", "Ricotta Shell", "Choc Chips"], cookLabel: "Brew & Steam", finishLabel: "Layer & Serve" },
        { id: "papa-cluckeria", name: "Papa's Cluckeria", dish: "Chicken Sandwich", base: "Toasted Potato Roll", toppings: ["Crispy Filet", "Spicy Mayo", "Pickles", "Coleslaw", "Pepper Jack"], cookLabel: "Pressure Fry", finishLabel: "Assemble & Serve" }
    ];

    const CATALOG = [
        // --- MULTIPLAYER SOCIAL DEDUCTION ---
        { code: "#1001", id: "among-us-mp", name: "Starship Sabotage (Among Us Multiplayer)", category: "Multiplayer", engine: "amongus", color: "#ef4444", desc: "Live multiplayer rooms! Create/join a room code, complete tasks, call Emergency Meetings, and vote out the Impostor." },

        // --- ALL CALCSOLVER GAMES ---
        { code: "#1002", id: "cs-speed-math", name: "CalcSolver: Speed Math (60s)", category: "CalcSolver", engine: "cs_speed", mode: "mixed", color: "#38bdf8", desc: "60 seconds of rapid arithmetic with streak combo multipliers." },
        { code: "#1003", id: "cs-speed-easy", name: "CalcSolver: Speed Math — Sprint", category: "CalcSolver", engine: "cs_speed", mode: "easy", color: "#22c55e", desc: "Fast-paced addition and subtraction combo sprint." },
        { code: "#1004", id: "cs-speed-hard", name: "CalcSolver: Speed Math — Master", category: "CalcSolver", engine: "cs_speed", mode: "hard", color: "#f59e0b", desc: "High-speed multiplication, division, and two-step mental math." },
        { code: "#1005", id: "cs-times-mixed", name: "CalcSolver: Times Table Rush (Mixed)", category: "CalcSolver", engine: "cs_times", table: 0, color: "#a855f7", desc: "Beat the clock across all multiplication tables (1–12) to earn 3 stars." },
        { code: "#1006", id: "cs-times-7", name: "CalcSolver: Times Table Rush (7s & 8s)", category: "CalcSolver", engine: "cs_times", table: 7, color: "#ec4899", desc: "Focused speed drill on tricky 7 and 8 times tables." },
        { code: "#1007", id: "cs-times-12", name: "CalcSolver: Times Table Rush (12s)", category: "CalcSolver", engine: "cs_times", table: 12, color: "#06b6d4", desc: "Master the 12x multiplication table for a 3-star rating." },
        { code: "#1008", id: "cs-number-merge", name: "CalcSolver: Number Merge (2048 + Undo)", category: "CalcSolver", engine: "cs_merge", color: "#f59e0b", desc: "Swipe/Arrow keys to merge equal powers of 2 up to 2048 with Undo support." },
        { code: "#1009", id: "cs-math-quest", name: "CalcSolver: Math Quest (10 Levels + Solutions)", category: "CalcSolver", engine: "cs_quest", color: "#10b981", desc: "10 levels: Arithmetic, Percentages, Fractions, Primes, Linear & Quadratic Equations with worked solutions!" },

        // --- ALL PAPA'S GAMERIA GAMES ---
        ...PAPAS_GAMES.map((p, idx) => ({
            code: "#" + (1010 + idx),
            id: p.id,
            name: p.name,
            category: "Papa's Gameria",
            engine: "papas",
            papaConfig: p,
            color: "#f97316",
            desc: `Run ${p.name}! Take customer orders, build ${p.dish}, ${p.cookLabel.toLowerCase()} with exact timing, and earn tips.`
        }))
    ];

    let currentCat = "All";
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

    function createHubDOM() {
        if (document.getElementById("news-game-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "news-game-overlay";
        overlay.innerHTML = `
            <div class="gh-topbar">
                <div class="gh-title">Archive Reading Room &mdash; CalcSolver, Multiplayer &amp; Papa's Gameria</div>
                <div class="gh-controls">
                    <select id="gh-cat" class="gh-search">
                        <option value="All">All Games (${CATALOG.length})</option>
                        <option value="Multiplayer">Multiplayer (Among Us)</option>
                        <option value="CalcSolver">CalcSolver Games (8)</option>
                        <option value="Papa's Gameria">Papa's Gameria (16)</option>
                    </select>
                    <input type="text" id="gh-filter" class="gh-search" placeholder="Search games...">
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
        document.getElementById("gh-filter").addEventListener("input", renderList);
        document.getElementById("gh-cat").addEventListener("change", function () {
            currentCat = this.value;
            renderList();
        });

        renderList();
        launchGame(CATALOG[0]);
    }

    function renderList() {
        const list = document.getElementById("gh-list");
        const q = (document.getElementById("gh-filter")?.value || "").trim().toLowerCase();
        if (!list) return;
        list.innerHTML = "";

        CATALOG.filter(g => {
            const matchCat = currentCat === "All" || g.category === currentCat;
            const matchText = !q || g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) || g.code.includes(q);
            return matchCat && matchText;
        }).forEach(game => {
            const div = document.createElement("div");
            div.className = "gh-game-item";
            div.dataset.id = game.id;
            div.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${game.name}</strong>
                    <span style="font-size:0.72rem;color:#9ca3af;">${game.code}</span>
                </div>
                <div style="font-size:0.75rem;color:${game.color};margin-top:2px;">${game.category}</div>
            `;
            div.addEventListener("click", () => launchGame(game));
            list.appendChild(div);
        });
    }

    function launchGame(game) {
        stopGame();
        document.querySelectorAll(".gh-game-item").forEach(el => {
            el.classList.toggle("active", el.dataset.id === game.id);
        });

        const stage = document.getElementById("gh-stage");
        if (!stage) return;

        const header = `
            <div style="text-align:center;max-width:650px;margin-bottom:12px;">
                <span style="font-size:0.78rem;color:${game.color};text-transform:uppercase;letter-spacing:1px;">
                    ${game.code} &bull; ${game.category}
                </span>
                <h2 style="margin:4px 0;">${game.name}</h2>
                <p style="margin:0;font-size:0.86rem;color:#cbd5e1;">${game.desc}</p>
            </div>
        `;

        if (game.engine === "amongus") runAmongUsMP(stage, header);
        else if (game.engine === "cs_speed") runCalcSpeedMath(stage, header, game);
        else if (game.engine === "cs_times") runCalcTimesRush(stage, header, game);
        else if (game.engine === "cs_merge") runCalcNumberMerge(stage, header, game);
        else if (game.engine === "cs_quest") runCalcMathQuest(stage, header, game);
        else if (game.engine === "papas") runPapasGameria(stage, header, game.papaConfig);
    }

    // =========================================================================
    // 1. MULTIPLAYER AMONG US ("STARSHIP SABOTAGE")
    // =========================================================================
    function runAmongUsMP(stage, header) {
        let pid = sessionStorage.getItem("ss_pid") || Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("ss_pid", pid);
        let roomCode = "";
        let roomState = null;
        let keys = {};

        stage.innerHTML = `
            ${header}
            <div id="au-lobby" style="background:#181b24;border:1px solid #3a4054;padding:20px;border-radius:10px;width:100%;max-width:460px;">
                <div style="margin-bottom:12px;">
                    <label style="display:block;font-size:0.8rem;margin-bottom:4px;">Your Crewmate Name</label>
                    <input id="au-name" class="gh-search" style="width:100%;box-sizing:border-box;" placeholder="Enter name..." value="Player_${pid.slice(0,3)}">
                </div>
                <div style="display:flex;gap:8px;margin-bottom:14px;">
                    <button id="au-create" class="gh-btn" style="flex:1;background:#2563eb;">Create Multiplayer Room</button>
                </div>
                <div style="display:flex;gap:8px;">
                    <input id="au-code-in" class="gh-search" style="flex:1;text-transform:uppercase;" placeholder="4-Letter Room Code">
                    <button id="au-join" class="gh-btn">Join Room</button>
                </div>
                <div id="au-err" style="color:#f87171;font-size:0.85rem;margin-top:8px;"></div>
            </div>
            <div id="au-arena" style="display:none;width:100%;max-width:780px;gap:14px;flex-wrap:wrap;justify-content:center;">
                <div>
                    <div id="au-hud" style="display:flex;justify-content:space-between;align-items:center;background:#181b24;padding:8px 12px;border-radius:8px;margin-bottom:8px;font-size:0.88rem;"></div>
                    <canvas id="au-cv" class="gh-canvas" width="500" height="360"></canvas>
                    <div id="au-actions" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"></div>
                </div>
                <div style="width:240px;background:#181b24;border:1px solid #3a4054;border-radius:8px;padding:10px;display:flex;flex-direction:column;height:420px;">
                    <div style="font-weight:bold;border-bottom:1px solid #2d3242;padding-bottom:6px;margin-bottom:6px;">Ship Comms &amp; Voting</div>
                    <div id="au-vote-box" style="margin-bottom:8px;"></div>
                    <div id="au-chat-log" style="flex:1;overflow-y:auto;font-size:0.8rem;line-height:1.4;margin-bottom:8px;"></div>
                    <form id="au-chat-form" style="display:flex;gap:4px;">
                        <input id="au-chat-in" class="gh-search" style="flex:1;padding:4px 8px;" placeholder="Message crew...">
                        <button type="submit" class="gh-btn" style="padding:4px 10px;">Send</button>
                    </form>
                </div>
            </div>
        `;

        const TASK_ZONES = [
            { x: 70, y: 70, label: "Wiring" },
            { x: 430, y: 70, label: "Shields" },
            { x: 70, y: 290, label: "Engine" },
            { x: 430, y: 290, label: "Nav" }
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
            else document.getElementById("au-err").textContent = data.error || "Could not join room.";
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
                    if (keys["s"] || keys["arrowdown"]) me.y = Math.min(335, me.y + 4);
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

            const hud = document.getElementById("au-hud");
            const roleText = roomState.phase === "lobby"
                ? "LOBBY"
                : me.role === "impostor"
                    ? "<span style='color:#ef4444;font-weight:bold;'>IMPOSTOR</span>"
                    : "<span style='color:#38bdf8;font-weight:bold;'>CREWMATE</span>";
            hud.innerHTML = `
                <span>Room: <strong>${roomState.code}</strong> (${Object.keys(roomState.players).length} players)</span>
                <span>Role: ${roleText}</span>
                <span>Tasks: ${roomState.tasks_done}/${roomState.tasks_goal}</span>
            `;

            const actions = document.getElementById("au-actions");
            actions.innerHTML = "";
            if (roomState.phase === "lobby" || roomState.phase === "gameover") {
                if (roomState.host === pid) {
                    const startBtn = document.createElement("button");
                    startBtn.className = "gh-btn";
                    startBtn.style.background = "#16a34a";
                    startBtn.textContent = roomState.phase === "gameover" ? "Play Again" : "Start Match";
                    startBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "start" });
                    actions.appendChild(startBtn);
                } else {
                    actions.innerHTML = "<span style='font-size:0.85rem;color:#94a3b8;'>Waiting for host to start match...</span>";
                }
            } else if (roomState.phase === "playing" && me.alive) {
                const nearTask = TASK_ZONES.find(z => Math.hypot(me.x - z.x, me.y - z.y) < 48);
                if (me.role === "crew" && nearTask) {
                    const tBtn = document.createElement("button");
                    tBtn.className = "gh-btn";
                    tBtn.style.background = "#2563eb";
                    tBtn.textContent = "Complete " + nearTask.label + " Task";
                    tBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "task" });
                    actions.appendChild(tBtn);
                }
                if (me.role === "impostor") {
                    const victim = Object.values(roomState.players).find(
                        p => p.id !== pid && p.alive && p.role !== "impostor" && Math.hypot(me.x - p.x, me.y - p.y) < 55
                    );
                    if (victim) {
                        const kBtn = document.createElement("button");
                        kBtn.className = "gh-btn danger";
                        kBtn.textContent = "Eliminate " + victim.name;
                        kBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "kill", target: victim.id });
                        actions.appendChild(kBtn);
                    }
                }
                const mBtn = document.createElement("button");
                mBtn.className = "gh-btn";
                mBtn.textContent = "Emergency Meeting";
                mBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "meeting" });
                actions.appendChild(mBtn);
            }

            // Voting UI during meeting
            const voteBox = document.getElementById("au-vote-box");
            voteBox.innerHTML = "";
            if (roomState.phase === "meeting" && me.alive) {
                voteBox.innerHTML = "<div style='font-size:0.78rem;color:#fbbf24;margin-bottom:4px;'>VOTE TO EJECT:</div>";
                Object.values(roomState.players).filter(p => p.alive).forEach(p => {
                    const vb = document.createElement("button");
                    vb.className = "gh-btn";
                    vb.style.cssText = "padding:3px 7px;font-size:0.75rem;margin:2px;";
                    vb.textContent = p.name + (me.voted === p.id ? " ✓" : "");
                    vb.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "vote", vote_for: p.id });
                    voteBox.appendChild(vb);
                });
                const sb = document.createElement("button");
                sb.className = "gh-btn";
                sb.style.cssText = "padding:3px 7px;font-size:0.75rem;margin:2px;";
                sb.textContent = "Skip" + (me.voted === "skip" ? " ✓" : "");
                sb.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "vote", vote_for: "skip" });
                voteBox.appendChild(sb);
            }

            // Chat log
            const chatLog = document.getElementById("au-chat-log");
            chatLog.innerHTML = roomState.chat.map(c => `<div><strong>${c.sender}:</strong> ${c.text}</div>`).join("");
            chatLog.scrollTop = chatLog.scrollHeight;

            // Draw Ship Canvas
            const cv = document.getElementById("au-cv");
            if (!cv) return;
            const ctx = cv.getContext("2d");
            ctx.fillStyle = "#0b0f17";
            ctx.fillRect(0, 0, 500, 360);

            // Cafeteria & Hallways
            ctx.strokeStyle = "#334155";
            ctx.lineWidth = 3;
            ctx.strokeRect(20, 20, 460, 320);
            ctx.beginPath();
            ctx.arc(250, 180, 42, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.arc(250, 180, 10, 0, Math.PI * 2);
            ctx.fill();

            // Task Stations
            TASK_ZONES.forEach(z => {
                ctx.fillStyle = "#eab308";
                ctx.fillRect(z.x - 14, z.y - 14, 28, 28);
                ctx.fillStyle = "#fff";
                ctx.font = "11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(z.label, z.x, z.y + 26);
            });

            // Players
            Object.values(roomState.players).forEach(p => {
                if (!p.alive && p.id !== pid) return;
                ctx.globalAlpha = p.alive ? 1 : 0.4;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.roundRect(p.x - 12, p.y - 16, 24, 30, 10);
                ctx.fill();
                // Visor
                ctx.fillStyle = "#bae6fd";
                ctx.fillRect(p.x - 4, p.y - 10, 14, 8);
                // Name tag
                ctx.fillStyle = (me.role === "impostor" && p.role === "impostor") ? "#f87171" : "#fff";
                ctx.font = "bold 11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(p.name, p.x, p.y - 22);
                ctx.globalAlpha = 1;
            });

            if (roomState.phase === "gameover") {
                ctx.fillStyle = "rgba(0,0,0,0.78)";
                ctx.fillRect(0, 130, 500, 95);
                ctx.fillStyle = "#facc15";
                ctx.font = "bold 20px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(roomState.winner, 250, 185);
            }
        }
    }

    // =========================================================================
    // 2. CALCSOLVER GAMES (SPEED MATH, TIMES TABLE RUSH, NUMBER MERGE, MATH QUEST)
    // =========================================================================
    function runCalcSpeedMath(stage, header, game) {
        let timeLeft = 60, score = 0, combo = 1, answer = 0;

        function nextProblem() {
            let a, b, op;
            if (game.mode === "easy") {
                a = Math.floor(Math.random() * 25) + 1;
                b = Math.floor(Math.random() * 25) + 1;
                op = Math.random() < 0.5 ? "+" : "-";
                if (op === "-" && b > a) [a, b] = [b, a];
                answer = op === "+" ? a + b : a - b;
            } else if (game.mode === "hard") {
                a = Math.floor(Math.random() * 15) + 4;
                b = Math.floor(Math.random() * 12) + 3;
                op = Math.random() < 0.6 ? "×" : "÷";
                if (op === "×") answer = a * b;
                else { answer = a; a = a * b; }
            } else {
                const ops = ["+", "-", "×"];
                op = ops[Math.floor(Math.random() * ops.length)];
                a = Math.floor(Math.random() * 20) + 2;
                b = Math.floor(Math.random() * 12) + 2;
                if (op === "-" && b > a) [a, b] = [b, a];
                answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
            }
            const qEl = document.getElementById("cs-q");
            if (qEl) qEl.textContent = `${a} ${op} ${b} = ?`;
        }

        stage.innerHTML = `
            ${header}
            <div style="background:#181b24;border:1px solid #3a4054;padding:24px;border-radius:10px;text-align:center;width:100%;max-width:400px;">
                <div id="cs-hud" style="display:flex;justify-content:space-between;margin-bottom:16px;font-weight:bold;">
                    <span>Time: 60s</span><span>Combo: 1x</span><span>Score: 0</span>
                </div>
                <div id="cs-q" style="font-size:2.2rem;font-weight:bold;margin:18px 0;color:${game.color};"></div>
                <form id="cs-form" style="display:flex;gap:8px;justify-content:center;">
                    <input type="number" id="cs-in" class="gh-search" style="font-size:1.3rem;width:140px;text-align:center;" autofocus>
                    <button type="submit" class="gh-btn">Submit</button>
                </form>
            </div>
        `;
        nextProblem();
        document.getElementById("cs-in").focus();

        document.getElementById("cs-form").addEventListener("submit", (e) => {
            e.preventDefault();
            if (timeLeft <= 0) return;
            const inp = document.getElementById("cs-in");
            const val = parseInt(inp.value, 10);
            inp.value = "";
            if (val === answer) {
                score += 10 * combo;
                combo = Math.min(8, combo + 1);
            } else {
                combo = 1;
            }
            document.getElementById("cs-hud").innerHTML = `<span>Time: ${timeLeft}s</span><span>Combo: ${combo}x</span><span>Score: ${score}</span>`;
            nextProblem();
        });

        activeLoop = setInterval(() => {
            timeLeft--;
            document.getElementById("cs-hud").innerHTML = `<span>Time: ${timeLeft}s</span><span>Combo: ${combo}x</span><span>Score: ${score}</span>`;
            if (timeLeft <= 0) {
                stopGame();
                document.getElementById("cs-q").textContent = `Final Score: ${score}`;
            }
        }, 1000);
    }

    function runCalcTimesRush(stage, header, game) {
        let count = 0, total = 15, correct = 0, start = Date.now(), ans = 0;

        function nextQ() {
            if (count >= total) {
                const sec = ((Date.now() - start) / 1000).toFixed(1);
                const stars = correct === total && sec < 30 ? "★★★ (3 Stars!)" : correct >= 12 ? "★★☆ (2 Stars)" : "★☆☆ (1 Star)";
                document.getElementById("tr-box").innerHTML = `<h3>Complete!</h3><p>${correct}/${total} correct in ${sec}s</p><div style="font-size:1.5rem;color:#facc15;">${stars}</div>`;
                return;
            }
            count++;
            const a = game.table ? (Math.random() < 0.5 ? game.table : game.table + 1) : Math.floor(Math.random() * 12) + 1;
            const b = Math.floor(Math.random() * 12) + 1;
            ans = a * b;
            document.getElementById("tr-prog").textContent = `Question ${count} of ${total} • Correct: ${correct}`;
            document.getElementById("tr-q").textContent = `${a} × ${b} = ?`;
        }

        stage.innerHTML = `
            ${header}
            <div id="tr-box" style="background:#181b24;border:1px solid #3a4054;padding:24px;border-radius:10px;text-align:center;width:100%;max-width:400px;">
                <div id="tr-prog" style="font-size:0.85rem;color:#94a3b8;"></div>
                <div id="tr-q" style="font-size:2.2rem;font-weight:bold;margin:18px 0;color:${game.color};"></div>
                <form id="tr-form" style="display:flex;gap:8px;justify-content:center;">
                    <input type="number" id="tr-in" class="gh-search" style="font-size:1.3rem;width:140px;text-align:center;">
                    <button type="submit" class="gh-btn">Go</button>
                </form>
            </div>
        `;
        nextQ();
        document.getElementById("tr-in").focus();
        document.getElementById("tr-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = document.getElementById("tr-in");
            if (parseInt(inp.value, 10) === ans) correct++;
            inp.value = "";
            nextQ();
        });
    }

    function runCalcNumberMerge(stage, header, game) {
        let board = [[2, 0, 0, 0], [0, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
        let history = [];

        stage.innerHTML = `
            ${header}
            <div style="margin-bottom:10px;display:flex;gap:10px;align-items:center;">
                <span>Use Arrow Keys</span>
                <button id="nm-undo" class="gh-btn">Undo Move</button>
            </div>
            <div id="nm-grid" style="display:grid;grid-template-columns:repeat(4,72px);gap:8px;background:#1f2430;padding:10px;border-radius:8px;"></div>
        `;

        function draw() {
            const g = document.getElementById("nm-grid");
            if (!g) return;
            g.innerHTML = "";
            board.flat().forEach(v => {
                const cell = document.createElement("div");
                cell.style.cssText = `height:72px;display:flex;align-items:center;justify-content:center;background:${v ? game.color : "#2d3446"};color:${v ? "#0f172a" : "#fff"};border-radius:6px;font-weight:bold;font-size:1.3rem;`;
                cell.textContent = v || "";
                g.appendChild(cell);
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
        document.getElementById("nm-undo").addEventListener("click", () => {
            if (history.length) {
                board = JSON.parse(history.pop());
                draw();
            }
        });
        function onKey(e) {
            if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
            e.preventDefault();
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
            if (JSON.stringify(board) !== prev) {
                history.push(prev);
                spawn();
                draw();
            }
        }
        window.addEventListener("keydown", onKey);
        activeCleanup = () => window.removeEventListener("keydown", onKey);
        draw();
    }

    function runCalcMathQuest(stage, header, game) {
        const LEVELS = [
            { topic: "Level 1: Arithmetic", q: "Compute: 18 × 6 - 14", a: "94", sol: "18 × 6 = 108, then 108 - 14 = 94." },
            { topic: "Level 2: Order of Operations", q: "Compute: 4 + 3 × (10 - 4)", a: "22", sol: "Parentheses first: 10 - 4 = 6. Then 3 × 6 = 18. Finally 4 + 18 = 22." },
            { topic: "Level 3: Percentages", q: "What is 25% of 160?", a: "40", sol: "25% = 0.25. 0.25 × 160 = 40." },
            { topic: "Level 4: Percent Change", q: "A $50 item increases by 20%. New price?", a: "60", sol: "20% of 50 is 10. 50 + 10 = 60." },
            { topic: "Level 5: Fractions", q: "Simplify 3/4 + 1/2 as a decimal", a: "1.25", sol: "3/4 = 0.75 and 1/2 = 0.50. 0.75 + 0.50 = 1.25." },
            { topic: "Level 6: Prime Numbers", q: "What is the smallest prime number greater than 20?", a: "23", sol: "21 = 3×7, 22 = 2×11, 23 has only divisors 1 and 23." },
            { topic: "Level 7: GCF & LCM", q: "Find the GCF of 24 and 36", a: "12", sol: "Factors of 24: 1,2,3,4,6,8,12,24. Factors of 36: 1,2,3,4,6,9,12,18,36. Greatest common = 12." },
            { topic: "Level 8: Linear Equations", q: "Solve for x: 3x + 7 = 28", a: "7", sol: "Subtract 7: 3x = 21. Divide by 3: x = 7." },
            { topic: "Level 9: Variables Both Sides", q: "Solve for x: 5x - 4 = 2x + 11", a: "5", sol: "Subtract 2x: 3x - 4 = 11. Add 4: 3x = 15. Divide by 3: x = 5." },
            { topic: "Level 10: Quadratics", q: "Positive root of x² - 5x - 14 = 0", a: "7", sol: "Factor as (x - 7)(x + 2) = 0, so x = 7 or x = -2. Positive root is 7." }
        ];
        let idx = 0;

        function renderLevel() {
            const box = document.getElementById("mq-box");
            if (idx >= LEVELS.length) {
                box.innerHTML = `<h3 style="color:#22c55e;">Math Quest Complete!</h3><p>You conquered all 10 CalcSolver Quest stages!</p>`;
                return;
            }
            const cur = LEVELS[idx];
            box.innerHTML = `
                <div style="font-size:0.85rem;color:${game.color};font-weight:bold;">${cur.topic} (${idx + 1}/10)</div>
                <div style="font-size:1.35rem;font-weight:bold;margin:14px 0;">${cur.q}</div>
                <form id="mq-form" style="display:flex;gap:8px;justify-content:center;">
                    <input id="mq-in" class="gh-search" style="width:140px;text-align:center;" placeholder="Answer">
                    <button type="submit" class="gh-btn">Check</button>
                </form>
                <div id="mq-sol" style="margin-top:12px;font-size:0.86rem;color:#fbbf24;"></div>
            `;
            document.getElementById("mq-form").addEventListener("submit", (e) => {
                e.preventDefault();
                const val = document.getElementById("mq-in").value.trim();
                if (val === cur.a) {
                    idx++;
                    renderLevel();
                } else {
                    document.getElementById("mq-sol").innerHTML = `Not quite! <strong>Worked Solution:</strong> ${cur.sol}`;
                }
            });
        }

        stage.innerHTML = `${header}<div id="mq-box" style="background:#181b24;border:1px solid #3a4054;padding:24px;border-radius:10px;text-align:center;width:100%;max-width:460px;"></div>`;
        renderLevel();
    }

    // =========================================================================
    // 3. ALL PAPA'S GAMERIA COOKING GAMES (4-STATION KITCHEN ENGINE)
    // =========================================================================
    function runPapasGameria(stage, header, cfg) {
        const CUSTOMERS = ["Cooper", "Penny", "Wally", "Rita", "Mitch", "Akari", "Alberto", "Clover"];
        let tips = 0, ordersServed = 0;
        let currentOrder = null;
        let selectedToppings = [];
        let cookProgress = 0;
        let station = "order"; // order, build, cook, serve

        function newCustomer() {
            const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
            const shuffled = [...cfg.toppings].sort(() => Math.random() - 0.5);
            const wanted = shuffled.slice(0, 3);
            const targetCook = [50, 75, 90][Math.floor(Math.random() * 3)];
            currentOrder = { customer: cust, wanted, targetCook };
            selectedToppings = [];
            cookProgress = 0;
            station = "order";
            renderKitchen();
        }

        function renderKitchen() {
            const box = document.getElementById("papa-kitchen");
            if (!box) return;

            const nav = `
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:10px;margin-bottom:14px;">
                    <div><strong>Tips:</strong> $${tips.toFixed(2)} &bull; <strong>Served:</strong> ${ordersServed}</div>
                    <div style="display:flex;gap:6px;">
                        <button class="gh-btn" data-st="order" style="${station === 'order' ? 'background:#2563eb;' : ''}">1. Order</button>
                        <button class="gh-btn" data-st="build" style="${station === 'build' ? 'background:#ea580c;' : ''}">2. Build</button>
                        <button class="gh-btn" data-st="cook" style="${station === 'cook' ? 'background:#dc2626;' : ''}">3. ${cfg.cookLabel.split(' ')[0]}</button>
                        <button class="gh-btn" data-st="serve" style="${station === 'serve' ? 'background:#16a34a;' : ''}">4. Serve</button>
                    </div>
                </div>
            `;

            const ticket = `
                <div style="background:#fef3c7;color:#1e293b;padding:12px;border-radius:6px;width:200px;text-align:left;font-family:monospace;">
                    <div style="font-weight:bold;border-bottom:1px dashed #64748b;padding-bottom:4px;">TICKET: ${currentOrder.customer}</div>
                    <div style="font-size:0.8rem;margin:6px 0;"><strong>Base:</strong> ${cfg.base}</div>
                    <div style="font-size:0.8rem;"><strong>Toppings:</strong></div>
                    <ul style="margin:4px 0 8px 16px;padding:0;font-size:0.8rem;">
                        ${currentOrder.wanted.map(t => `<li>${t}</li>`).join("")}
                    </ul>
                    <div style="font-size:0.8rem;"><strong>Target Cook:</strong> ${currentOrder.targetCook}%</div>
                </div>
            `;

            let workArea = "";
            if (station === "order") {
                workArea = `
                    <div style="flex:1;text-align:center;">
                        <h3>${currentOrder.customer} is ready to order!</h3>
                        <p>Review the ticket on the right, then head to the Build Station.</p>
                        <button id="papa-to-build" class="gh-btn" style="background:#ea580c;">Take Ticket &rarr; Build ${cfg.dish}</button>
                    </div>
                `;
            } else if (station === "build") {
                workArea = `
                    <div style="flex:1;">
                        <h4 style="margin-top:0;">Select Exact Ingredients for ${cfg.dish}:</h4>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
                            ${cfg.toppings.map(t => {
                                const active = selectedToppings.includes(t);
                                return `<button class="gh-btn papa-top" data-top="${t}" style="${active ? 'background:#16a34a;border-color:#4ade80;' : ''}">${active ? '✓ ' : '+ '}${t}</button>`;
                            }).join("")}
                        </div>
                        <div style="font-size:0.85rem;color:#cbd5e1;margin-bottom:12px;">
                            On ${cfg.dish}: ${selectedToppings.length ? selectedToppings.join(", ") : "None yet"}
                        </div>
                        <button id="papa-to-cook" class="gh-btn" style="background:#dc2626;">Send to ${cfg.cookLabel} &rarr;</button>
                    </div>
                `;
            } else if (station === "cook") {
                workArea = `
                    <div style="flex:1;text-align:center;">
                        <h4 style="margin-top:0;">${cfg.cookLabel} — Stop near ${currentOrder.targetCook}%!</h4>
                        <div style="width:100%;height:24px;background:#0f172a;border:1px solid #475569;border-radius:12px;overflow:hidden;margin:14px 0;">
                            <div id="papa-bar" style="width:${cookProgress}%;height:100%;background:#f97316;transition:width 0.1s;"></div>
                        </div>
                        <div id="papa-pct" style="font-size:1.3rem;font-weight:bold;margin-bottom:12px;">${cookProgress}%</div>
                        <button id="papa-pull" class="gh-btn" style="background:#16a34a;">Pull &amp; Move to ${cfg.finishLabel} &rarr;</button>
                    </div>
                `;
            } else {
                const matched = currentOrder.wanted.filter(w => selectedToppings.includes(w)).length;
                const extra = selectedToppings.filter(s => !currentOrder.wanted.includes(s)).length;
                const topScore = Math.max(0, Math.round(((matched - extra) / currentOrder.wanted.length) * 100));
                const cookDiff = Math.abs(cookProgress - currentOrder.targetCook);
                const cookScore = Math.max(0, 100 - cookDiff * 2);
                const totalScore = Math.round((topScore + cookScore) / 2);
                const earned = +(totalScore * 0.05).toFixed(2);

                workArea = `
                    <div style="flex:1;text-align:center;">
                        <h3 style="margin-top:0;">${currentOrder.customer}'s Evaluation</h3>
                        <p>Topping Accuracy: <strong>${topScore}%</strong> &bull; Cook Timing: <strong>${cookScore}%</strong></p>
                        <div style="font-size:1.4rem;color:#4ade80;font-weight:bold;margin-bottom:12px;">
                            Overall Score: ${totalScore}% (+$${earned.toFixed(2)} Tip!)
                        </div>
                        <button id="papa-next" class="gh-btn" style="background:#2563eb;" data-tip="${earned}">Serve Next Customer &rarr;</button>
                    </div>
                `;
            }

            box.innerHTML = `${nav}<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">${workArea}${ticket}</div>`;

            box.querySelectorAll("[data-st]").forEach(btn => {
                btn.addEventListener("click", () => {
                    stopGame();
                    station = btn.dataset.st;
                    renderKitchen();
                    if (station === "cook") startCookingTimer();
                });
            });

            document.getElementById("papa-to-build")?.addEventListener("click", () => {
                station = "build";
                renderKitchen();
            });

            box.querySelectorAll(".papa-top").forEach(btn => {
                btn.addEventListener("click", () => {
                    const t = btn.dataset.top;
                    if (selectedToppings.includes(t)) selectedToppings = selectedToppings.filter(x => x !== t);
                    else selectedToppings.push(t);
                    renderKitchen();
                });
            });

            document.getElementById("papa-to-cook")?.addEventListener("click", () => {
                station = "cook";
                renderKitchen();
                startCookingTimer();
            });

            document.getElementById("papa-pull")?.addEventListener("click", () => {
                stopGame();
                station = "serve";
                renderKitchen();
            });

            document.getElementById("papa-next")?.addEventListener("click", function () {
                tips += parseFloat(this.dataset.tip || "0");
                ordersServed++;
                newCustomer();
            });
        }

        function startCookingTimer() {
            stopGame();
            activeLoop = setInterval(() => {
                cookProgress = Math.min(100, cookProgress + 2);
                const bar = document.getElementById("papa-bar");
                const pct = document.getElementById("papa-pct");
                if (bar) bar.style.width = cookProgress + "%";
                if (pct) pct.textContent = cookProgress + "%";
                if (cookProgress >= 100) stopGame();
            }, 140);
        }

        stage.innerHTML = `${header}<div id="papa-kitchen" style="background:#181b24;border:1px solid #3a4054;padding:20px;border-radius:10px;width:100%;max-width:680px;"></div>`;
        newCustomer();
    }

    function openGameHub() {
        createHubDOM();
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
