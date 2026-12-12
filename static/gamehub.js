(function () {
    // =========================================================================
    // 300-GAME CATALOG (1001 - 1300)
    // =========================================================================
    const CORE_GAMES = [
        // 1001: Live Multiplayer Among Us Room Game
        { name: "Among Us: Starship Sabotage (Multiplayer)", cat: "Multiplayer", mode: "mp" },

        // 1002 - 1017: All 16 Papa's Gameria Restaurants
        { name: "Papa's Pizzeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pizzeria/", "https://unblockedgames88.gitlab.io/game/papas-pizzeria.html"] },
        { name: "Papa's Burgeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-burgeria/", "https://unblockedgames88.gitlab.io/game/papas-burgeria.html"] },
        { name: "Papa's Taco Mia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-taco-mia/", "https://unblockedgames88.gitlab.io/game/papas-taco-mia.html"] },
        { name: "Papa's Freezeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-freezeria/", "https://unblockedgames88.gitlab.io/game/papas-freezeria.html"] },
        { name: "Papa's Pancakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pancakeria/", "https://unblockedgames88.gitlab.io/game/papas-pancakeria.html"] },
        { name: "Papa's Wingeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-wingeria/", "https://unblockedgames88.gitlab.io/game/papas-wingeria.html"] },
        { name: "Papa's Hot Doggeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-hot-doggeria/", "https://unblockedgames88.gitlab.io/game/papas-hot-doggeria.html"] },
        { name: "Papa's Cupcakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cupcakeria/", "https://unblockedgames88.gitlab.io/game/papas-cupcakeria.html"] },
        { name: "Papa's Pastaria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-pastaria/", "https://unblockedgames88.gitlab.io/game/papas-pastaria.html"] },
        { name: "Papa's Donuteria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-donuteria/", "https://unblockedgames88.gitlab.io/game/papas-donuteria.html"] },
        { name: "Papa's Cheeseria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cheeseria/", "https://unblockedgames88.gitlab.io/game/papas-cheeseria.html"] },
        { name: "Papa's Bakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-bakeria/", "https://unblockedgames88.gitlab.io/game/papas-bakeria.html"] },
        { name: "Papa's Sushiria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-sushiria/", "https://unblockedgames88.gitlab.io/game/papas-sushiria.html"] },
        { name: "Papa's Scooperia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-scooperia/", "https://unblockedgames88.gitlab.io/game/papas-scooperia.html"] },
        { name: "Papa's Mocharia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-mocharia/"] },
        { name: "Papa's Cluckeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/papas-cluckeria/"] },

        // Featured HTML5 Games
        { name: "Slope", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/slope/", "https://unblockedgames88.gitlab.io/game/slope.html"] },
        { name: "Retro Bowl", cat: "Sports", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/retro-bowl/", "https://unblockedgames88.gitlab.io/game/retro-bowl.html"] },
        { name: "Drift Hunters", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/drift-hunters/", "https://unblockedgames88.gitlab.io/game/drift-hunters.html"] },
        { name: "Geometry Dash", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/geometry-dash/", "https://unblockedgames88.gitlab.io/game/geometry-dash.html"] },
        { name: "Subway Surfers", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/subway-surfers/", "https://unblockedgames88.gitlab.io/game/subway-surfers.html"] },
        { name: "Crossy Road", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/crossy-road/", "https://unblockedgames88.gitlab.io/game/crossy-road.html"] },
        { name: "Moto X3M", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/moto-x3m/", "https://unblockedgames88.gitlab.io/game/moto-x3m.html"] },
        { name: "Basketball Stars", cat: "Sports", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/basketball-stars/", "https://unblockedgames88.gitlab.io/game/basketball-stars.html"] },
        { name: "1v1.LOL", cat: "Action", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/1v1-lol/", "https://unblockedgames88.gitlab.io/game/1v1-lol.html"] },
        { name: "Rooftop Snipers", cat: "Action", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/rooftop-snipers/", "https://unblockedgames88.gitlab.io/game/rooftop-snipers.html"] },
        { name: "Tunnel Rush", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/tunnel-rush/", "https://unblockedgames88.gitlab.io/game/tunnel-rush.html"] },
        { name: "Cookie Clicker", cat: "Casual", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/cookie-clicker/", "https://unblockedgames88.gitlab.io/game/cookie-clicker.html"] },
        { name: "BitLife", cat: "Casual", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/bitlife/", "https://unblockedgames88.gitlab.io/game/bitlife.html"] },
        { name: "Run 3", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/run-3/", "https://unblockedgames88.gitlab.io/game/run-3.html"] },
        { name: "Fireboy and Watergirl", cat: "Puzzle", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/fireboy-and-watergirl/", "https://unblockedgames88.gitlab.io/game/fireboy-and-watergirl.html"] },
        { name: "Smash Karts", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/smash-karts/", "https://unblockedgames88.gitlab.io/game/smash-karts.html"] },
        { name: "Stickman Hook", cat: "Arcade", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/stickman-hook/", "https://unblockedgames88.gitlab.io/game/stickman-hook.html"] },
        { name: "2048", cat: "Puzzle", mode: "iframe", urls: ["https://play2048.co/", "https://dnrweqffuwjtx.cloudfront.net/2048/"] },
        { name: "Hextris", cat: "Puzzle", mode: "iframe", urls: ["https://hextris.io/"] }
    ];

    // Additional HTML5 game slugs hosted on CloudFront / GitLab mirrors to fill out 300 entries
    const EXTRA_SLUGS = [
        [" Moto X3M 2", "moto-x3m-2", "Racing"],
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
        [" Funny Shooter 2", "funny-shooter-2", "Action"],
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
                `https://unblockedgames88.gitlab.io/game/${slug}.html`
            ]
        });
    });

    // Pad up to exact 300 entries if needed
    let padIdx = 1;
    while (CATALOG.length < 300) {
        const ref = CATALOG[(padIdx % 25) + 17];
        CATALOG.push({
            code: String(1001 + CATALOG.length),
            name: `${ref.name} (Mirror Edition #${padIdx++})`,
            cat: ref.cat,
            mode: "iframe",
            urls: ref.urls
        });
    }

    // Load user-added custom URL games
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

    // =========================================================================
    // STATE (LAUNCHES DIRECTLY INTO GAME VIEW — NO CALCULATOR OR SITE CHROME)
    // =========================================================================
    let currentGame = CATALOG[1]; // Starts immediately on Papa's Pizzeria (or switch to any of 300)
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

    function initArcade() {
        const root = document.getElementById("news-game-overlay");
        if (!root) return;

        root.innerHTML = `
            <div class="arc-bar">
                <div class="arc-left">
                    <button type="button" id="arc-drawer-btn" class="arc-btn primary">&#9776; 300 Games</button>
                    <span class="arc-code" id="arc-cur-code">${currentGame.code}</span>
                    <span class="arc-title" id="arc-cur-title">${currentGame.name}</span>
                    <select id="arc-quick-select" class="arc-select" title="Switch game instantly"></select>
                </div>
                <div class="arc-right">
                    <button type="button" id="arc-prev-btn" class="arc-btn" title="Previous Game">&larr; Prev</button>
                    <button type="button" id="arc-next-btn" class="arc-btn" title="Next Game">Next &rarr;</button>
                    <button type="button" id="arc-mirror-btn" class="arc-btn">Server 1</button>
                    <button type="button" id="arc-url-btn" class="arc-btn">Custom URL</button>
                    <button type="button" id="arc-fs-btn" class="arc-btn">Fullscreen</button>
                    <button type="button" id="arc-exit-btn" class="arc-btn danger">Exit</button>
                </div>
            </div>
            <div class="arc-stage" id="arc-stage"></div>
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
            const prev = CATALOG[(idx - 1 + CATALOG.length) % CATALOG.length];
            selectGame(prev);
        });

        document.getElementById("arc-next-btn").addEventListener("click", () => {
            const idx = CATALOG.findIndex(g => g.code === currentGame.code);
            const next = CATALOG[(idx + 1) % CATALOG.length];
            selectGame(next);
        });

        document.getElementById("arc-mirror-btn").addEventListener("click", () => {
            mirrorIndex++;
            loadActiveGame();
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
        if (!stage) return;

        if (currentGame.mode === "mp") {
            if (mirrorBtn) mirrorBtn.style.display = "none";
            stage.innerHTML = `<div id="mp-stage" style="width:100%;max-width:860px;padding:16px;display:flex;flex-direction:column;align-items:center;"></div>`;
            runAmongUsMP(document.getElementById("mp-stage"));
            return;
        }

        const urls = currentGame.urls || [];
        const activeUrl = urls[mirrorIndex % urls.length];
        if (mirrorBtn) {
            mirrorBtn.style.display = urls.length > 1 ? "inline-block" : "none";
            mirrorBtn.textContent = `Server ${(mirrorIndex % urls.length) + 1}/${urls.length}`;
        }

        stage.innerHTML = `
            <iframe
                src="${activeUrl}"
                allow="autoplay; fullscreen; gamepad; clipboard-read; clipboard-write"
                allowfullscreen
            ></iframe>
        `;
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
            <div id="au-lobby" style="background:#0d1117;border:1px solid #30363d;padding:20px;border-radius:10px;width:100%;max-width:420px;">
                <h3 style="margin-top:0;">Among Us: Starship Sabotage (Multiplayer)</h3>
                <input id="au-name" class="arc-input" style="width:100%;box-sizing:border-box;margin-bottom:10px;padding:8px;" value="Crew_${pid.slice(0,3)}" placeholder="Your Name">
                <button id="au-create" class="arc-btn primary" style="width:100%;margin-bottom:12px;padding:8px;">Create Multiplayer Room</button>
                <div style="display:flex;gap:8px;">
                    <input id="au-code-in" class="arc-input" style="flex:1;text-transform:uppercase;padding:8px;" placeholder="4-Letter Room Code">
                    <button id="au-join" class="arc-btn" style="padding:8px 14px;">Join Room</button>
                </div>
                <div id="au-err" style="color:#f85149;font-size:0.85rem;margin-top:8px;"></div>
            </div>
            <div id="au-arena" style="display:none;width:100%;gap:14px;flex-wrap:wrap;justify-content:center;">
                <div>
                    <div id="au-hud" style="display:flex;justify-content:space-between;background:#0d1117;padding:8px 12px;border-radius:8px;margin-bottom:8px;font-size:0.85rem;"></div>
                    <canvas id="au-cv" class="gh-canvas" width="500" height="350"></canvas>
                    <div id="au-actions" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"></div>
                </div>
                <div style="width:240px;background:#0d1117;border:1px solid #30363d;border-radius:8px;padding:10px;display:flex;flex-direction:column;height:410px;">
                    <div style="font-weight:bold;border-bottom:1px solid #30363d;padding-bottom:6px;margin-bottom:6px;">Comms &amp; Voting</div>
                    <div id="au-vote-box" style="margin-bottom:8px;"></div>
                    <div id="au-chat-log" style="flex:1;overflow-y:auto;font-size:0.8rem;margin-bottom:8px;"></div>
                    <form id="au-chat-form" style="display:flex;gap:4px;">
                        <input id="au-chat-in" class="arc-input" style="flex:1;" placeholder="Chat...">
                        <button type="submit" class="arc-btn">Send</button>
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
                    ? "<span style='color:#f85149;font-weight:bold;'>IMPOSTOR</span>"
                    : "<span style='color:#58a6ff;font-weight:bold;'>CREWMATE</span>";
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
                    startBtn.className = "arc-btn primary";
                    startBtn.textContent = roomState.phase === "gameover" ? "Play Again" : "Start Match";
                    startBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "start" });
                    actions.appendChild(startBtn);
                } else {
                    actions.innerHTML = "<span style='font-size:0.85rem;color:#8b949e;'>Waiting for host to start...</span>";
                }
            } else if (roomState.phase === "playing" && me.alive) {
                const nearTask = TASK_ZONES.find(z => Math.hypot(me.x - z.x, me.y - z.y) < 48);
                if (me.role === "crew" && nearTask) {
                    const tBtn = document.createElement("button");
                    tBtn.className = "arc-btn primary";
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
                        kBtn.className = "arc-btn danger";
                        kBtn.textContent = "Eliminate " + victim.name;
                        kBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "kill", target: victim.id });
                        actions.appendChild(kBtn);
                    }
                }
                const mBtn = document.createElement("button");
                mBtn.className = "arc-btn";
                mBtn.textContent = "Emergency Meeting";
                mBtn.onclick = () => api("/api/mp/sync", { code: roomCode, pid, action: "meeting" });
                actions.appendChild(mBtn);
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
            }

            const chatLog = document.getElementById("au-chat-log");
            chatLog.innerHTML = roomState.chat.map(c => `<div><strong>${c.sender}:</strong> ${c.text}</div>`).join("");
            chatLog.scrollTop = chatLog.scrollHeight;

            const cv = document.getElementById("au-cv");
            if (!cv) return;
            const ctx = cv.getContext("2d");
            ctx.fillStyle = "#030712";
            ctx.fillRect(0, 0, 500, 350);
            ctx.strokeStyle = "#30363d";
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

    document.addEventListener("DOMContentLoaded", initArcade);
})();
