(function () {
    const BUILTIN_GAMES = [
        { id: "snake", name: "Snake", tag: "Arcade" },
        { id: "clicker", name: "Speed Clicker", tag: "Reflex" },
        { id: "guess", name: "Number Guess (1-100)", tag: "Puzzle" },
        { id: "2048", name: "2048", tag: "Puzzle" },
        { id: "tictactoe", name: "Tic-Tac-Toe", tag: "Classic" }
    ];

    let activeLoop = null;
    let keyBuffer = "";

    function clearActiveLoop() {
        if (activeLoop) {
            clearInterval(activeLoop);
            activeLoop = null;
        }
    }

    function createHubDOM() {
        if (document.getElementById("news-game-overlay")) return;

        const overlay = document.createElement("div");
        overlay.id = "news-game-overlay";
        overlay.innerHTML = `
            <div class="gh-topbar">
                <div class="gh-title">Archive Reading Room — Quick Break</div>
                <div class="gh-controls">
                    <input type="text" id="gh-filter" class="gh-search" placeholder="Filter games...">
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
        document.getElementById("gh-filter").addEventListener("input", function () {
            renderGameList(this.value.trim().toLowerCase());
        });

        renderGameList("");
        loadGame("snake");
    }

    function renderGameList(filter) {
        const list = document.getElementById("gh-list");
        if (!list) return;
        list.innerHTML = "";

        BUILTIN_GAMES.filter(g => g.name.toLowerCase().includes(filter)).forEach(game => {
            const item = document.createElement("div");
            item.className = "gh-game-item";
            item.dataset.id = game.id;
            item.innerHTML = `<strong>${game.name}</strong><div style="font-size:0.78rem;color:#9ca3af;">${game.tag}</div>`;
            item.addEventListener("click", () => loadGame(game.id));
            list.appendChild(item);
        });
    }

    function loadGame(id) {
        clearActiveLoop();
        document.querySelectorAll(".gh-game-item").forEach(el => {
            el.classList.toggle("active", el.dataset.id === id);
        });

        const stage = document.getElementById("gh-stage");
        if (!stage) return;

        if (id === "snake") {
            stage.innerHTML = `
                <h3 style="margin-top:0;">Snake (Use Arrow Keys)</h3>
                <div id="snake-score" style="margin-bottom:10px;">Score: 0</div>
                <canvas id="snake-canvas" class="gh-canvas" width="400" height="400"></canvas>
            `;
            startSnake();
        } else if (id === "clicker") {
            let clicks = 0;
            let timeLeft = 10;
            let running = false;
            stage.innerHTML = `
                <h3 style="margin-top:0;">10-Second Speed Clicker</h3>
                <p id="clicker-status">Click the button to start!</p>
                <button id="clicker-btn" class="gh-btn" style="font-size:1.4rem;padding:24px 44px;">CLICK ME (0)</button>
            `;
            const btn = document.getElementById("clicker-btn");
            const status = document.getElementById("clicker-status");
            btn.addEventListener("click", () => {
                if (!running && timeLeft === 10) {
                    running = true;
                    activeLoop = setInterval(() => {
                        timeLeft--;
                        status.textContent = "Time left: " + timeLeft + "s";
                        if (timeLeft <= 0) {
                            clearActiveLoop();
                            running = false;
                            btn.disabled = true;
                            status.textContent = "Final Score: " + clicks + " clicks (" + (clicks / 10).toFixed(1) + " CPS)";
                        }
                    }, 1000);
                }
                if (running) {
                    clicks++;
                    btn.textContent = "CLICK ME (" + clicks + ")";
                }
            });
        } else if (id === "guess") {
            const target = Math.floor(Math.random() * 100) + 1;
            let tries = 0;
            stage.innerHTML = `
                <h3 style="margin-top:0;">Guess the Number (1 - 100)</h3>
                <div style="display:flex;gap:8px;margin-bottom:12px;">
                    <input type="number" id="guess-in" class="gh-search" min="1" max="100" placeholder="1-100">
                    <button id="guess-btn" class="gh-btn">Guess</button>
                </div>
                <div id="guess-out">Enter a number above.</div>
            `;
            document.getElementById("guess-btn").addEventListener("click", () => {
                const val = parseInt(document.getElementById("guess-in").value, 10);
                const out = document.getElementById("guess-out");
                if (isNaN(val)) return;
                tries++;
                if (val === target) out.textContent = "Correct! Found " + target + " in " + tries + " tries.";
                else if (val < target) out.textContent = "Too low! (Tries: " + tries + ")";
                else out.textContent = "Too high! (Tries: " + tries + ")";
            });
        } else if (id === "2048") {
            start2048(stage);
        } else {
            startTicTacToe(stage);
        }
    }

    function startSnake() {
        const canvas = document.getElementById("snake-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const box = 20;
        let snake = [{ x: 200, y: 200 }];
        let dx = box, dy = 0;
        let food = { x: 100, y: 100 };
        let score = 0;

        function onKey(e) {
            if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -box; }
            else if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = box; }
            else if (e.key === "ArrowLeft" && dx === 0) { dx = -box; dy = 0; }
            else if (e.key === "ArrowRight" && dx === 0) { dx = box; dy = 0; }
        }
        window.addEventListener("keydown", onKey);

        activeLoop = setInterval(() => {
            if (!document.getElementById("snake-canvas")) {
                window.removeEventListener("keydown", onKey);
                clearActiveLoop();
                return;
            }
            const head = { x: snake[0].x + dx, y: snake[0].y + dy };
            if (
                head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400 ||
                snake.some(seg => seg.x === head.x && seg.y === head.y)
            ) {
                snake = [{ x: 200, y: 200 }];
                dx = box; dy = 0; score = 0;
                document.getElementById("snake-score").textContent = "Score: 0 (Reset!)";
                return;
            }
            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score += 10;
                document.getElementById("snake-score").textContent = "Score: " + score;
                food = {
                    x: Math.floor(Math.random() * 20) * box,
                    y: Math.floor(Math.random() * 20) * box
                };
            } else {
                snake.pop();
            }
            ctx.fillStyle = "#0d0f14";
            ctx.fillRect(0, 0, 400, 400);
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(food.x, food.y, box - 2, box - 2);
            ctx.fillStyle = "#22c55e";
            snake.forEach(s => ctx.fillRect(s.x, s.y, box - 2, box - 2));
        }, 110);
    }

    function start2048(stage) {
        let board = [
            [2, 0, 0, 0],
            [0, 2, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ];
        stage.innerHTML = `
            <h3 style="margin-top:0;">2048 (Use Arrow Keys)</h3>
            <div id="grid-2048" style="display:grid;grid-template-columns:repeat(4,70px);gap:8px;background:#1f2430;padding:10px;border-radius:8px;"></div>
        `;
        function draw() {
            const grid = document.getElementById("grid-2048");
            if (!grid) return;
            grid.innerHTML = "";
            board.flat().forEach(val => {
                const cell = document.createElement("div");
                cell.style.cssText = "height:70px;display:flex;align-items:center;justify-content:center;background:#2d3446;border-radius:6px;font-weight:bold;font-size:1.3rem;";
                cell.textContent = val || "";
                grid.appendChild(cell);
            });
        }
        function slide(row) {
            const arr = row.filter(v => v);
            for (let i = 0; i < arr.length - 1; i++) {
                if (arr[i] === arr[i + 1]) {
                    arr[i] *= 2;
                    arr[i + 1] = 0;
                }
            }
            const clean = arr.filter(v => v);
            while (clean.length < 4) clean.push(0);
            return clean;
        }
        function addTile() {
            const empty = [];
            board.forEach((r, ri) => r.forEach((v, ci) => { if (!v) empty.push([ri, ci]); }));
            if (empty.length) {
                const [r, c] = empty[Math.floor(Math.random() * empty.length)];
                board[r][c] = Math.random() < 0.9 ? 2 : 4;
            }
        }
        function onKey(e) {
            if (!document.getElementById("grid-2048")) {
                window.removeEventListener("keydown", onKey);
                return;
            }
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
                addTile();
                draw();
            }
        }
        window.addEventListener("keydown", onKey);
        draw();
    }

    function startTicTacToe(stage) {
        const cells = Array(9).fill("");
        let turn = "X";
        stage.innerHTML = `
            <h3 style="margin-top:0;">Tic-Tac-Toe</h3>
            <div id="ttt-status" style="margin-bottom:10px;">Turn: X</div>
            <div id="ttt-grid" style="display:grid;grid-template-columns:repeat(3,85px);gap:8px;"></div>
        `;
        const grid = document.getElementById("ttt-grid");
        const status = document.getElementById("ttt-status");
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

        cells.forEach((_, idx) => {
            const btn = document.createElement("button");
            btn.className = "gh-btn";
            btn.style.cssText = "height:85px;font-size:1.8rem;";
            btn.addEventListener("click", () => {
                if (cells[idx]) return;
                cells[idx] = turn;
                btn.textContent = turn;
                const won = wins.some(w => w.every(i => cells[i] === turn));
                if (won) {
                    status.textContent = turn + " wins!";
                    grid.querySelectorAll("button").forEach(b => b.disabled = true);
                } else if (cells.every(Boolean)) {
                    status.textContent = "Draw!";
                } else {
                    turn = turn === "X" ? "O" : "X";
                    status.textContent = "Turn: " + turn;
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
        clearActiveLoop();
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
