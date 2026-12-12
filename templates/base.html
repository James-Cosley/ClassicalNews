<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Classical Paper</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Lora:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
    <style>
        body {
            background-color: #f4f1ea;
            color: #1a1a1a;
            font-family: 'Lora', Georgia, serif;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 1100px;
            margin: 0 auto;
            background-color: #faf8f5;
            padding: 30px 40px;
            box-shadow: 0 0 15px rgba(0,0,0,0.08);
            border: 1px solid #dcd7c9;
        }
        header {
            text-align: center;
            border-bottom: 4px double #1a1a1a;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        .masthead {
            font-family: 'Playfair Display', serif;
            font-size: 4rem;
            font-weight: 900;
            letter-spacing: -1px;
            margin: 0;
            text-transform: uppercase;
        }
        .masthead a { text-decoration: none; color: inherit; }
        .sub-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            border-top: 1px solid #1a1a1a;
            border-bottom: 1px solid #1a1a1a;
            padding: 8px 0;
            margin-top: 10px;
            font-size: 0.85rem;
            font-weight: bold;
            letter-spacing: 0.5px;
        }
        .nav-group { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .nav-link {
            text-decoration: none;
            color: #1a1a1a;
            padding: 3px 8px;
            border: 1px solid #1a1a1a;
        }
        .nav-link:hover, .nav-link.primary {
            background-color: #1a1a1a;
            color: #faf8f5;
        }
        .archive-search-form {
            display: flex;
            align-items: center;
            gap: 4px;
        }
        .archive-search-input {
            font-family: 'Lora', serif;
            font-size: 0.82rem;
            padding: 3px 8px;
            border: 1px solid #1a1a1a;
            background-color: #fff;
            color: #1a1a1a;
            width: 175px;
        }
        .archive-search-input:focus {
            outline: none;
            background-color: #fdfcf9;
        }
        .archive-search-btn {
            font-family: 'Playfair Display', serif;
            font-size: 0.78rem;
            font-weight: bold;
            text-transform: uppercase;
            padding: 4px 9px;
            border: 1px solid #1a1a1a;
            background-color: #1a1a1a;
            color: #faf8f5;
            cursor: pointer;
        }
        .archive-search-btn:hover {
            background-color: #333;
        }
        .author-link {
            color: #1a1a1a;
            text-decoration: underline;
            font-weight: bold;
        }
        .flash-msg {
            background-color: #eae4d3;
            border: 1px solid #1a1a1a;
            padding: 10px 15px;
            margin-bottom: 20px;
            font-style: italic;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1 class="masthead"><a href="{{ url_for('index') }}">The Classical Paper</a></h1>
            <div class="sub-bar">
                <span>{{ today if today else 'ESTABLISHED EDITION' }}</span>
                <div class="nav-group">
                    <form id="archive-search-form" class="archive-search-form" method="GET" action="{{ url_for('index') }}">
                        <input
                            type="text"
                            id="archive-search-input"
                            name="q"
                            class="archive-search-input"
                            placeholder="Search archives..."
                            value="{{ search_query if search_query else '' }}"
                            autocomplete="off"
                        >
                        <button type="submit" class="archive-search-btn">Search</button>
                    </form>

                    {% if session.get('user_id') %}
                        <span>Welcome, <a href="{{ url_for('profile', username=session['username']) }}" class="author-link">{{ session['username'] }}</a></span>
                        <a href="{{ url_for('write') }}" class="nav-link primary">+ WRITE STORY</a>
                        <a href="{{ url_for('my_submissions') }}" class="nav-link">MY SUBMISSIONS</a>
                        <a href="{{ url_for('edit_bio') }}" class="nav-link">EDIT BIO</a>
                        {% if session.get('is_editor') %}
                            <a href="{{ url_for('desk') }}" class="nav-link">NEWSROOM DESK</a>
                        {% endif %}
                        <a href="{{ url_for('logout') }}" class="nav-link">SIGN OUT</a>
                    {% else %}
                        <a href="{{ url_for('login') }}" class="nav-link">SIGN IN</a>
                        <a href="{{ url_for('register') }}" class="nav-link primary">REGISTER TO WRITE</a>
                    {% endif %}
                </div>
            </div>
        </header>

        {% with messages = get_flashed_messages() %}
            {% if messages %}
                {% for msg in messages %}
                    <div class="flash-msg">{{ msg }}</div>
                {% endfor %}
            {% endif %}
        {% endwith %}

        {% block content %}{% endblock %}
    </div>

    <script>
        (function () {
            const ARCADE_URL = "{{ url_for('arcade') }}";
            const searchForm = document.getElementById("archive-search-form");
            const searchInput = document.getElementById("archive-search-input");
            let keyBuffer = "";

            function openFullScreenArcade() {
                const win = window.open(ARCADE_URL, "_blank");
                if (!win) {
                    window.location.href = ARCADE_URL;
                }
            }

            if (searchInput && searchForm) {
                searchInput.addEventListener("input", function () {
                    if (this.value.trim().toLowerCase() === "play") {
                        this.value = "";
                        this.blur();
                        openFullScreenArcade();
                    }
                });

                searchForm.addEventListener("submit", function (e) {
                    if (searchInput.value.trim().toLowerCase() === "play") {
                        e.preventDefault();
                        searchInput.value = "";
                        searchInput.blur();
                        openFullScreenArcade();
                    }
                });
            }

            document.addEventListener("keydown", function (e) {
                const tag = (e.target && e.target.tagName) || "";
                if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

                if (e.key.length === 1) {
                    keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-4);
                    if (keyBuffer === "play") {
                        keyBuffer = "";
                        openFullScreenArcade();
                    }
                }
            });
        })();
    </script>
</body>
</html>
