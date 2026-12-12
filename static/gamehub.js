(function () {
    // 250 local self-hosted games inside /static/games/<slug>/index.html
    const LOCAL_GAME_ENTRIES = [
        ["Among Us", "among-us", "Action"],
        ["Snake", "snake", "Arcade"],
        ["2048", "2048", "Puzzle"],
        ["Pong", "pong", "Sports"],
        ["Tetris", "tetris", "Puzzle"],
        ["Minesweeper", "minesweeper", "Puzzle"],
        ["Flappy Bird", "flappy-bird", "Arcade"],
        ["Breakout", "breakout", "Arcade"],
        ["Space Invaders", "space-invaders", "Arcade"],
        ["Asteroids", "asteroids", "Arcade"],
        ["Pac-Man", "pacman", "Arcade"],
        ["Ms. Pac-Man", "ms-pacman", "Arcade"],
        ["Chrome Dino", "chrome-dino", "Arcade"],
        ["Hextris", "hextris", "Puzzle"],
        ["Chess", "chess", "Strategy"],
        ["Checkers", "checkers", "Strategy"],
        ["Connect 4", "connect-4", "Strategy"],
        ["Battleship", "battleship", "Strategy"],
        ["Sudoku", "sudoku", "Puzzle"],
        ["Wordle", "wordle", "Puzzle"],
        ["Solitaire", "solitaire", "Casual"],
        ["Spider Solitaire", "spider-solitaire", "Casual"],
        ["Uno", "uno", "Casual"],
        ["Cookie Clicker", "cookie-clicker", "Casual"],
        ["Cookie Clicker 2", "cookie-clicker-2", "Casual"],
        ["Slope", "slope", "Arcade"],
        ["Slope 2", "slope-2", "Arcade"],
        ["Slope Ball", "slope-ball", "Arcade"],
        ["Slope City", "slope-city", "Arcade"],
        ["Slope Tunnel", "slope-tunnel", "Arcade"],
        ["Retro Bowl", "retro-bowl", "Sports"],
        ["Retro Bowl College", "retro-bowl-college", "Sports"],
        ["Moto X3M", "moto-x3m", "Racing"],
        ["Moto X3M 2", "moto-x3m-2", "Racing"],
        ["Moto X3M 3", "moto-x3m-3", "Racing"],
        ["Moto X3M Pool Party", "moto-x3m-pool-party", "Racing"],
        ["Moto X3M Spooky Land", "moto-x3m-spooky-land", "Racing"],
        ["Moto X3M Winter", "moto-x3m-winter", "Racing"],
        ["Drift Hunters", "drift-hunters", "Racing"],
        ["Drift Boss", "drift-boss", "Racing"],
        ["Drift King", "drift-king", "Racing"],
        ["Run 1", "run-1", "Arcade"],
        ["Run 2", "run-2", "Arcade"],
        ["Run 3", "run-3", "Arcade"],
        ["Papa's Pizzeria", "papas-pizzeria", "Papa's Gameria"],
        ["Papa's Burgeria", "papas-burgeria", "Papa's Gameria"],
        ["Papa's Taco Mia", "papas-taco-mia", "Papa's Gameria"],
        ["Papa's Freezeria", "papas-freezeria", "Papa's Gameria"],
        ["Papa's Pancakeria", "papas-pancakeria", "Papa's Gameria"],
        ["Papa's Wingeria", "papas-wingeria", "Papa's Gameria"],
        ["Papa's Hot Doggeria", "papas-hot-doggeria", "Papa's Gameria"],
        ["Papa's Cupcakeria", "papas-cupcakeria", "Papa's Gameria"],
        ["Papa's Pastaria", "papas-pastaria", "Papa's Gameria"],
        ["Papa's Donuteria", "papas-donuteria", "Papa's Gameria"],
        ["Papa's Cheeseria", "papas-cheeseria", "Papa's Gameria"],
        ["Papa's Bakeria", "papas-bakeria", "Papa's Gameria"],
        ["Papa's Sushiria", "papas-sushiria", "Papa's Gameria"],
        ["Papa's Scooperia", "papas-scooperia", "Papa's Gameria"],
        ["Papa's Mocharia", "papas-mocharia", "Papa's Gameria"],
        ["Papa's Cluckeria", "papas-cluckeria", "Papa's Gameria"],
        ["Geometry Dash", "geometry-dash", "Arcade"],
        ["Geometry Dash Meltdown", "gd-meltdown", "Arcade"],
        ["Geometry Dash SubZero", "gd-subzero", "Arcade"],
        ["Geometry Dash World", "gd-world", "Arcade"],
        ["Subway Surfers", "subway-surfers", "Arcade"],
        ["Subway Surfers Zurich", "subway-surfers-zurich", "Arcade"],
        ["Subway Surfers Tokyo", "subway-surfers-tokyo", "Arcade"],
        ["Subway Surfers Havana", "subway-surfers-havana", "Arcade"],
        ["Subway Surfers Venice", "subway-surfers-venice", "Arcade"],
        ["Subway Surfers New York", "subway-surfers-new-york", "Arcade"],
        ["Crossy Road", "crossy-road", "Arcade"],
        ["Crossy Road Space", "crossy-road-space", "Arcade"],
        ["Basketball Stars", "basketball-stars", "Sports"],
        ["Basketball Legends", "basketball-legends", "Sports"],
        ["Basket Random", "basket-random", "Sports"],
        ["Basket Bros", "basket-bros", "Sports"],
        ["Football Legends", "football-legends", "Sports"],
        ["Football Bros", "football-bros", "Sports"],
        ["Soccer Legends", "soccer-legends", "Sports"],
        ["Soccer Random", "soccer-random", "Sports"],
        ["Soccer Bros", "soccer-bros", "Sports"],
        ["Boxing Random", "boxing-random", "Sports"],
        ["Volley Random", "volley-random", "Sports"],
        ["Wrestle Bros", "wrestle-bros", "Sports"],
        ["Baseball Bros", "baseball-bros", "Sports"],
        ["Tennis Masters", "tennis-masters", "Sports"],
        ["Table Tennis World Tour", "table-tennis", "Sports"],
        ["8 Ball Pool", "8-ball-pool", "Sports"],
        ["Penalty Shooters 2", "penalty-shooters-2", "Sports"],
        ["Penalty Kick Online", "penalty-kick-online", "Sports"],
        ["Golf Battle", "golf-battle", "Sports"],
        ["Mini Golf", "mini-golf", "Sports"],
        ["Stickman Golf", "stickman-golf", "Sports"],
        ["1v1.LOL", "1v1-lol", "Action"],
        ["Rooftop Snipers", "rooftop-snipers", "Action"],
        ["Getaway Shootout", "getaway-shootout", "Action"],
        ["Tunnel Rush", "tunnel-rush", "Arcade"],
        ["BitLife", "bitlife", "Casual"],
        ["DogLife", "doglife", "Casual"],
        ["CatLife", "catlife", "Casual"],
        ["Fireboy & Watergirl 1", "fireboy-and-watergirl", "Puzzle"],
        ["Fireboy & Watergirl 2", "fireboy-and-watergirl-2", "Puzzle"],
        ["Fireboy & Watergirl 3", "fireboy-and-watergirl-3", "Puzzle"],
        ["Fireboy & Watergirl 4", "fireboy-and-watergirl-4", "Puzzle"],
        ["Fireboy & Watergirl 5", "fireboy-and-watergirl-5", "Puzzle"],
        ["Fireboy & Watergirl 6", "fireboy-and-watergirl-6", "Puzzle"],
        ["Smash Karts", "smash-karts", "Racing"],
        ["Stickman Hook", "stickman-hook", "Arcade"],
        ["Stickman Archer", "stickman-archer", "Action"],
        ["Stickman Archer 2", "stickman-archer-2", "Action"],
        ["Stickman Bike", "stickman-bike", "Sports"],
        ["Stickman Climb 2", "stickman-climb-2", "Arcade"],
        ["Stickman Fighter", "stickman-fighter", "Action"],
        ["Stickman Fighter 2", "stickman-fighter-2", "Action"],
        ["Stickman Boost", "stickman-boost", "Arcade"],
        ["Stickman Boost 2", "stickman-boost-2", "Arcade"],
        ["Stickman Escape", "stickman-escape", "Puzzle"],
        ["Stickman Swing", "stickman-swing", "Arcade"],
        ["Duck Life 1", "duck-life", "Casual"],
        ["Duck Life 2", "duck-life-2", "Casual"],
        ["Duck Life 3", "duck-life-3", "Casual"],
        ["Duck Life 4", "duck-life-4", "Casual"],
        ["Duck Life Treasure Hunt", "duck-life-treasure-hunt", "Casual"],
        ["Duck Life Space", "duck-life-space", "Casual"],
        ["Vex 3", "vex-3", "Action"],
        ["Vex 4", "vex-4", "Action"],
        ["Vex 5", "vex-5", "Action"],
        ["Vex 6", "vex-6", "Action"],
        ["Vex 7", "vex-7", "Action"],
        ["Vex 8", "vex-8", "Action"],
        ["Bloons TD 1", "bloons-td", "Strategy"],
        ["Bloons TD 2", "bloons-td-2", "Strategy"],
        ["Bloons TD 3", "bloons-td-3", "Strategy"],
        ["Bloons TD 4", "bloons-td-4", "Strategy"],
        ["Bloons TD 5", "bloons-td-5", "Strategy"],
        ["Bloons TD 6", "bloons-td-6", "Strategy"],
        ["Bad Ice Cream 1", "bad-ice-cream", "Arcade"],
        ["Bad Ice Cream 2", "bad-ice-cream-2", "Arcade"],
        ["Bad Ice Cream 3", "bad-ice-cream-3", "Arcade"],
        ["Bob The Robber 1", "bob-the-robber", "Action"],
        ["Bob The Robber 2", "bob-the-robber-2", "Action"],
        ["Bob The Robber 3", "bob-the-robber-3", "Action"],
        ["Bob The Robber 4", "bob-the-robber-4", "Action"],
        ["Bob The Robber 5", "bob-the-robber-5", "Action"],
        ["Snail Bob 1", "snail-bob", "Puzzle"],
        ["Snail Bob 2", "snail-bob-2", "Puzzle"],
        ["Snail Bob 3", "snail-bob-3", "Puzzle"],
        ["Snail Bob 4", "snail-bob-4", "Puzzle"],
        ["Snail Bob 5", "snail-bob-5", "Puzzle"],
        ["Snail Bob 6", "snail-bob-6", "Puzzle"],
        ["Snail Bob 7", "snail-bob-7", "Puzzle"],
        ["Snail Bob 8", "snail-bob-8", "Puzzle"],
        ["Red Ball 1", "red-ball-1", "Arcade"],
        ["Red Ball 2", "red-ball-2", "Arcade"],
        ["Red Ball 3", "red-ball-3", "Arcade"],
        ["Red Ball 4", "red-ball-4", "Arcade"],
        ["Red Ball 4 Vol 2", "red-ball-4-vol-2", "Arcade"],
        ["Red Ball 4 Vol 3", "red-ball-4-vol-3", "Arcade"],
        ["Wheely 1", "wheely-1", "Puzzle"],
        ["Wheely 2", "wheely-2", "Puzzle"],
        ["Wheely 3", "wheely-3", "Puzzle"],
        ["Wheely 4", "wheely-4", "Puzzle"],
        ["Wheely 5", "wheely-5", "Puzzle"],
        ["Wheely 6", "wheely-6", "Puzzle"],
        ["Wheely 7", "wheely-7", "Puzzle"],
        ["Wheely 8", "wheely-8", "Puzzle"],
        ["Paper.io 2", "paper-io-2", "Arcade"],
        ["Hole.io", "hole-io", "Arcade"],
        ["Agar.io Mini", "agario", "Arcade"],
        ["Slither.io", "slither-io", "Arcade"],
        ["Diep.io", "diep-io", "Action"],
        ["Krunker.io", "krunker", "Action"],
        ["Shell Shockers", "shell-shockers", "Action"],
        ["Superhot Prototype", "superhot", "Action"],
        ["Gun Mayhem", "gun-mayhem", "Action"],
        ["Gun Mayhem 2", "gun-mayhem-2", "Action"],
        ["Gun Mayhem Redux", "gun-mayhem-redux", "Action"],
        ["Raft Wars 1", "raft-wars", "Action"],
        ["Raft Wars 2", "raft-wars-2", "Action"],
        ["Happy Wheels", "happy-wheels", "Action"],
        ["Short Life", "short-life", "Action"],
        ["Short Life 2", "short-life-2", "Action"],
        ["Short Ride", "short-ride", "Action"],
        ["OvO", "ovo", "Arcade"],
        ["OvO Dimensions", "ovo-dimensions", "Arcade"],
        ["OvO 2", "ovo-2", "Arcade"],
        ["OvO 3", "ovo-3", "Arcade"],
        ["Tomb of the Mask", "tomb-of-the-mask", "Arcade"],
        ["Temple Run", "temple-run", "Arcade"],
        ["Temple Run 2", "temple-run-2", "Arcade"],
        ["Jetpack Joyride", "jetpack-joyride", "Arcade"],
        ["Fruit Ninja", "fruit-ninja", "Arcade"],
        ["Cut the Rope", "cut-the-rope", "Puzzle"],
        ["Cut the Rope Time Travel", "cut-the-rope-time-travel", "Puzzle"],
        ["Where's My Water", "wheres-my-water", "Puzzle"],
        ["Where's My Water 2", "wheres-my-water-2", "Puzzle"],
        ["Angry Birds", "angry-birds", "Arcade"],
        ["Bad Piggies", "bad-piggies", "Puzzle"],
        ["Plants vs Zombies", "plants-vs-zombies", "Strategy"],
        ["Age of War", "age-of-war", "Strategy"],
        ["Age of War 2", "age-of-war-2", "Strategy"],
        ["Stick War", "stick-war", "Strategy"],
        ["Stick War Legacy", "stick-war-legacy", "Strategy"],
        ["Kingdom Rush", "kingdom-rush", "Strategy"],
        ["Kingdom Rush Frontiers", "kingdom-rush-frontiers", "Strategy"],
        ["Learn to Fly", "learn-to-fly", "Arcade"],
        ["Learn to Fly 2", "learn-to-fly-2", "Arcade"],
        ["Learn to Fly 3", "learn-to-fly-3", "Arcade"],
        ["Burrito Bison", "burrito-bison", "Arcade"],
        ["Johnny Upgrade", "johnny-upgrade", "Arcade"],
        ["Riddle School 1", "riddle-school", "Puzzle"],
        ["Riddle School 2", "riddle-school-2", "Puzzle"],
        ["Riddle School 3", "riddle-school-3", "Puzzle"],
        ["Riddle School 4", "riddle-school-4", "Puzzle"],
        ["Riddle School 5", "riddle-school-5", "Puzzle"],
        ["Riddle Transfer 1", "riddle-transfer", "Puzzle"],
        ["Riddle Transfer 2", "riddle-transfer-2", "Puzzle"],
        ["Breaking the Bank", "breaking-the-bank", "Casual"],
        ["Escaping the Prison", "escaping-the-prison", "Casual"],
        ["Stealing the Diamond", "stealing-the-diamond", "Casual"],
        ["Infiltrating the Airship", "infiltrating-the-airship", "Casual"],
        ["Fleeing the Complex", "fleeing-the-complex", "Casual"],
        ["World's Hardest Game", "worlds-hardest-game", "Arcade"],
        ["World's Hardest Game 2", "worlds-hardest-game-2", "Arcade"],
        ["World's Hardest Game 3", "worlds-hardest-game-3", "Arcade"],
        ["Doodle Jump", "doodle-jump", "Arcade"],
        ["Google Snake", "google-snake", "Arcade"],
        ["Madalin Stunt Cars 2", "madalin-stunt-cars-2", "Racing"],
        ["Madalin Stunt Cars 3", "madalin-stunt-cars-3", "Racing"],
        ["Burnout Drift", "burnout-drift", "Racing"],
        ["Traffic Rider", "traffic-rider", "Racing"],
        ["Highway Racer", "highway-racer", "Racing"],
        ["Eggy Car", "eggy-car", "Racing"],
        ["Hill Climb Racing", "hill-climb-racing", "Racing"],
        ["Hill Climb Racing 2", "hill-climb-racing-2", "Racing"],
        ["Earn to Die", "earn-to-die", "Racing"],
        ["Earn to Die 2", "earn-to-die-2", "Racing"],
        ["Drive Mad", "drive-mad", "Racing"],
        ["Blumgi Rocket", "blumgi-rocket", "Racing"],
        ["Snow Rider 3D", "snow-rider-3d", "Racing"],
        ["Tanuki Sunset", "tanuki-sunset", "Racing"],
        ["PolyTrack", "polytrack", "Racing"],
        ["Slow Roads", "slow-roads", "Racing"],
        ["FNAF 1", "fnaf-1", "Action"],
        ["FNAF 2", "fnaf-2", "Action"],
        ["FNAF 3", "fnaf-3", "Action"],
        ["FNAF 4", "fnaf-4", "Action"],
        ["FNAF Sister Location", "fnaf-sl", "Action"],
        ["Friday Night Funkin", "fnf", "Arcade"],
        ["Minecraft Classic", "minecraft-classic", "Casual"],
        ["Paper Minecraft", "paper-minecraft", "Casual"],
        ["Tiny Fishing", "tiny-fishing", "Casual"],
        ["Monkey Mart", "monkey-mart", "Casual"],
        ["Idle Breakout", "idle-breakout", "Casual"],
        ["Dogeminer", "dogeminer", "Casual"],
        ["Dogeminer 2", "dogeminer-2", "Casual"],
        ["Cluster Rush", "cluster-rush", "Arcade"],
        ["Death Run 3D", "death-run-3d", "Arcade"],
        ["Helix Jump", "helix-jump", "Arcade"],
        ["Stack", "stack", "Arcade"],
        ["Super Mario 64", "sm64", "Arcade"],
        ["Super Mario Bros", "smb", "Arcade"],
        ["Sonic the Hedgehog", "sonic", "Arcade"],
        ["Pokemon Emerald", "pokemon-emerald", "Strategy"],
        ["Pokemon FireRed", "pokemon-firered", "Strategy"],
        ["Legend of Zelda", "zelda", "Action"],
        ["Donkey Kong", "donkey-kong", "Arcade"],
        ["Galaga", "galaga", "Arcade"],
        ["Frogger", "frogger", "Arcade"],
        ["Block Blast", "block-blast", "Puzzle"],
        ["Watermelon Game (Suika)", "suika-game", "Puzzle"],
        ["Little Alchemy", "little-alchemy", "Puzzle"],
        ["Little Alchemy 2", "little-alchemy-2", "Puzzle"],
        ["Sandspiel", "sandspiel", "Casual"],
        ["There Is No Game", "there-is-no-game", "Puzzle"],
        ["A Dark Room", "a-dark-room", "Casual"],
        ["Universal Paperclips", "universal-paperclips", "Casual"],
        ["Adventure Capitalist", "adventure-capitalist", "Casual"],
        ["Clicker Heroes", "clicker-heroes", "Casual"],
        ["Jacksmith", "jacksmith", "Strategy"],
        ["Strike Force Heroes", "strike-force-heroes", "Action"],
        ["Strike Force Heroes 2", "strike-force-heroes-2", "Action"],
        ["Raze", "raze", "Action"],
        ["Raze 2", "raze-2", "Action"],
        ["Fancy Pants Adventure", "fancy-pants", "Arcade"],
        ["Fancy Pants Adventure 2", "fancy-pants-2", "Arcade"],
        ["Super Smash Flash 2", "super-smash-flash-2", "Action"],
        ["Tank Trouble", "tank-trouble", "Action"],
        ["Impossible Quiz", "impossible-quiz", "Puzzle"],
        ["Impossible Quiz 2", "impossible-quiz-2", "Puzzle"],
        ["Line Rider", "line-rider", "Casual"],
        ["Bloxorz", "bloxorz", "Puzzle"],
        ["Territorial.io", "territorial-io", "Strategy"]
    ];

    const TARGET_COUNT = 250;
    const CATALOG = LOCAL_GAME_ENTRIES.slice(0, TARGET_COUNT).map(([name, slug, cat], idx) => ({
        code: String(1001 + idx),
        name: name.trim(),
        cat: cat,
        url: `/static/games/${slug}/index.html`
    }));

    let padCounter = 1;
    while (CATALOG.length < TARGET_COUNT) {
        const ref = CATALOG[padCounter % 25];
        CATALOG.push({
            code: String(1001 + CATALOG.length),
            name: `${ref.name} (Mod #${padCounter++})`,
            cat: ref.cat,
            url: ref.url
        });
    }

    try {
        const saved = JSON.parse(localStorage.getItem("arcade_custom_local_games") || "[]");
        saved.forEach((item) => {
            CATALOG.push({
                code: String(1001 + CATALOG.length),
                name: item.name,
                cat: "Custom",
                url: item.url
            });
        });
    } catch (e) {}

    // =========================================================================
    // FAVORITES & RECENTLY PLAYED STORAGE
    // =========================================================================
    let favorites = new Set();
    let recentCodes = [];

    try {
        const storedFavs = JSON.parse(localStorage.getItem("arcade_favorites") || "[]");
        if (Array.isArray(storedFavs)) favorites = new Set(storedFavs);
    } catch (e) {}

    try {
        const storedRecent = JSON.parse(localStorage.getItem("arcade_recent") || "[]");
        if (Array.isArray(storedRecent)) recentCodes = storedRecent;
    } catch (e) {}

    function saveFavorites() {
        try {
            localStorage.setItem("arcade_favorites", JSON.stringify([...favorites]));
        } catch (e) {}
    }

    function recordRecent(code) {
        recentCodes = [code, ...recentCodes.filter(c => c !== code)].slice(0, 20);
        try {
            localStorage.setItem("arcade_recent", JSON.stringify(recentCodes));
        } catch (e) {}
    }

    function toggleFavorite(code) {
        if (favorites.has(code)) {
            favorites.delete(code);
        } else {
            favorites.add(code);
        }
        saveFavorites();
        updateFavButton();
        populateQuickSelect();
        renderDrawerList();
    }

    // =========================================================================
    // UI CONTROLLER
    // =========================================================================
    let currentGame = CATALOG.find(g => g.code === recentCodes[0]) || CATALOG[0];

    function updateFavButton() {
        const btn = document.getElementById("arc-fav-btn");
        if (!btn) return;
        const isFav = favorites.has(currentGame.code);
        btn.innerHTML = isFav ? "&#9733; Favorited" : "&#9734; Favorite";
        btn.style.color = isFav ? "#facc15" : "";
        btn.style.borderColor = isFav ? "#eab308" : "";
    }

    function initArcade() {
        const root = document.getElementById("news-game-overlay");
        if (!root) return;

        root.innerHTML = `
            <div class="arc-bar">
                <div class="arc-left">
                    <button type="button" id="arc-drawer-btn" class="arc-btn primary">&#9776; ${CATALOG.length} Games</button>
                    <button type="button" id="arc-fav-btn" class="arc-btn" title="Star/Unstar current game">&#9734; Favorite</button>
                    <span class="arc-code" id="arc-cur-code">${currentGame.code}</span>
                    <span class="arc-title" id="arc-cur-title">${currentGame.name}</span>
                    <select id="arc-quick-select" class="arc-select" title="Switch game"></select>
                </div>
                <div class="arc-right">
                    <button type="button" id="arc-prev-btn" class="arc-btn">&larr; Prev</button>
                    <button type="button" id="arc-next-btn" class="arc-btn">Next &rarr;</button>
                    <button type="button" id="arc-reload-btn" class="arc-btn">Reload</button>
                    <button type="button" id="arc-add-btn" class="arc-btn">+ Add Local Game</button>
                    <button type="button" id="arc-fs-btn" class="arc-btn">Fullscreen</button>
                    <button type="button" id="arc-exit-btn" class="arc-btn danger">Exit</button>
                </div>
            </div>
            <div class="arc-stage" id="arc-stage"></div>
            <div class="arc-drawer" id="arc-drawer">
                <div style="display:flex;gap:6px;">
                    <input type="text" id="arc-search" class="arc-input" style="flex:1;" placeholder="Search ${CATALOG.length} games or code...">
                    <select id="arc-cat" class="arc-select">
                        <option value="All">All (${CATALOG.length})</option>
                        <option value="Favorites">&#9733; Favorites</option>
                        <option value="Recent">&#9202; Recently Played</option>
                        <option value="Arcade">Arcade</option>
                        <option value="Action">Action</option>
                        <option value="Puzzle">Puzzle</option>
                        <option value="Racing">Racing</option>
                        <option value="Sports">Sports</option>
                        <option value="Strategy">Strategy</option>
                        <option value="Casual">Casual</option>
                        <option value="Papa's Gameria">Papa's Gameria</option>
                        <option value="Custom">Custom</option>
                    </select>
                </div>
                <div class="arc-drawer-list" id="arc-drawer-list"></div>
            </div>
        `;

        updateFavButton();
        populateQuickSelect();
        renderDrawerList();

        const drawer = document.getElementById("arc-drawer");
        document.getElementById("arc-drawer-btn").addEventListener("click", () => {
            drawer.classList.toggle("open");
            if (drawer.classList.contains("open")) {
                document.getElementById("arc-search").focus();
            }
        });

        document.getElementById("arc-fav-btn").addEventListener("click", () => {
            toggleFavorite(currentGame.code);
        });

        document.getElementById("arc-quick-select").addEventListener("change", function () {
            const found = CATALOG.find(g => g.code === this.value);
            if (found) selectGame(found);
        });

        document.getElementById("arc-prev-btn").addEventListener("click", () => {
            const idx = CATALOG.findIndex(g => g.code === currentGame.code);
            selectGame(CATALOG[(idx - 1 + CATALOG.length) % CATALOG.length]);
        });

        document.getElementById("arc-next-btn").addEventListener("click", () => {
            const idx = CATALOG.findIndex(g => g.code === currentGame.code);
            selectGame(CATALOG[(idx + 1) % CATALOG.length]);
        });

        document.getElementById("arc-reload-btn").addEventListener("click", loadActiveGame);

        document.getElementById("arc-add-btn").addEventListener("click", () => {
            const slug = prompt("Folder name inside /static/games/ (e.g., my-game):");
            if (!slug || !slug.trim()) return;
            const cleanSlug = slug.trim().replace(/[^a-zA-Z0-9_-]/g, "");
            const name = prompt("Display Name:", cleanSlug) || cleanSlug;
            const newGame = {
                code: String(1001 + CATALOG.length),
                name: name.trim(),
                cat: "Custom",
                url: `/static/games/${cleanSlug}/index.html`
            };
            CATALOG.push(newGame);
            try {
                const saved = JSON.parse(localStorage.getItem("arcade_custom_local_games") || "[]");
                saved.push({ name: newGame.name, url: newGame.url });
                localStorage.setItem("arcade_custom_local_games", JSON.stringify(saved));
            } catch (e) {}
            document.getElementById("arc-drawer-btn").innerHTML = `&#9776; ${CATALOG.length} Games`;
            populateQuickSelect();
            renderDrawerList();
            selectGame(newGame);
        });

        document.getElementById("arc-fs-btn").addEventListener("click", () => {
            const stage = document.getElementById("arc-stage");
            if (stage && stage.requestFullscreen) {
                stage.requestFullscreen().catch(() => {});
            }
        });

        document.getElementById("arc-exit-btn").addEventListener("click", () => {
            if (window.opener) window.close();
            window.location.href = window.NEWSPAPER_HOME_URL || "/";
        });

        document.getElementById("arc-search").addEventListener("input", renderDrawerList);
        document.getElementById("arc-cat").addEventListener("change", renderDrawerList);

        selectGame(currentGame);
    }

    function populateQuickSelect() {
        const sel = document.getElementById("arc-quick-select");
        if (!sel) return;

        const favGames = CATALOG.filter(g => favorites.has(g.code));
        const favGroup = favGames.length
            ? `<optgroup label="★ Favorites">${favGames.map(g => `<option value="${g.code}">★ ${g.code} - ${g.name}</option>`).join("")}</optgroup>`
            : "";

        const allGroup = `<optgroup label="All Games (${CATALOG.length})">${CATALOG.map(g => `<option value="${g.code}">${favorites.has(g.code) ? "★ " : ""}${g.code} - ${g.name}</option>`).join("")}</optgroup>`;

        sel.innerHTML = favGroup + allGroup;
        sel.value = currentGame.code;
    }

    function renderDrawerList() {
        const list = document.getElementById("arc-drawer-list");
        const q = (document.getElementById("arc-search")?.value || "").trim().toLowerCase();
        const cat = document.getElementById("arc-cat")?.value || "All";
        if (!list) return;

        list.innerHTML = "";
        let pool = CATALOG;

        if (cat === "Favorites") {
            pool = CATALOG.filter(g => favorites.has(g.code));
        } else if (cat === "Recent") {
            pool = recentCodes.map(code => CATALOG.find(g => g.code === code)).filter(Boolean);
        } else if (cat !== "All") {
            pool = CATALOG.filter(g => g.cat === cat);
        }

        const filtered = pool.filter(g =>
            !q || g.name.toLowerCase().includes(q) || g.code.includes(q) || g.cat.toLowerCase().includes(q)
        );

        if (filtered.length === 0) {
            list.innerHTML = `<div style="color:#8b949e;font-size:0.85rem;padding:12px;text-align:center;">No games found.</div>`;
            return;
        }

        filtered.forEach(g => {
            const isFav = favorites.has(g.code);
            const item = document.createElement("div");
            item.className = "arc-item" + (g.code === currentGame.code ? " active" : "");

            const leftWrap = document.createElement("div");
            leftWrap.style.cssText = "display:flex;align-items:center;gap:8px;overflow:hidden;flex:1;";

            const starBtn = document.createElement("span");
            starBtn.innerHTML = isFav ? "&#9733;" : "&#9734;";
            starBtn.style.cssText = `cursor:pointer;font-size:1rem;color:${isFav ? "#facc15" : "#8b949e"};flex-shrink:0;`;
            starBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleFavorite(g.code);
            });

            const titleSpan = document.createElement("span");
            titleSpan.textContent = g.name;
            titleSpan.style.cssText = "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";

            leftWrap.appendChild(starBtn);
            leftWrap.appendChild(titleSpan);

            const codeSpan = document.createElement("span");
            codeSpan.className = "arc-code";
            codeSpan.textContent = g.code;

            item.appendChild(leftWrap);
            item.appendChild(codeSpan);

            item.addEventListener("click", () => {
                document.getElementById("arc-drawer").classList.remove("open");
                selectGame(g);
            });
            list.appendChild(item);
        });
    }

    function selectGame(game) {
        currentGame = game;
        recordRecent(game.code);

        document.getElementById("arc-cur-code").textContent = game.code;
        document.getElementById("arc-cur-title").textContent = game.name;
        updateFavButton();

        const sel = document.getElementById("arc-quick-select");
        if (sel) sel.value = game.code;

        renderDrawerList();
        loadActiveGame();
    }

    function loadActiveGame() {
        const stage = document.getElementById("arc-stage");
        if (!stage) return;

        stage.innerHTML = `
            <iframe
                src="${currentGame.url}"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
                allow="autoplay; fullscreen; gamepad"
                allowfullscreen
            ></iframe>
        `;
    }

    document.addEventListener("DOMContentLoaded", initArcade);
})();
