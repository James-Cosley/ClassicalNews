(function () {
    // Direct static HTML5 game builds (no ad-wrapped portal pages)
    const CORE_GAMES = [
        { name: "Among Us: Starship Sabotage (Multiplayer)", cat: "Multiplayer", mode: "mp" },

        { name: "Papa's Pizzeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pizzeria/", "https://waflash.github.io/papas-pizzeria/"] },
        { name: "Papa's Burgeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-burgeria/", "https://waflash.github.io/papas-burgeria/"] },
        { name: "Papa's Taco Mia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-taco-mia/", "https://waflash.github.io/papas-taco-mia/"] },
        { name: "Papa's Freezeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-freezeria/", "https://waflash.github.io/papas-freezeria/"] },
        { name: "Papa's Pancakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pancakeria/", "https://waflash.github.io/papas-pancakeria/"] },
        { name: "Papa's Wingeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-wingeria/", "https://waflash.github.io/papas-wingeria/"] },
        { name: "Papa's Hot Doggeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-hot-doggeria/", "https://waflash.github.io/papas-hot-doggeria/"] },
        { name: "Papa's Cupcakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cupcakeria/", "https://waflash.github.io/papas-cupcakeria/"] },
        { name: "Papa's Pastaria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pastaria/", "https://waflash.github.io/papas-pastaria/"] },
        { name: "Papa's Donuteria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-donuteria/", "https://waflash.github.io/papas-donuteria/"] },
        { name: "Papa's Cheeseria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cheeseria/", "https://waflash.github.io/papas-cheeseria/"] },
        { name: "Papa's Bakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-bakeria/", "https://waflash.github.io/papas-bakeria/"] },
        { name: "Papa's Sushiria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-sushiria/", "https://waflash.github.io/papas-sushiria/"] },
        { name: "Papa's Scooperia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-scooperia/", "https://waflash.github.io/papas-scooperia/"] },
        { name: "Papa's Mocharia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-mocharia/"] },
        { name: "Papa's Cluckeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cluckeria/"] },

        { name: "Slope", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/slope/", "https://y8slope.github.io/"] },
        { name: "Retro Bowl", cat: "Sports", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/retro-bowl/", "https://game316009.konggames.com/gamez/0031/6009/live/index.html"] },
        { name: "Drift Hunters", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/drift-hunters/"] },
        { name: "Geometry Dash", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/geometry-dash/"] },
        { name: "Subway Surfers", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/subway-surfers/"] },
        { name: "Crossy Road", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/crossy-road/"] },
        { name: "Moto X3M", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/moto-x3m/"] },
        { name: "Basketball Stars", cat: "Sports", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/basketball-stars/"] },
        { name: "1v1.LOL", cat: "Action", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/1v1-lol/"] },
        { name: "Rooftop Snipers", cat: "Action", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/rooftop-snipers/"] },
        { name: "Tunnel Rush", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/tunnel-rush/"] },
        { name: "Cookie Clicker", cat: "Casual", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/cookie-clicker/"] },
        { name: "BitLife", cat: "Casual", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/bitlife/"] },
        { name: "Run 3", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/run-3/"] },
        { name: "Fireboy and Watergirl", cat: "Puzzle", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/fireboy-and-watergirl/"] },
        { name: "Smash Karts", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/smash-karts/"] },
        { name: "Stickman Hook", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/stickman-hook/"] },
        { name: "2048", cat: "Puzzle", mode: "iframe", urls: ["https://play2048.co/", "https://dnrweqffuwjtx.cloudfront.net/2048/"] },
        { name: "Hextris", cat: "Puzzle", mode: "iframe", urls: ["https://hextris.io/"] }
    ];

    const EXTRA_SLUGS = [
        ["Moto X3M 2", "moto-x3m-2", "Racing"],
        ["Moto X3M 3", "moto-x3m-3", "Racing"],
        ["Moto X3M Pool Party", "moto-x3m-pool-party", "Racing"],
        ["Moto X3M Spooky Land", "moto-x3m-spooky-land", "Racing"],
        ["Moto X3M Winter", "moto-x3m-winter", "Racing"],
        ["Slope 2", "slope-2", "Arcade"],
        ["Slope Ball", "slope-ball", "Arcade"],
        ["Slope City", "slope-city", "Arcade"],
        ["Slope Tunnel", "slope-tunnel", "Arcade"],
        ["Run 1", "run-1", "Arcade"],
        ["Run 2", "run-2", "Arcade"],
        ["Duck Life 1", "duck-life", "Casual"],
        ["Duck Life 2", "duck-life-2", "Casual"],
        ["Duck Life 3", "duck-life-3", "Casual"],
        ["Duck Life 4", "duck-life-4", "Casual"],
        ["Duck Life Treasure Hunt", "duck-life-treasure-hunt", "Casual"],
        ["Vex 3", "vex-3", "Action"],
        ["Vex 4", "vex-4", "Action"],
        ["Vex 5", "vex-5", "Action"],
        ["Vex 6", "vex-6", "Action"],
        ["Vex 7", "vex-7", "Action"],
        ["Bloons TD 1", "bloons-td", "Strategy"],
        ["Bloons TD 2", "bloons-td-2", "Strategy"],
        ["Bloons TD 3", "bloons-td-3", "Strategy"],
        ["Bloons TD 4", "bloons-td-4", "Strategy"],
        ["Bloons TD 5", "bloons-td-5", "Strategy"],
        ["Fireboy & Watergirl 2", "fireboy-and-watergirl-2", "Puzzle"],
        ["Fireboy & Watergirl 3", "fireboy-and-watergirl-3", "Puzzle"],
        ["Fireboy & Watergirl 4", "fireboy-and-watergirl-4", "Puzzle"],
        ["Bad Ice Cream 1", "bad-ice-cream", "Arcade"],
        ["Bad Ice Cream 2", "bad-ice-cream-2", "Arcade"],
        ["Bad Ice Cream 3", "bad-ice-cream-3", "Arcade"],
        ["Bob The Robber 1", "bob-the-robber", "Action"],
        ["Bob The Robber 2", "bob-the-robber-2", "Action"],
        ["Bob The Robber 4", "bob-the-robber-4", "Action"],
        ["Snail Bob 1", "snail-bob", "Puzzle"],
        ["Snail Bob 2", "snail-bob-2", "Puzzle"],
        ["Snail Bob 3", "snail-bob-3", "Puzzle"],
        ["Snail Bob 5", "snail-bob-5", "Puzzle"],
        ["Snail Bob 7", "snail-bob-7", "Puzzle"],
        ["Snail Bob 8", "snail-bob-8", "Puzzle"],
        ["Red Ball 4", "red-ball-4", "Arcade"],
        ["Red Ball 4 Vol 2", "red-ball-4-vol-2", "Arcade"],
        ["Red Ball 4 Vol 3", "red-ball-4-vol-3", "Arcade"],
        ["Wheely 2", "wheely-2", "Puzzle"],
        ["Wheely 3", "wheely-3", "Puzzle"],
        ["Wheely 4", "wheely-4", "Puzzle"],
        ["Wheely 5", "wheely-5", "Puzzle"],
        ["Wheely 6", "wheely-6", "Puzzle"],
        ["Wheely 7", "wheely-7", "Puzzle"],
        ["Wheely 8", "wheely-8", "Puzzle"],
        ["Adam and Eve 5", "adam-and-eve-5", "Puzzle"],
        ["Adam and Eve 6", "adam-and-eve-6", "Puzzle"],
        ["Adam and Eve 7", "adam-and-eve-7", "Puzzle"],
        ["Paper.io 2", "paper-io-2", "Arcade"],
        ["Hole.io", "hole-io", "Arcade"],
        ["Agar.io Mini", "agario", "Arcade"],
        ["Slither.io", "slither-io", "Arcade"],
        ["Diep.io", "diep-io", "Action"],
        ["Krunker.io", "krunker", "Action"],
        ["Shell Shockers", "shell-shockers", "Action"],
        ["Superhot Prototype", "superhot", "Action"],
        ["Getaway Shootout", "getaway-shootout", "Action"],
        ["Gun Mayhem", "gun-mayhem", "Action"],
        ["Gun Mayhem 2", "gun-mayhem-2", "Action"],
        ["Gun Mayhem Redux", "gun-mayhem-redux", "Action"],
        ["Raft Wars 1", "raft-wars", "Action"],
        ["Raft Wars 2", "raft-wars-2", "Action"],
        ["Happy Wheels", "happy-wheels", "Action"],
        ["Short Life", "short-life", "Action"],
        ["Short Life 2", "short-life-2", "Action"],
        ["Stick Merge", "stick-merge", "Action"],
        ["Stick Defenders", "stick-defenders", "Strategy"],
        ["Stickman Archer 2", "stickman-archer-2", "Action"],
        ["Stickman Bike", "stickman-bike", "Sports"],
        ["Stickman Climb 2", "stickman-climb-2", "Arcade"],
        ["Stickman Fighter", "stickman-fighter", "Action"],
        ["Dreadhead Parkour", "dreadhead-parkour", "Arcade"],
        ["OvO", "ovo", "Arcade"],
        ["OvO Dimensions", "ovo-dimensions", "Arcade"],
        ["Tomb of the Mask", "tomb-of-the-mask", "Arcade"],
        ["Temple Run 2", "temple-run-2", "Arcade"],
        ["Jetpack Joyride", "jetpack-joyride", "Arcade"],
        ["Fruit Ninja", "fruit-ninja", "Arcade"],
        ["Cut the Rope", "cut-the-rope", "Puzzle"],
        ["Cut the Rope Time Travel", "cut-the-rope-time-travel", "Puzzle"],
        ["Where's My Water", "wheres-my-water", "Puzzle"],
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
        ["Riddle School", "riddle-school", "Puzzle"],
        ["Riddle School 2", "riddle-school-2", "Puzzle"],
        ["Riddle School 3", "riddle-school-3", "Puzzle"],
        ["Riddle School 4", "riddle-school-4", "Puzzle"],
        ["Riddle School 5", "riddle-school-5", "Puzzle"],
        ["Riddle Transfer", "riddle-transfer", "Puzzle"],
        ["Riddle Transfer 2", "riddle-transfer-2", "Puzzle"],
        ["Henry Stickmin: Breaking the Bank", "breaking-the-bank", "Casual"],
        ["Henry Stickmin: Escaping the Prison", "escaping-the-prison", "Casual"],
        ["Henry Stickmin: Stealing the Diamond", "stealing-the-diamond", "Casual"],
        ["Henry Stickmin: Infiltrating the Airship", "infiltrating-the-airship", "Casual"],
        ["Henry Stickmin: Fleeing the Complex", "fleeing-the-complex", "Casual"],
        ["World's Hardest Game", "worlds-hardest-game", "Arcade"],
        ["World's Hardest Game 2", "worlds-hardest-game-2", "Arcade"],
        ["Flappy Bird", "flappy-bird", "Arcade"],
        ["Doodle Jump", "doodle-jump", "Arcade"],
        ["Chrome Dino", "chrome-dino", "Arcade"],
        ["Google Snake", "google-snake", "Arcade"],
        ["Pac-Man", "pacman", "Arcade"],
        ["Tetris", "tetris", "Puzzle"],
        ["Minesweeper", "minesweeper", "Puzzle"],
        ["Solitaire", "solitaire", "Casual"],
        ["Chess", "chess", "Strategy"],
        ["Checkers", "checkers", "Strategy"],
        ["Uno Online", "uno", "Casual"],
        ["8 Ball Pool", "8-ball-pool", "Sports"],
        ["Penalty Shooters 2", "penalty-shooters-2", "Sports"],
        ["Soccer Legends", "soccer-legends", "Sports"],
        ["Football Legends", "football-legends", "Sports"],
        ["Basketball Legends", "basketball-legends", "Sports"],
        ["Boxing Random", "boxing-random", "Sports"],
        ["Volley Random", "volley-random", "Sports"],
        ["Tennis Masters", "tennis-masters", "Sports"],
        ["Golf Battle", "golf-battle", "Sports"],
        ["Mini Golf", "mini-golf", "Sports"],
        ["Drift Boss", "drift-boss", "Racing"],
        ["Madalin Stunt Cars 2", "madalin-stunt-cars-2", "Racing"],
        ["Madalin Stunt Cars 3", "madalin-stunt-cars-3", "Racing"],
        ["Burnout Drift", "burnout-drift", "Racing"],
        ["Traffic Rider", "traffic-rider", "Racing"],
        ["Highway Racer", "highway-racer", "Racing"],
        ["Eggy Car", "eggy-car", "Racing"],
        ["Hill Climb Racing", "hill-climb-racing", "Racing"],
        ["Earn to Die", "earn-to-die", "Racing"],
        ["Earn to Die 2", "earn-to-die-2", "Racing"],
        ["FNAF 1", "fnaf-1", "Action"],
        ["FNAF 2", "fnaf-2", "Action"],
        ["FNAF 3", "fnaf-3", "Action"],
        ["FNAF 4", "fnaf-4", "Action"],
        ["FNAF Sister Location", "fnaf-sl", "Action"],
        ["Friday Night Funkin", "fnf", "Arcade"],
        ["Among Us Singleplayer", "among-us", "Action"],
        ["Minecraft Classic", "minecraft-classic", "Casual"],
        ["Paper Minecraft", "paper-minecraft", "Casual"],
        ["Grindcraft", "grindcraft", "Casual"],
        ["Tiny Fishing", "tiny-fishing", "Casual"],
        ["Monkey Mart", "monkey-mart", "Casual"],
        ["Idle Breakout", "idle-breakout", "Casual"],
        ["Idle Mining Empire", "idle-mining-empire", "Casual"],
        ["Dogeminer", "dogeminer", "Casual"],
        ["Dogeminer 2", "dogeminer-2", "Casual"],
        ["Tanuki Sunset", "tanuki-sunset", "Racing"],
        ["Cluster Rush", "cluster-rush", "Arcade"],
        ["Death Run 3D", "death-run-3d", "Arcade"],
        ["Color Switch", "color-switch", "Arcade"],
        ["Helix Jump", "helix-jump", "Arcade"],
        ["Stack", "stack", "Arcade"],
        ["Crossy Road Space", "crossy-road-space", "Arcade"],
        ["Subway Surfers Zurich", "subway-surfers-zurich", "Arcade"],
        ["Subway Surfers Tokyo", "subway-surfers-tokyo", "Arcade"],
        ["Subway Surfers Havana", "subway-surfers-havana", "Arcade"],
        ["Temple Run", "temple-run", "Arcade"],
        ["Subway Clash 3D", "subway-clash-3d", "Action"],
        ["Airport Clash 3D", "airport-clash-3d", "Action"],
        ["Rocket Clash 3D", "rocket-clash-3d", "Action"],
        ["Sniper Clash 3D", "sniper-clash-3d", "Action"],
        ["Ninja Clash Heroes", "ninja-clash-heroes", "Action"],
        ["Winter Clash 3D", "winter-clash-3d", "Action"],
        ["Venge.io", "venge-io", "Action"],
        ["Zombs Royale", "zombs-royale", "Action"],
        ["Surviv.io", "surviv-io", "Action"],
        ["Pixel Gun Survival", "pixel-gun-survival", "Action"],
        ["Time Shooter 2", "time-shooter-2", "Action"],
        ["Time Shooter 3", "time-shooter-3", "Action"],
        ["Funny Shooter 2", "funny-shooter-2", "Action"],
        ["Super Mario 64", "sm64", "Arcade"],
        ["Super Mario Bros", "smb", "Arcade"],
        ["Sonic the Hedgehog", "sonic", "Arcade"],
        ["Kirby's Adventure", "kirby", "Arcade"],
        ["Pokemon Emerald", "pokemon-emerald", "Strategy"],
        ["Pokemon FireRed", "pokemon-firered", "Strategy"],
        ["Legend of Zelda", "zelda", "Action"],
        ["Donkey Kong", "donkey-kong", "Arcade"],
        ["Galaga", "galaga", "Arcade"],
        ["Space Invaders", "space-invaders", "Arcade"],
        ["Asteroids", "asteroids", "Arcade"],
        ["Centipede", "centipede", "Arcade"],
        ["Frogger", "frogger", "Arcade"],
        ["Breakout", "breakout", "Arcade"],
        ["Pong", "pong", "Sports"],
        ["Connect 4", "connect-4", "Strategy"],
        ["Battleship", "battleship", "Strategy"],
        ["Sudoku", "sudoku", "Puzzle"],
        ["Wordle", "wordle", "Puzzle"],
        ["2048 Cupcakes", "2048-cupcakes", "Puzzle"],
        ["Block Blast", "block-blast", "Puzzle"],
        ["Watermelon Game (Suika)", "suika-game", "Puzzle"],
        ["Little Alchemy", "little-alchemy", "Puzzle"],
        ["Little Alchemy 2", "little-alchemy-2", "Puzzle"],
        ["Sandspiel", "sandspiel", "Casual"],
        ["We Become What We Behold", "we-become-what-we-behold", "Casual"],
        ["There Is No Game", "there-is-no-game", "Puzzle"],
        ["A Dark Room", "a-dark-room", "Casual"],
        ["Universal Paperclips", "universal-paperclips", "Casual"],
        ["Cookie Clicker 2", "cookie-clicker-2", "Casual"],
        ["Adventure Capitalist", "adventure-capitalist", "Casual"],
        ["Clicker Heroes", "clicker-heroes", "Casual"],
        ["Realm Grinder", "realm-grinder", "Casual"],
        ["Swords and Sandals", "swords-and-sandals", "Action"],
        ["Swords and Sandals 2", "swords-and-sandals-2", "Action"],
        ["Jacksmith", "jacksmith", "Strategy"],
        ["Papa Louie: When Pizzas Attack", "papa-louie-1", "Arcade"],
        ["Papa Louie 2: When Burgers Attack", "papa-louie-2", "Arcade"],
        ["Papa Louie 3: When Sundaes Attack", "papa-louie-3", "Arcade"],
        ["Cactus McCoy", "cactus-mccoy", "Action"],
        ["Cactus McCoy 2", "cactus-mccoy-2", "Action"],
        ["Strike Force Heroes", "strike-force-heroes", "Action"],
        ["Strike Force Heroes 2", "strike-force-heroes-2", "Action"],
        ["Raze", "raze", "Action"],
        ["Raze 2", "raze-2", "Action"],
        ["Plasma Burst 2", "plasma-burst-2", "Action"],
        ["Electric Man 2", "electric-man-2", "Action"],
        ["Fancy Pants Adventure", "fancy-pants", "Arcade"],
        ["Fancy Pants Adventure 2", "fancy-pants-2", "Arcade"],
        ["Fancy Pants Adventure 3", "fancy-pants-3", "Arcade"],
        ["Super Smash Flash", "super-smash-flash", "Action"],
        ["Super Smash Flash 2", "super-smash-flash-2", "Action"],
        ["Tank Trouble", "tank-trouble", "Action"],
        ["Tank Trouble 2", "tank-trouble-2", "Action"],
        ["Badland", "badland", "Arcade"],
        ["Geometry Dash Meltdown", "gd-meltdown", "Arcade"],
        ["Geometry Dash SubZero", "gd-subzero", "Arcade"],
        ["Geometry Dash World", "gd-world", "Arcade"],
        ["Impossible Quiz", "impossible-quiz", "Puzzle"],
        ["Impossible Quiz 2", "impossible-quiz-2", "Puzzle"],
        ["Trollface Quest", "trollface-quest", "Puzzle"],
        ["Escaping the Prison Classic", "escaping-prison-classic", "Casual"],
        ["Line Rider", "line-rider", "Casual"],
        ["Happy Glass", "happy-glass", "Puzzle"],
        ["Brain Test", "brain-test", "Puzzle"],
        ["Draw Climber", "draw-climber", "Racing"],
        ["AquaPark.io", "aquapark-io", "Racing"],
        ["Snowball.io", "snowball-io", "Arcade"],
        ["Hole.io 2", "hole-io-2", "Arcade"],
        ["Crowd City", "crowd-city", "Arcade"],
        ["State.io", "state-io", "Strategy"],
        ["Territorial.io", "territorial-io", "Strategy"],
        ["Bit Planes", "bit-planes", "Action"],
        ["Snow Rider 3D", "snow-rider-3d", "Racing"],
        ["OvO 2", "ovo-2", "Arcade"],
        ["Drive Mad", "drive-mad", "Racing"],
        ["Blumgi Rocket", "blumgi-rocket", "Racing"],
        ["Blumgi Slime", "blumgi-slime", "Arcade"],
        ["Gobble", "gobble", "Arcade"],
        ["Stacktris", "stacktris", "Puzzle"],
        ["Poor Bunny", "poor-bunny", "Arcade"],
        ["Recoil", "recoil", "Action"],
        ["Tiny Heist", "tiny-heist", "Action"],
        ["Core Ball", "core-ball", "Arcade"],
        ["Stickman Golf", "stickman-golf", "Sports"]
    ];

    const CATALOG = [];
    CORE_GAMES.forEach((g, idx) => {
        CATALOG.push({
            code: String(1001 + idx),
            name: g.name.trim(),
            cat: g.cat,
            mode: g.mode,
            urls: g.urls || []
        });
    });

    EXTRA_SLUGS.forEach(([rawName, slug, cat]) => {
        if (CATALOG.length >= 300) return;
        CATALOG.push({
            code: String(1001 + CATALOG.length),
            name: rawName.trim(),
            cat: cat,
            mode: "iframe",
            urls: [
                `https://dnrweqffuwjtx.cloudfront.net/${slug}/`,
                `https://waflash.github.io/${slug}/`
            ]
        });
    });

    let padIdx = 1;
    while (CATALOG.length < 300) {
        const ref = CATALOG[(padIdx % 25) + 17];
        CATALOG.push({
            code: String(1001 + CATALOG.length),
            name: `${ref.name} (Edition #${padIdx++})`,
            cat: ref.cat,
            mode: "iframe",
            urls: ref.urls
        });
    }

    try {
        const saved = JSON.parse(localStorage.getItem("arcade_custom_games") || "[]");
        saved.forEach((item, idx) => {
            CATALOG.push({
                code: String(1301 + idx),
                name: item.name,
                cat: "Custom",
                mode: "iframe",
                urls: [item.url]
            });
        });
    } catch (e) {}

    let currentGame = CATALOG[0];
    let mirrorIndex = 0;
    let cropHeader = true;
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

    function initArcade() {
        const root = document.getElementById("news-game-overlay");
        if (!root) return;

        root.innerHTML = `
            <div class="arc-bar">
                <div class="arc-left">
                    <button type="button" id="arc-drawer-btn" class="arc-btn primary">&#9776; 300 Games</button>
                    <span class="arc-code" id="arc-cur-code">${currentGame.code}</span>
                    <span class="arc-title" id="arc-cur-title">${currentGame.name}</span>
                    <select id="arc-quick-select" class="arc-select" title="Switch game"></select>
                </div>
                <div class="arc-right">
                    <button type="button" id="arc-prev-btn" class="arc-btn">&larr; Prev</button>
                    <button type="button" id="arc-next-btn" class="arc-btn">Next &rarr;</button>
                    <button type="button" id="arc-mirror-btn" class="arc-btn">Server 1</button>
                    <button type="button" id="arc-crop-btn" class="arc-btn primary">Hide Header: ON</button>
                    <button type="button" id="arc-url-btn" class="arc-btn">Custom URL</button>
                    <button type="button" id="arc-fs-btn" class="arc-btn">Fullscreen</button>
                    <button type="button" id="arc-exit-btn" class="arc-btn danger">Exit</button>
                </div>
            </div>
            <div class="arc-stage crop-header" id="arc-stage"></div>
            <div class="arc-drawer" id="arc-drawer">
                <div style="display:flex;gap:6px;">
                    <input type="text" id="arc-search" class="arc-input" style="flex:1;" placeholder="Search 300 games or code...">
                    <select id="arc-cat" class="arc-select">
                        <option value="All">All (${CATALOG.length})</option>
                        <option value="Multiplayer">Multiplayer</option>
                        <option value="Papa's Gameria">Papa's Gameria</option>
                        <option value="Arcade">Arcade</option>
                        <option value="Action">Action</option>
                        <option value="Racing">Racing</option>
                        <option value="Sports">Sports</option>
                        <option value="Puzzle">Puzzle</option>
                        <option value="Strategy">Strategy</option>
                        <option value="Casual">Casual</option>
                        <option value="Custom">Custom</option>
                    </select>
                </div>
                <div class="arc-drawer-list" id="arc-drawer-list"></div>
            </div>
        `;

        populateQuickSelect();
        renderDrawerList();

        const drawer = document.getElementById("arc-drawer");
        document.getElementById("arc-drawer-btn").addEventListener("click", () => {
            drawer.classList.toggle("open");
            if (drawer.classList.contains("open")) {
                document.getElementById("arc-search").focus();
            }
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

        document.getElementById("arc-mirror-btn").addEventListener("click", () => {
            mirrorIndex++;
            loadActiveGame();
        });

        document.getElementById("arc-crop-btn").addEventListener("click", function () {
            cropHeader = !cropHeader;
            this.textContent = cropHeader ? "Hide Header: ON" : "Hide Header: OFF";
            this.classList.toggle("primary", cropHeader);
            const stage = document.getElementById("arc-stage");
            if (stage && currentGame.mode !== "mp") {
                stage.classList.toggle("crop-header", cropHeader);
            }
        });

        document.getElementById("arc-url-btn").addEventListener("click", () => {
            const u = prompt("Paste direct game embed URL (https://...):", (currentGame.urls && currentGame.urls[0]) || "");
            if (u && u.trim().startsWith("http")) {
                const name = prompt("Game Name:", "Custom Game") || "Custom Game";
                const newGame = {
                    code: String(1001 + CATALOG.length),
                    name: name.trim(),
                    cat: "Custom",
                    mode: "iframe",
                    urls: [u.trim()]
                };
                CATALOG.push(newGame);
                try {
                    const saved = JSON.parse(localStorage.getItem("arcade_custom_games") || "[]");
                    saved.push({ name: newGame.name, url: u.trim() });
                    localStorage.setItem("arcade_custom_games", JSON.stringify(saved));
                } catch (e) {}
                populateQuickSelect();
                renderDrawerList();
                selectGame(newGame);
            }
        });

        document.getElementById("arc-fs-btn").addEventListener("click", () => {
            const stage = document.getElementById("arc-stage");
            if (stage && stage.requestFullscreen) {
                stage.requestFullscreen().catch(() => {});
            }
        });

        document.getElementById("arc-exit-btn").addEventListener("click", () => {
            stopGame();
            if (window.opener) window.close();
            window.location.href = window.NEWSPAPER_HOME_URL || "/";
        });

        document.getElementById("arc-search").addEventListener("input", renderDrawerList);
        document.getElementById("arc-cat").addEventListener("change", renderDrawerList);

        loadActiveGame();
    }

    function populateQuickSelect() {
        const sel = document.getElementById("arc-quick-select");
        if (!sel) return;
        sel.innerHTML = CATALOG.map(g => `<option value="${g.code}">${g.code} - ${g.name}</option>`).join("");
        sel.value = currentGame.code;
    }

    function renderDrawerList() {
        const list = document.getElementById("arc-drawer-list");
        const q = (document.getElementById("arc-search")?.value || "").trim().toLowerCase();
        const cat = document.getElementById("arc-cat")?.value || "All";
        if (!list) return;

        list.innerHTML = "";
        CATALOG.filter(g => {
            const okCat = cat === "All" || g.cat === cat;
            const okText = !q || g.name.toLowerCase().includes(q) || g.code.includes(q) || g.cat.toLowerCase().includes(q);
            return okCat && okText;
        }).forEach(g => {
            const item = document.createElement("div");
            item.className = "arc-item" + (g.code === currentGame.code ? " active" : "");
            item.innerHTML = `
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:8px;">${g.name}</span>
                <span class="arc-code">${g.code}</span>
            `;
            item.addEventListener("click", () => {
                document.getElementById("arc-drawer").classList.remove("open");
                selectGame(g);
            });
            list.appendChild(item);
        });
    }

    function selectGame(game) {
        currentGame = game;
        mirrorIndex = 0;
        document.getElementById("arc-cur-code").textContent = game.code;
        document.getElementById("arc-cur-title").textContent = game.name;
        const sel = document.getElementById("arc-quick-select");
        if (sel) sel.value = game.code;
        renderDrawerList();
        loadActiveGame();
    }

    function loadActiveGame() {
        stopGame();
        const stage = document.getElementById("arc-stage");
        const mirrorBtn = document.getElementById("arc-mirror-btn");
        const cropBtn = document.getElementById("arc-crop-btn");
        if (!stage) return;

        if (currentGame.mode === "mp") {
            stage.classList.remove("crop-header");
            if (mirrorBtn) mirrorBtn.style.display = "none";
            if (cropBtn) cropBtn.style.display = "none";
            stage.innerHTML = `<div id="mp-stage" style="width:100%;max-width:880px;padding:16px;display:flex;flex-direction:column;align-items:center;"></div>`;
            runAmongUsMP(document.getElementById("mp-stage"));
            return;
        }

        stage.classList.toggle("crop-header", cropHeader);
        if (cropBtn) cropBtn.style.display = "inline-block";

        const urls = currentGame.urls || [];
        const activeUrl = urls[mirrorIndex % urls.length];
        if (mirrorBtn) {
            mirrorBtn.style.display = urls.length > 1 ? "inline-block" : "none";
            mirrorBtn.textContent = `Server ${(mirrorIndex % urls.length) + 1}/${urls.length}`;
        }

        stage.innerHTML = `
            <iframe
                src="${activeUrl}"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
                allow="autoplay; fullscreen; gamepad"
                allowfullscreen
            ></iframe>
        `;
    }

    function runAmongUsMP(stage) {
        let pid = sessionStorage.getItem("ss_pid") || Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("ss_pid", pid);
        let roomCode = "";
        let roomState = null;
        let serverNow = Date.now() / 1000;
        let keys = {};
        let miniTaskOpen = false;
        let miniTaskProgress = 0;

        stage.innerHTML = `
            <div id="au-lobby" style="background:#0d1117;border:1px solid #30363d;padding:22px;border-radius:12px;width:100%;max-width:440px;">
                <h2 style="margin-top:0;color:#58a6ff;">Among Us: Starship Sabotage</h2>
                <p style="font-size:0.85rem;color:#8b949e;margin-top:0;">6-Room Ship • Vents • Sabotage • Fog of War • Body Reports</p>
                <input id="au-name" class="arc-input" style="width:100%;box-sizing:border-box;margin-bottom:10px;padding:9px;" value="Crew_${pid.slice(0,3)}" placeholder="Enter Crewmate Name">
                <button id="au-create" class="arc-btn primary" style="width:100%;margin-bottom:12px;padding:9px;font-size:0.9rem;">Create Multiplayer Room</button>
                <div style="display:flex;gap:8px;">
                    <input id="au-code-in" class="arc-input" style="flex:1;text-transform:uppercase;padding:9px;" placeholder="4-Letter Room Code">
                    <button id="au-join" class="arc-btn" style="padding:9px 16px;">Join Room</button>
                </div>
                <div id="au-err" style="color:#f85149;font-size:0.85rem;margin-top:8px;"></div>
            </div>

            <div id="au-arena" style="display:none;width:100%;gap:14px;flex-wrap:wrap;justify-content:center;align-items:flex-start;">
                <div style="position:relative;">
                    <div id="au-hud" style="display:flex;justify-content:space-between;align-items:center;background:#0d1117;border:1px solid #30363d;padding:8px 14px;border-radius:8px;margin-bottom:8px;font-size:0.86rem;"></div>
                    <canvas id="au-cv" class="gh-canvas" width="600" height="400"></canvas>
                    <div id="au-minitask" style="display:none;position:absolute;top:110px;left:150px;width:300px;background:#161b22;border:2px solid #58a6ff;border-radius:10px;padding:16px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.85);">
                        <div style="font-weight:bold;margin-bottom:8px;">SYSTEM CALIBRATION</div>
                        <div style="font-size:0.8rem;color:#8b949e;margin-bottom:10px;">Click the button 4 times to stabilize power!</div>
                        <div id="au-task-bar" style="height:12px;background:#0d1117;border-radius:6px;overflow:hidden;margin-bottom:12px;">
                            <div id="au-task-fill" style="height:100%;width:0%;background:#22c55e;"></div>
                        </div>
                        <button type="button" id="au-task-click" class="arc-btn primary" style="padding:8px 18px;">Calibrate Node</button>
                        <button type="button" id="au-task-close" class="arc-btn" style="margin-left:6px;">Cancel</button>
                    </div>
                    <div id="au-actions" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"></div>
                </div>

                <div style="width:260px;background:#0d1117;border:1px solid #30363d;border-radius:8px;padding:10px;display:flex;flex-direction:column;height:460px;">
                    <div style="font-weight:bold;border-bottom:1px solid #30363d;padding-bottom:6px;margin-bottom:6px;">Ship Comms &amp; Voting</div>
                    <div id="au-vote-box" style="margin-bottom:8px;"></div>
                    <div id="au-chat-log" style="flex:1;overflow-y:auto;font-size:0.8rem;margin-bottom:8px;line-height:1.4;"></div>
                    <form id="au-chat-form" style="display:flex;gap:4px;">
                        <input id="au-chat-in" class="arc-input" style="flex:1;" placeholder="Discuss suspects...">
                        <button type="submit" class="arc-btn primary">Send</button>
                    </form>
                </div>
            </div>
        `;

        const WALLS = [
            { x: 185, y: 15, w: 14, h: 115 },
            { x: 185, y: 270, w: 14, h: 115 },
            { x: 400, y: 15, w: 14, h: 115 },
            { x: 400, y: 270, w: 14, h: 115 },
            { x: 15, y: 193, w: 110, h: 14 },
            { x: 475, y: 193, w: 110, h: 14 }
        ];

        const ROOM_LABELS = [
            { x: 95, y: 40, name: "REACTOR" },
            { x: 300, y: 40, name: "CAFETERIA" },
            { x: 505, y: 40, name: "WEAPONS" },
            { x: 95, y: 375, name: "ELECTRICAL" },
            { x: 300, y: 375, name: "MEDBAY" },
            { x: 505, y: 375, name: "NAVIGATION" }
        ];

        const TASK_ZONES = [
            { x: 65, y: 85, label: "Reactor Core", type: "task" },
            { x: 535, y: 85, label: "Laser Turret", type: "task" },
            { x: 65, y: 315, label: "Fix Wiring", type: "lights" },
            { x: 300, y: 325, label: "MedBay Scan", type: "task" },
            { x: 535, y: 315, label: "Chart Course", type: "task" }
        ];

        const VENTS = [
            { x: 145, y: 60 },
            { x: 145, y: 340 },
            { x: 455, y: 340 },
            { x: 455, y: 60 }
        ];

        function hitsWall(nx, ny) {
            const r = 13;
            return WALLS.some(w =>
                nx + r > w.x && nx - r < w.x + w.w &&
                ny + r > w.y && ny - r < w.y + w.h
            );
        }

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

        document.getElementById("au-task-click").addEventListener("click", async () => {
            miniTaskProgress += 25;
            document.getElementById("au-task-fill").style.width = miniTaskProgress + "%";
            if (miniTaskProgress >= 100) {
                miniTaskOpen = false;
                miniTaskProgress = 0;
                document.getElementById("au-minitask").style.display = "none";
                await api("/api/mp/sync", { code: roomCode, pid, action: "task" });
            }
        });

        document.getElementById("au-task-close").addEventListener("click", () => {
            miniTaskOpen = false;
            miniTaskProgress = 0;
            document.getElementById("au-minitask").style.display = "none";
        });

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
                if (roomState.phase === "playing" && !miniTaskOpen) {
                    let nx = me.x;
                    let ny = me.y;
                    const spd = 5;
                    if (keys["w"] || keys["arrowup"]) ny -= spd;
                    if (keys["s"] || keys["arrowdown"]) ny += spd;
                    if (keys["a"] || keys["arrowleft"]) nx -= spd;
                    if (keys["d"] || keys["arrowright"]) nx += spd;
                    nx = Math.max(26, Math.min(574, nx));
                    ny = Math.max(26, Math.min(374, ny));
                    if (!me.alive || !hitsWall(nx, me.y)) me.x = nx;
                    if (!me.alive || !hitsWall(me.x, ny)) me.y = ny;
                }
                const res = await api("/api/mp/sync", { code: roomCode, pid, x: me.x, y: me.y });
                if (res.ok) {
                    roomState = res.room;
                    serverNow = res.server_now || (Date.now() / 1000);
                    renderArena();
                }
            }, 110);
        }

        function renderArena() {
            const me = roomState.players[pid];
            if (!me) return;

            const roleText = roomState.phase === "lobby"
                ? "LOBBY"
                : me.role === "impostor"
                    ? "<span style='color:#f85149;font-weight:bold;'>IMPOSTOR</span>"
                    : "<span style='color:#58a6ff;font-weight:bold;'>CREWMATE</span>";

            let sabAlert = "";
            if (roomState.sabotage === "reactor") {
                const left = Math.max(0, Math.ceil(roomState.sabotage_end - serverNow));
                sabAlert = `<span style="color:#f85149;font-weight:bold;">REACTOR: ${left}s!</span>`;
            } else if (roomState.sabotage === "lights") {
                sabAlert = `<span style="color:#eab308;font-weight:bold;">LIGHTS OUT!</span>`;
            }

            document.getElementById("au-hud").innerHTML = `
                <span>Room: <strong>${roomState.code}</strong> (${Object.keys(roomState.players).length})</span>
                <span>Role: ${roleText} ${!me.alive ? "(GHOST)" : ""}</span>
                ${sabAlert}
                <span>Tasks: <strong>${roomState.tasks_done}/${roomState.tasks_goal}</strong></span>
            `;

            const actions = document.getElementById("au-actions");
            actions.innerHTML = "";

            if (roomState.phase === "lobby" || roomState.phase === "gameover") {
                if (roomState.host === pid) {
                    const startBtn = document.createElement("button");
                    startBtn.className = "arc-btn primary";
                    startBtn.textContent = roomState.phase === "gameover" ? "Play Again" : "Start Match";
                    startBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "start" });
                    actions.appendChild(startBtn);
                } else {
                    actions.innerHTML = "<span style='font-size:0.85rem;color:#8b949e;'>Waiting for host to start...</span>";
                }
            } else if (roomState.phase === "playing" && me.alive) {
                const nearZone = TASK_ZONES.find(z => Math.hypot(me.x - z.x, me.y - z.y) < 46);
                if (roomState.sabotage && nearZone) {
                    if ((roomState.sabotage === "lights" && nearZone.type === "lights") ||
                        (roomState.sabotage === "reactor" && nearZone.label === "Reactor Core")) {
                        const fixBtn = document.createElement("button");
                        fixBtn.className = "arc-btn primary";
                        fixBtn.textContent = "Repair " + roomState.sabotage.toUpperCase();
                        fixBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "fix_sabotage" });
                        actions.appendChild(fixBtn);
                    }
                } else if (me.role === "crew" && nearZone) {
                    const tBtn = document.createElement("button");
                    tBtn.className = "arc-btn primary";
                    tBtn.textContent = "Do Task: " + nearZone.label;
                    tBtn.onclick = () => {
                        miniTaskOpen = true;
                        miniTaskProgress = 0;
                        document.getElementById("au-task-fill").style.width = "0%";
                        document.getElementById("au-minitask").style.display = "block";
                    };
                    actions.appendChild(tBtn);
                }

                if (me.role === "impostor") {
                    const cdLeft = Math.max(0, Math.ceil((me.kill_cd || 0) - serverNow));
                    const victim = Object.values(roomState.players).find(
                        p => p.id !== pid && p.alive && p.role !== "impostor" && Math.hypot(me.x - p.x, me.y - p.y) < 55
                    );
                    const kBtn = document.createElement("button");
                    kBtn.className = "arc-btn danger";
                    kBtn.disabled = !victim || cdLeft > 0;
                    kBtn.textContent = cdLeft > 0 ? `Eliminate (${cdLeft}s)` : (victim ? `Eliminate ${victim.name}` : "Eliminate");
                    kBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "kill", target: victim.id });
                    actions.appendChild(kBtn);

                    const nearVentIdx = VENTS.findIndex(v => Math.hypot(me.x - v.x, me.y - v.y) < 40);
                    if (nearVentIdx !== -1) {
                        const vBtn = document.createElement("button");
                        vBtn.className = "arc-btn";
                        vBtn.textContent = "Vent Jump";
                        vBtn.onclick = () => {
                            const nextVent = VENTS[(nearVentIdx + 1) % VENTS.length];
                            me.x = nextVent.x;
                            me.y = nextVent.y;
                        };
                        actions.appendChild(vBtn);
                    }

                    if (!roomState.sabotage) {
                        const sLights = document.createElement("button");
                        sLights.className = "arc-btn";
                        sLights.textContent = "Sabotage Lights";
                        sLights.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "sabotage", sab_type: "lights" });
                        actions.appendChild(sLights);

                        const sReac = document.createElement("button");
                        sReac.className = "arc-btn";
                        sReac.textContent = "Sabotage Reactor";
                        sReac.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "sabotage", sab_type: "reactor" });
                        actions.appendChild(sReac);
                    }
                }

                const nearBody = (roomState.bodies || []).find(b => Math.hypot(me.x - b.x, me.y - b.y) < 60);
                if (nearBody) {
                    const rBtn = document.createElement("button");
                    rBtn.className = "arc-btn danger";
                    rBtn.textContent = "REPORT BODY";
                    rBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "report" });
                    actions.appendChild(rBtn);
                }

                if (Math.hypot(me.x - 300, me.y - 190) < 55) {
                    const mBtn = document.createElement("button");
                    mBtn.className = "arc-btn primary";
                    mBtn.textContent = "Emergency Buzzer";
                    mBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "meeting" });
                    actions.appendChild(mBtn);
                }
            }

            const voteBox = document.getElementById("au-vote-box");
            voteBox.innerHTML = "";
            if (roomState.phase === "meeting" && me.alive) {
                voteBox.innerHTML = "<div style='font-size:0.75rem;color:#d29922;margin-bottom:4px;'>VOTE TO EJECT:</div>";
                Object.values(roomState.players).filter(p => p.alive).forEach(p => {
                    const vb = document.createElement("button");
                    vb.className = "arc-btn";
                    vb.style.cssText = "padding:3px 7px;font-size:0.75rem;margin:2px;";
                    vb.textContent = p.name + (me.voted === p.id ? " ✓" : "");
                    vb.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "vote", vote_for: p.id });
                    voteBox.appendChild(vb);
                });
                const skipBtn = document.createElement("button");
                skipBtn.className = "arc-btn";
                skipBtn.style.cssText = "padding:3px 7px;font-size:0.75rem;margin:2px;";
                skipBtn.textContent = "Skip Vote" + (me.voted === "skip" ? " ✓" : "");
                skipBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "vote", vote_for: "skip" });
                voteBox.appendChild(skipBtn);
            }

            const chatLog = document.getElementById("au-chat-log");
            chatLog.innerHTML = roomState.chat.map(c => `<div><strong>${c.sender}:</strong> ${c.text}</div>`).join("");
            chatLog.scrollTop = chatLog.scrollHeight;

            const cv = document.getElementById("au-cv");
            if (!cv) return;
            const ctx = cv.getContext("2d");

            ctx.fillStyle = "#090d16";
            ctx.fillRect(0, 0, 600, 400);
            ctx.strokeStyle = "#161b22";
            for (let gx = 0; gx < 600; gx += 30) {
                ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 400); ctx.stroke();
            }
            for (let gy = 0; gy < 400; gy += 30) {
                ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(600, gy); ctx.stroke();
            }

            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 4;
            ctx.strokeRect(14, 14, 572, 372);
            ctx.lineWidth = 1;
            ctx.fillStyle = "#334155";
            WALLS.forEach(w => ctx.fillRect(w.x, w.y, w.w, w.h));

            ctx.fillStyle = "rgba(148, 163, 184, 0.35)";
            ctx.font = "bold 11px sans-serif";
            ctx.textAlign = "center";
            ROOM_LABELS.forEach(r => ctx.fillText(r.name, r.x, r.y));

            ctx.fillStyle = "#1e293b";
            ctx.beginPath(); ctx.arc(300, 190, 26, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#ef4444";
            ctx.beginPath(); ctx.arc(300, 190, 9, 0, Math.PI * 2); ctx.fill();

            VENTS.forEach(v => {
                ctx.fillStyle = "#1e293b";
                ctx.fillRect(v.x - 12, v.y - 9, 24, 18);
                ctx.strokeStyle = "#64748b";
                ctx.strokeRect(v.x - 12, v.y - 9, 24, 18);
            });

            TASK_ZONES.forEach(z => {
                const isSabTarget = (roomState.sabotage === "lights" && z.type === "lights") ||
                                    (roomState.sabotage === "reactor" && z.label === "Reactor Core");
                ctx.fillStyle = isSabTarget ? "#ef4444" : "#eab308";
                ctx.fillRect(z.x - 13, z.y - 13, 26, 26);
                ctx.fillStyle = "#e2e8f0";
                ctx.font = "10px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(z.label, z.x, z.y + 24);
            });

            (roomState.bodies || []).forEach(b => {
                ctx.fillStyle = b.color;
                ctx.fillRect(b.x - 13, b.y, 26, 12);
                ctx.fillStyle = "#f8fafc";
                ctx.fillRect(b.x - 3, b.y - 5, 6, 7);
            });

            Object.values(roomState.players).forEach(p => {
                if (!p.alive && me.alive) return;
                ctx.globalAlpha = p.alive ? 1 : 0.4;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x - 15, p.y - 10, 5, 18);
                ctx.fillRect(p.x - 11, p.y - 15, 22, 27);
                ctx.fillStyle = "#bae6fd";
                ctx.fillRect(p.x - 3, p.y - 10, 14, 7);
                ctx.fillStyle = (me.role === "impostor" && p.role === "impostor") ? "#f85149" : "#ffffff";
                ctx.font = "bold 11px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(p.name, p.x, p.y - 21);
                ctx.globalAlpha = 1;
            });

            if (roomState.phase === "playing" && roomState.sabotage === "lights" && me.alive && me.role === "crew") {
                const grad = ctx.createRadialGradient(me.x, me.y, 45, me.x, me.y, 120);
                grad.addColorStop(0, "rgba(0,0,0,0)");
                grad.addColorStop(1, "rgba(0,0,0,0.96)");
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 600, 400);
            }

            if (roomState.phase === "gameover") {
                ctx.fillStyle = "rgba(0,0,0,0.82)";
                ctx.fillRect(0, 145, 600, 100);
                ctx.fillStyle = "#facc15";
                ctx.font = "bold 21px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(roomState.winner, 300, 202);
            }
        }
    }

    document.addEventListener("DOMContentLoaded", initArcade);
})();
