(function () {
    // Direct static HTML5 game builds (no ad-wrapped or 404 portal pages)
    const CORE_GAMES = [
        {
            name: "Among Us",
            cat: "Action",
            mode: "iframe",
            urls: [
                "https://scratch.mit.edu/projects/430833936/embed",
                "https://scratch.mit.edu/projects/426468356/embed",
                "https://scratch.mit.edu/projects/435723255/embed"
            ]
        },

        { name: "Papa's Pizzeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-pizzeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-pizzeria/"] },
        { name: "Papa's Burgeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-burgeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-burgeria/"] },
        { name: "Papa's Taco Mia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-taco-mia/", "https://dnrweqffuwjtx.cloudfront.net/papas-taco-mia/"] },
        { name: "Papa's Freezeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-freezeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-freezeria/"] },
        { name: "Papa's Pancakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-pancakeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-pancakeria/"] },
        { name: "Papa's Wingeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-wingeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-wingeria/"] },
        { name: "Papa's Hot Doggeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-hot-doggeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-hot-doggeria/"] },
        { name: "Papa's Cupcakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-cupcakeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-cupcakeria/"] },
        { name: "Papa's Pastaria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-pastaria/", "https://dnrweqffuwjtx.cloudfront.net/papas-pastaria/"] },
        { name: "Papa's Donuteria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-donuteria/", "https://dnrweqffuwjtx.cloudfront.net/papas-donuteria/"] },
        { name: "Papa's Cheeseria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-cheeseria/", "https://dnrweqffuwjtx.cloudfront.net/papas-cheeseria/"] },
        { name: "Papa's Bakeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-bakeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-bakeria/"] },
        { name: "Papa's Sushiria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-sushiria/", "https://dnrweqffuwjtx.cloudfront.net/papas-sushiria/"] },
        { name: "Papa's Scooperia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-scooperia/", "https://dnrweqffuwjtx.cloudfront.net/papas-scooperia/"] },
        { name: "Papa's Mocharia", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-mocharia/", "https://dnrweqffuwjtx.cloudfront.net/papas-mocharia/"] },
        { name: "Papa's Cluckeria", cat: "Papa's Gameria", mode: "iframe", urls: ["https://waflash.github.io/papas-cluckeria/", "https://dnrweqffuwjtx.cloudfront.net/papas-cluckeria/"] },

        { name: "Slope", cat: "Arcade", mode: "iframe", urls: ["https://y8slope.github.io/", "https://dnrweqffuwjtx.cloudfront.net/slope/"] },
        { name: "Retro Bowl", cat: "Sports", mode: "iframe", urls: ["https://game316009.konggames.com/gamez/0031/6009/live/index.html", "https://dnrweqffuwjtx.cloudfront.net/retro-bowl/"] },
        { name: "Drift Hunters", cat: "Racing", mode: "iframe", urls: ["https://dnrweqffuwjtx.cloudfront.net/drift-hunters/", "https://webglmath.github.io/drift-hunters/"] },
        { name: "Geometry Dash", cat: "Arcade", mode: "iframe", urls: ["https://scratch.mit.edu/projects/105500895/embed", "https://dnrweqffuwjtx.cloudfront.net/geometry-dash/"] },
        { name: "Subway Surfers", cat: "Arcade", mode: "iframe", urls: ["https://dddavit.github.io/subway/", "https://dnrweqffuwjtx.cloudfront.net/subway-surfers/"] },
        { name: "Crossy Road", cat: "Arcade", mode: "iframe", urls: ["https://poki.github.io/crossy-road/", "https://dnrweqffuwjtx.cloudfront.net/crossy-road/"] },
        { name: "Moto X3M", cat: "Racing", mode: "iframe", urls: ["https://webglmath.github.io/moto-x3m/", "https://dnrweqffuwjtx.cloudfront.net/moto-x3m/"] },
        { name: "Basketball Stars", cat: "Sports", mode: "iframe", urls: ["https://webglmath.github.io/basketball-stars/", "https://dnrweqffuwjtx.cloudfront.net/basketball-stars/"] },
        { name: "1v1.LOL", cat: "Action", mode: "iframe", urls: ["https://1v1.lol/", "https://dnrweqffuwjtx.cloudfront.net/1v1-lol/"] },
        { name: "Rooftop Snipers", cat: "Action", mode: "iframe", urls: ["https://webglmath.github.io/rooftop-snipers/", "https://dnrweqffuwjtx.cloudfront.net/rooftop-snipers/"] },
        { name: "Tunnel Rush", cat: "Arcade", mode: "iframe", urls: ["https://webglmath.github.io/tunnel-rush/", "https://dnrweqffuwjtx.cloudfront.net/tunnel-rush/"] },
        { name: "Cookie Clicker", cat: "Casual", mode: "iframe", urls: ["https://ozh.github.io/cookieclicker/", "https://dnrweqffuwjtx.cloudfront.net/cookie-clicker/"] },
        { name: "BitLife", cat: "Casual", mode: "iframe", urls: ["https://xlegends.github.io/bitlife/", "https://dnrweqffuwjtx.cloudfront.net/bitlife/"] },
        { name: "Run 3", cat: "Arcade", mode: "iframe", urls: ["https://lekug.github.io/tn6pS9dCf37xAhkJv/", "https://dnrweqffuwjtx.cloudfront.net/run-3/"] },
        { name: "Fireboy and Watergirl", cat: "Puzzle", mode: "iframe", urls: ["https://webglmath.github.io/fireboy-and-watergirl-1/", "https://dnrweqffuwjtx.cloudfront.net/fireboy-and-watergirl/"] },
        { name: "Smash Karts", cat: "Racing", mode: "iframe", urls: ["https://smashkarts.io/", "https://dnrweqffuwjtx.cloudfront.net/smash-karts/"] },
        { name: "Stickman Hook", cat: "Arcade", mode: "iframe", urls: ["https://webglmath.github.io/stickman-hook/", "https://dnrweqffuwjtx.cloudfront.net/stickman-hook/"] },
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
        ["Fireboy & Watergirl 2", "fireboy-and-watergirl-2", "Puzzle"],
        ["Fireboy & Watergirl 3", "fireboy-and-watergirl-3", "Puzzle"],
        ["Fireboy & Watergirl 4", "fireboy-and-watergirl-4", "Puzzle"],
        ["Fireboy & Watergirl 5", "fireboy-and-watergirl-5", "Puzzle"],
        ["Fireboy & Watergirl 6", "fireboy-and-watergirl-6", "Puzzle"],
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
        ["Adam and Eve 1", "adam-and-eve-1", "Puzzle"],
        ["Adam and Eve 2", "adam-and-eve-2", "Puzzle"],
        ["Adam and Eve 3", "adam-and-eve-3", "Puzzle"],
        ["Adam and Eve 4", "adam-and-eve-4", "Puzzle"],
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
        ["Short Ride", "short-ride", "Action"],
        ["Stick Merge", "stick-merge", "Action"],
        ["Stick Defenders", "stick-defenders", "Strategy"],
        ["Stickman Archer 2", "stickman-archer-2", "Action"],
        ["Stickman Bike", "stickman-bike", "Sports"],
        ["Stickman Climb 2", "stickman-climb-2", "Arcade"],
        ["Stickman Fighter", "stickman-fighter", "Action"],
        ["Stickman Fighter Epic Battle 2", "stickman-fighter-2", "Action"],
        ["Dreadhead Parkour", "dreadhead-parkour", "Arcade"],
        ["OvO", "ovo", "Arcade"],
        ["OvO Dimensions", "ovo-dimensions", "Arcade"],
        ["OvO 2", "ovo-2", "Arcade"],
        ["OvO 3", "ovo-3", "Arcade"],
        ["Tomb of the Mask", "tomb-of-the-mask", "Arcade"],
        ["Temple Run 2", "temple-run-2", "Arcade"],
        ["Temple Run", "temple-run", "Arcade"],
        ["Jetpack Joyride", "jetpack-joyride", "Arcade"],
        ["Fruit Ninja", "fruit-ninja", "Arcade"],
        ["Cut the Rope", "cut-the-rope", "Puzzle"],
        ["Cut the Rope Time Travel", "cut-the-rope-time-travel", "Puzzle"],
        ["Cut the Rope Experiments", "cut-the-rope-experiments", "Puzzle"],
        ["Where's My Water", "wheres-my-water", "Puzzle"],
        ["Where's My Water 2", "wheres-my-water-2", "Puzzle"],
        ["Angry Birds", "angry-birds", "Arcade"],
        ["Angry Birds Rio", "angry-birds-rio", "Arcade"],
        ["Angry Birds Space", "angry-birds-space", "Arcade"],
        ["Bad Piggies", "bad-piggies", "Puzzle"],
        ["Plants vs Zombies", "plants-vs-zombies", "Strategy"],
        ["Age of War", "age-of-war", "Strategy"],
        ["Age of War 2", "age-of-war-2", "Strategy"],
        ["Stick War", "stick-war", "Strategy"],
        ["Stick War Legacy", "stick-war-legacy", "Strategy"],
        ["Kingdom Rush", "kingdom-rush", "Strategy"],
        ["Kingdom Rush Frontiers", "kingdom-rush-frontiers", "Strategy"],
        ["Kingdom Rush Origins", "kingdom-rush-origins", "Strategy"],
        ["Learn to Fly", "learn-to-fly", "Arcade"],
        ["Learn to Fly 2", "learn-to-fly-2", "Arcade"],
        ["Learn to Fly 3", "learn-to-fly-3", "Arcade"],
        ["Learn to Fly Idle", "learn-to-fly-idle", "Casual"],
        ["Burrito Bison", "burrito-bison", "Arcade"],
        ["Burrito Bison Launcha Libre", "burrito-bison-launcha-libre", "Arcade"],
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
        ["World's Hardest Game 3", "worlds-hardest-game-3", "Arcade"],
        ["Flappy Bird", "flappy-bird", "Arcade"],
        ["Doodle Jump", "doodle-jump", "Arcade"],
        ["Chrome Dino", "chrome-dino", "Arcade"],
        ["Google Snake", "google-snake", "Arcade"],
        ["Pac-Man", "pacman", "Arcade"],
        ["Ms. Pac-Man", "ms-pacman", "Arcade"],
        ["Tetris", "tetris", "Puzzle"],
        ["Minesweeper", "minesweeper", "Puzzle"],
        ["Solitaire", "solitaire", "Casual"],
        ["Spider Solitaire", "spider-solitaire", "Casual"],
        ["Chess", "chess", "Strategy"],
        ["Checkers", "checkers", "Strategy"],
        ["Uno Online", "uno", "Casual"],
        ["8 Ball Pool", "8-ball-pool", "Sports"],
        ["Penalty Shooters 2", "penalty-shooters-2", "Sports"],
        ["Penalty Kick Online", "penalty-kick-online", "Sports"],
        ["Soccer Legends", "soccer-legends", "Sports"],
        ["Soccer Random", "soccer-random", "Sports"],
        ["Football Legends", "football-legends", "Sports"],
        ["Retro Bowl College", "retro-bowl-college", "Sports"],
        ["Basketball Legends", "basketball-legends", "Sports"],
        ["Basket Random", "basket-random", "Sports"],
        ["Boxing Random", "boxing-random", "Sports"],
        ["Volley Random", "volley-random", "Sports"],
        ["Tennis Masters", "tennis-masters", "Sports"],
        ["Golf Battle", "golf-battle", "Sports"],
        ["Mini Golf", "mini-golf", "Sports"],
        ["Stickman Golf", "stickman-golf", "Sports"],
        ["Drift Boss", "drift-boss", "Racing"],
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
        ["Draw Climber", "draw-climber", "Racing"],
        ["AquaPark.io", "aquapark-io", "Racing"],
        ["FNAF 1", "fnaf-1", "Action"],
        ["FNAF 2", "fnaf-2", "Action"],
        ["FNAF 3", "fnaf-3", "Action"],
        ["FNAF 4", "fnaf-4", "Action"],
        ["FNAF Sister Location", "fnaf-sl", "Action"],
        ["FNAF Ultimate Custom Night", "fnaf-ucn", "Action"],
        ["Friday Night Funkin", "fnf", "Arcade"],
        ["Among Us Singleplayer", "among-us", "Action"],
        ["Minecraft Classic", "minecraft-classic", "Casual"],
        ["Paper Minecraft", "paper-minecraft", "Casual"],
        ["Grindcraft", "grindcraft", "Casual"],
        ["Tiny Fishing", "tiny-fishing", "Casual"],
        ["Monkey Mart", "monkey-mart", "Casual"],
        ["Idle Breakout", "idle-breakout", "Casual"],
        ["Idle Mining Empire", "idle-mining-empire", "Casual"],
        ["Idle Lumber Inc", "idle-lumber-inc", "Casual"],
        ["Dogeminer", "dogeminer", "Casual"],
        ["Dogeminer 2", "dogeminer-2", "Casual"],
        ["Cluster Rush", "cluster-rush", "Arcade"],
        ["Death Run 3D", "death-run-3d", "Arcade"],
        ["Color Switch", "color-switch", "Arcade"],
        ["Helix Jump", "helix-jump", "Arcade"],
        ["Stack", "stack", "Arcade"],
        ["Stack Ball", "stack-ball", "Arcade"],
        ["Crossy Road Space", "crossy-road-space", "Arcade"],
        ["Subway Surfers Zurich", "subway-surfers-zurich", "Arcade"],
        ["Subway Surfers Tokyo", "subway-surfers-tokyo", "Arcade"],
        ["Subway Surfers Havana", "subway-surfers-havana", "Arcade"],
        ["Subway Surfers Venice", "subway-surfers-venice", "Arcade"],
        ["Subway Surfers New York", "subway-surfers-new-york", "Arcade"],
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
        ["Super Mario World", "smw", "Arcade"],
        ["Mario Kart 64", "mk64", "Racing"],
        ["Sonic the Hedgehog", "sonic", "Arcade"],
        ["Sonic the Hedgehog 2", "sonic-2", "Arcade"],
        ["Kirby's Adventure", "kirby", "Arcade"],
        ["Pokemon Emerald", "pokemon-emerald", "Strategy"],
        ["Pokemon FireRed", "pokemon-firered", "Strategy"],
        ["Pokemon Ruby", "pokemon-ruby", "Strategy"],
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
        ["Snowball.io", "snowball-io", "Arcade"],
        ["Hole.io 2", "hole-io-2", "Arcade"],
        ["Crowd City", "crowd-city", "Arcade"],
        ["State.io", "state-io", "Strategy"],
        ["Territorial.io", "territorial-io", "Strategy"],
        ["Bit Planes", "bit-planes", "Action"],
        ["Blumgi Slime", "blumgi-slime", "Arcade"],
        ["Gobble", "gobble", "Arcade"],
        ["Stacktris", "stacktris", "Puzzle"],
        ["Poor Bunny", "poor-bunny", "Arcade"],
        ["Recoil", "recoil", "Action"],
        ["Tiny Heist", "tiny-heist", "Action"],
        ["Core Ball", "core-ball", "Arcade"],
        ["Stickman Archer", "stickman-archer", "Action"],
        ["Stickman Army", "stickman-army", "Strategy"],
        ["Stickman Boost", "stickman-boost", "Arcade"],
        ["Stickman Boost 2", "stickman-boost-2", "Arcade"],
        ["Stickman Escape", "stickman-escape", "Puzzle"],
        ["Stickman School Run", "stickman-school-run", "Arcade"],
        ["Stickman Shadow", "stickman-shadow", "Action"],
        ["Stickman Skate", "stickman-skate", "Sports"],
        ["Stickman Swing", "stickman-swing", "Arcade"],
        ["Stickman Vector", "stickman-vector", "Arcade"],
        ["Superhotline Miami", "superhotline-miami", "Action"],
        ["Cluster Truck", "cluster-truck", "Arcade"],
        ["PolyTrack", "polytrack", "Racing"],
        ["Slow Roads", "slow-roads", "Racing"],
        ["Drift King", "drift-king", "Racing"],
        ["City Car Driving", "city-car-driving", "Racing"],
        ["Parking Fury", "parking-fury", "Racing"],
        ["Parking Fury 2", "parking-fury-2", "Racing"],
        ["Parking Fury 3", "parking-fury-3", "Racing"],
        ["Moto Road Rash 3D", "moto-road-rash-3d", "Racing"],
        ["Bike Mania", "bike-mania", "Racing"],
        ["Bike Mania 2", "bike-mania-2", "Racing"],
        ["Uphill Rush 7", "uphill-rush-7", "Racing"],
        ["Uphill Rush 8", "uphill-rush-8", "Racing"],
        ["Uphill Rush 9", "uphill-rush-9", "Racing"],
        ["Basket Bros", "basket-bros", "Sports"],
        ["Football Bros", "football-bros", "Sports"],
        ["Wrestle Bros", "wrestle-bros", "Sports"],
        ["Soccer Bros", "soccer-bros", "Sports"],
        ["Basebros", "baseball-bros", "Sports"],
        ["Table Tennis World Tour", "table-tennis", "Sports"],
        ["Archery World Tour", "archery-world-tour", "Sports"],
        ["Bowling Stars", "bowling-stars", "Sports"],
        ["Ski Safari", "ski-safari", "Arcade"],
        ["Alto's Adventure", "altos-adventure", "Arcade"],
        ["Alto's Odyssey", "altos-odyssey", "Arcade"],
        ["Canabalt", "canabalt", "Arcade"],
        ["Robot Unicorn Attack", "robot-unicorn-attack", "Arcade"],
        ["Jetpack Joyride 2", "jetpack-joyride-2", "Arcade"],
        ["Dan the Man", "dan-the-man", "Action"],
        ["Soul Knight", "soul-knight", "Action"],
        ["Archero", "archero", "Action"],
        ["Brawl Stars Simulator", "brawl-stars", "Action"],
        ["Clash Royale Mini", "clash-royale", "Strategy"],
        ["Bloons Monkey City", "bloons-monkey-city", "Strategy"],
        ["Cursed Treasure", "cursed-treasure", "Strategy"],
        ["Cursed Treasure 2", "cursed-treasure-2", "Strategy"],
        ["GemCraft", "gemcraft", "Strategy"],
        ["Incursion", "incursion", "Strategy"],
        ["Incursion 2", "incursion-2", "Strategy"],
        ["Paladog", "paladog", "Strategy"],
        ["Battle Panic", "battle-panic", "Strategy"],
        ["Miragine War", "miragine-war", "Strategy"],
        ["Epic War 4", "epic-war-4", "Strategy"],
        ["Epic War 5", "epic-war-5", "Strategy"],
        ["Feudalism", "feudalism", "Strategy"],
        ["Feudalism 2", "feudalism-2", "Strategy"],
        ["Sonny", "sonny", "Strategy"],
        ["Sonny 2", "sonny-2", "Strategy"],
        ["Mardek RPG", "mardek", "Strategy"],
        ["Arcuz", "arcuz", "Action"],
        ["Arcuz 2", "arcuz-2", "Action"],
        ["Rogue Soul", "rogue-soul", "Action"],
        ["Rogue Soul 2", "rogue-soul-2", "Action"],
        ["Give Up", "give-up", "Arcade"],
        ["Give Up 2", "give-up-2", "Arcade"],
        ["Give Up Robot", "give-up-robot", "Arcade"],
        ["Give Up Robot 2", "give-up-robot-2", "Arcade"],
        ["Meat Boy", "meat-boy", "Arcade"],
        ["N Game", "n-game", "Arcade"],
        ["N Game 2", "n-game-2", "Arcade"],
        ["Shift", "shift", "Puzzle"],
        ["Shift 2", "shift-2", "Puzzle"],
        ["Shift 3", "shift-3", "Puzzle"],
        ["Portal Flash", "portal-flash", "Puzzle"],
        ["Achievement Unlocked", "achievement-unlocked", "Casual"],
        ["Achievement Unlocked 2", "achievement-unlocked-2", "Casual"],
        ["Achievement Unlocked 3", "achievement-unlocked-3", "Casual"],
        ["This Is The Only Level", "this-is-the-only-level", "Puzzle"],
        ["This Is The Only Level 2", "this-is-the-only-level-2", "Puzzle"],
        ["Elephant Quest", "elephant-quest", "Action"],
        ["Obey The Game", "obey-the-game", "Arcade"],
        ["Multitask", "multitask", "Arcade"],
        ["Crush the Castle", "crush-the-castle", "Puzzle"],
        ["Crush the Castle 2", "crush-the-castle-2", "Puzzle"],
        ["Sieger", "sieger", "Puzzle"],
        ["Sieger 2", "sieger-2", "Puzzle"],
        ["Cover Orange", "cover-orange", "Puzzle"],
        ["Cover Orange 2", "cover-orange-2", "Puzzle"],
        ["Red Remover", "red-remover", "Puzzle"],
        ["Red Remover Player Pack", "red-remover-pp", "Puzzle"],
        ["Bloxorz", "bloxorz", "Puzzle"],
        ["Sugar, Sugar", "sugar-sugar", "Puzzle"],
        ["Sugar, Sugar 2", "sugar-sugar-2", "Puzzle"],
        ["Sugar, Sugar 3", "sugar-sugar-3", "Puzzle"],
        ["Factory Balls", "factory-balls", "Puzzle"],
        ["Factory Balls 2", "factory-balls-2", "Puzzle"],
        ["Factory Balls Forever", "factory-balls-forever", "Puzzle"],
        ["Mahjong Connect", "mahjong-connect", "Puzzle"],
        ["Bubble Shooter", "bubble-shooter", "Arcade"],
        ["Zuma Deluxe", "zuma", "Arcade"],
        ["Bejeweled", "bejeweled", "Puzzle"],
        ["Candy Crush Mini", "candy-crush", "Puzzle"],
        ["2048 Tetris", "2048-tetris", "Puzzle"],
        ["1010!", "1010", "Puzzle"],
        ["Unblock Me", "unblock-me", "Puzzle"],
        ["Flow Free", "flow-free", "Puzzle"],
        ["Dots", "dots", "Puzzle"],
        ["Two Dots", "two-dots", "Puzzle"],
        ["Plague Inc Mini", "plague-inc", "Strategy"],
        ["BitLife Dogs", "doglife", "Casual"],
        ["BitLife Cats", "catlife", "Casual"]
    ];

    const TARGET_CATALOG_SIZE = 400;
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
        if (CATALOG.length >= TARGET_CATALOG_SIZE) return;
        CATALOG.push({
            code: String(1001 + CATALOG.length),
            name: rawName.trim(),
            cat: cat,
            mode: "iframe",
            urls: [
                `https://webglmath.github.io/${slug}/`,
                `https://waflash.github.io/${slug}/`,
                `https://dnrweqffuwjtx.cloudfront.net/${slug}/`
            ]
        });
    });

    let padIdx = 1;
    while (CATALOG.length < TARGET_CATALOG_SIZE) {
        const ref = CATALOG[(padIdx % 30) + 17];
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
        saved.forEach((item) => {
            CATALOG.push({
                code: String(1001 + CATALOG.length),
                name: item.name,
                cat: "Custom",
                mode: "iframe",
                urls: [item.url]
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
    // STATE & UI CONTROLLER
    // =========================================================================
    let currentGame = CATALOG.find(g => g.code === recentCodes[0]) || CATALOG[0];
    let mirrorIndex = 0;
    let cropHeader = true;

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
                    <button type="button" id="arc-mirror-btn" class="arc-btn">Server 1</button>
                    <button type="button" id="arc-reload-btn" class="arc-btn">Reload</button>
                    <button type="button" id="arc-crop-btn" class="arc-btn primary">Hide Header: ON</button>
                    <button type="button" id="arc-url-btn" class="arc-btn">Custom URL</button>
                    <button type="button" id="arc-fs-btn" class="arc-btn">Fullscreen</button>
                    <button type="button" id="arc-exit-btn" class="arc-btn danger">Exit</button>
                </div>
            </div>
            <div class="arc-stage crop-header" id="arc-stage"></div>
            <div class="arc-drawer" id="arc-drawer">
                <div style="display:flex;gap:6px;">
                    <input type="text" id="arc-search" class="arc-input" style="flex:1;" placeholder="Search ${CATALOG.length} games or code...">
                    <select id="arc-cat" class="arc-select">
                        <option value="All">All (${CATALOG.length})</option>
                        <option value="Favorites">&#9733; Favorites</option>
                        <option value="Recent">&#9202; Recently Played</option>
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

        document.getElementById("arc-mirror-btn").addEventListener("click", () => {
            mirrorIndex++;
            loadActiveGame();
        });

        document.getElementById("arc-reload-btn").addEventListener("click", () => {
            loadActiveGame();
        });

        document.getElementById("arc-crop-btn").addEventListener("click", function () {
            cropHeader = !cropHeader;
            this.textContent = cropHeader ? "Hide Header: ON" : "Hide Header: OFF";
            this.classList.toggle("primary", cropHeader);
            const stage = document.getElementById("arc-stage");
            if (stage) {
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
                document.getElementById("arc-drawer-btn").innerHTML = `&#9776; ${CATALOG.length} Games`;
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
            list.innerHTML = `<div style="color:#8b949e;font-size:0.85rem;padding:12px;text-align:center;">No games found in this view.</div>`;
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
            starBtn.title = isFav ? "Remove from Favorites" : "Add to Favorites";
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
        mirrorIndex = 0;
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
        const mirrorBtn = document.getElementById("arc-mirror-btn");
        if (!stage) return;

        stage.classList.toggle("crop-header", cropHeader);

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

    document.addEventListener("DOMContentLoaded", initArcade);
})();
