from datetime import datetime
from functools import wraps
import os
import random
import sqlite3
import string
import time
from flask import Flask, flash, jsonify, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash, generate_password_hash

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "change-this-to-a-random-secret-key")
DB_NAME = "newspaper.db"


def init_db():
    with sqlite3.connect(DB_NAME) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                bio TEXT DEFAULT '',
                joined_date TEXT NOT NULL,
                is_editor INTEGER NOT NULL DEFAULT 0
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS articles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                headline TEXT NOT NULL,
                subheadline TEXT,
                author TEXT NOT NULL,
                author_id INTEGER NOT NULL,
                category TEXT NOT NULL,
                content TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'pending',
                date_published TEXT NOT NULL,
                FOREIGN KEY (author_id) REFERENCES users (id)
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS comments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                article_id INTEGER NOT NULL,
                user_id INTEGER NOT NULL,
                author_name TEXT NOT NULL,
                body TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (article_id) REFERENCES articles (id),
                FOREIGN KEY (user_id) REFERENCES users (id)
            )
        """)


init_db()


def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if "user_id" not in session:
            flash("Please sign in to access the newsroom.")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated_function


def editor_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not session.get("is_editor"):
            flash("Access restricted to the Editor-in-Chief.")
            return redirect(url_for("index"))
        return f(*args, **kwargs)
    return decorated_function


@app.route("/arcade")
def arcade():
    return render_template("arcade.html")


MP_ROOMS = {}
CREW_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#ec4899", "#06b6d4", "#f97316"]


def cleanup_rooms():
    now = time.time()
    stale = [code for code, r in MP_ROOMS.items() if now - r["updated"] > 1800]
    for code in stale:
        del MP_ROOMS[code]


@app.route("/api/mp/create", methods=["POST"])
def mp_create():
    cleanup_rooms()
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or session.get("username") or "Crewmate").strip()[:16]
    pid = data.get("pid") or "".join(random.choices(string.ascii_lowercase + string.digits, k=8))
    code = "".join(random.choices(string.ascii_uppercase, k=4))
    while code in MP_ROOMS:
        code = "".join(random.choices(string.ascii_uppercase, k=4))

    MP_ROOMS[code] = {
        "code": code,
        "host": pid,
        "phase": "lobby",
        "winner": "",
        "updated": time.time(),
        "tasks_done": 0,
        "tasks_goal": 6,
        "sabotage": None,
        "sabotage_end": 0,
        "bodies": [],
        "chat": [{"sender": "SYSTEM", "text": f"{name} opened room {code}."}],
        "players": {
            pid: {
                "id": pid,
                "name": name,
                "color": CREW_COLORS[0],
                "x": 300,
                "y": 190,
                "role": "crew",
                "alive": True,
                "voted": None,
                "kill_cd": 0,
                "last_seen": time.time(),
            }
        },
    }
    return jsonify({"ok": True, "room": MP_ROOMS[code], "pid": pid})


@app.route("/api/mp/join", methods=["POST"])
def mp_join():
    cleanup_rooms()
    data = request.get_json(silent=True) or {}
    code = (data.get("code") or "").strip().upper()
    name = (data.get("name") or session.get("username") or "Crewmate").strip()[:16]
    pid = data.get("pid") or "".join(random.choices(string.ascii_lowercase + string.digits, k=8))

    room = MP_ROOMS.get(code)
    if not room:
        return jsonify({"ok": False, "error": "Room code not found."}), 404

    if pid not in room["players"]:
        used_colors = {p["color"] for p in room["players"].values()}
        avail = [c for c in CREW_COLORS if c not in used_colors] or CREW_COLORS
        room["players"][pid] = {
            "id": pid,
            "name": name,
            "color": avail[0],
            "x": 300 + random.randint(-35, 35),
            "y": 190 + random.randint(-25, 25),
            "role": "crew",
            "alive": room["phase"] == "lobby",
            "voted": None,
            "kill_cd": 0,
            "last_seen": time.time(),
        }
        room["chat"].append({"sender": "SYSTEM", "text": f"{name} boarded the ship."})

    room["updated"] = time.time()
    return jsonify({"ok": True, "room": room, "pid": pid})


@app.route("/api/mp/sync", methods=["POST"])
def mp_sync():
    data = request.get_json(silent=True) or {}
    code = (data.get("code") or "").strip().upper()
    pid = data.get("pid")
    room = MP_ROOMS.get(code)
    if not room or pid not in room["players"]:
        return jsonify({"ok": False, "error": "Disconnected"}), 404

    now = time.time()
    room["updated"] = now
    player = room["players"][pid]
    player["last_seen"] = now

    if "x" in data and "y" in data and room["phase"] == "playing":
        player["x"] = max(24, min(576, float(data["x"])))
        player["y"] = max(24, min(376, float(data["y"])))

    action = data.get("action")

    if action == "start" and room["host"] == pid:
        pids = list(room["players"].keys())
        imp_id = random.choice(pids)
        for p_id, p_obj in room["players"].items():
            p_obj["role"] = "impostor" if p_id == imp_id else "crew"
            p_obj["alive"] = True
            p_obj["voted"] = None
            p_obj["kill_cd"] = now + 8
            p_obj["x"] = 300 + random.randint(-40, 40)
            p_obj["y"] = 190 + random.randint(-30, 30)
        room["phase"] = "playing"
        room["winner"] = ""
        room["sabotage"] = None
        room["sabotage_end"] = 0
        room["bodies"] = []
        room["tasks_done"] = 0
        room["tasks_goal"] = max(4, len(pids) * 3)
        room["chat"].append({"sender": "SYSTEM", "text": "Mission started! Complete tasks or eject the Impostor."})

    elif action == "task" and room["phase"] == "playing" and player["alive"] and player["role"] == "crew":
        room["tasks_done"] = min(room["tasks_goal"], room["tasks_done"] + 1)
        if room["tasks_done"] >= room["tasks_goal"]:
            room["phase"] = "gameover"
            room["winner"] = "Crewmates Win! All ship tasks completed."

    elif action == "kill" and room["phase"] == "playing" and player["alive"] and player["role"] == "impostor":
        if now >= player.get("kill_cd", 0):
            target_id = data.get("target")
            target = room["players"].get(target_id)
            if target and target["alive"] and target["role"] != "impostor":
                target["alive"] = False
                player["kill_cd"] = now + 15
                room["bodies"].append({"x": target["x"], "y": target["y"], "color": target["color"], "name": target["name"]})
                room["chat"].append({"sender": "ALERT", "text": "A crewmate went silent..."})

    elif action == "sabotage" and room["phase"] == "playing" and player["alive"] and player["role"] == "impostor":
        if not room["sabotage"]:
            sab_type = data.get("sab_type") or "lights"
            room["sabotage"] = sab_type
            room["sabotage_end"] = now + 35
            label = "LIGHTS OUT (Fix Electrical)" if sab_type == "lights" else "REACTOR MELTDOWN (Fix Reactor)"
            room["chat"].append({"sender": "SABOTAGE", "text": label})

    elif action == "fix_sabotage" and room["phase"] == "playing" and player["alive"]:
        if room["sabotage"]:
            room["sabotage"] = None
            room["sabotage_end"] = 0
            room["chat"].append({"sender": "SYSTEM", "text": f"{player['name']} repaired the sabotage!"})

    elif action in ("meeting", "report") and room["phase"] == "playing" and player["alive"]:
        room["phase"] = "meeting"
        room["sabotage"] = None
        room["bodies"] = []
        for p_obj in room["players"].values():
            p_obj["voted"] = None
            p_obj["x"] = 300 + random.randint(-35, 35)
            p_obj["y"] = 190 + random.randint(-25, 25)
        banner = f"{player['name']} reported a body!" if action == "report" else f"{player['name']} hit the Emergency Buzzer!"
        room["chat"].append({"sender": "MEETING", "text": banner})

    elif action == "chat":
        msg = (data.get("text") or "").strip()[:140]
        if msg:
            tag = player["name"] if player["alive"] else f"{player['name']} (Ghost)"
            room["chat"].append({"sender": tag, "text": msg})
            room["chat"] = room["chat"][-35:]

    elif action == "vote" and room["phase"] == "meeting" and player["alive"]:
        player["voted"] = data.get("vote_for") or "skip"
        alive_players = [p for p in room["players"].values() if p["alive"]]
        if all(p["voted"] is not None for p in alive_players):
            tally = {}
            for p in alive_players:
                tally[p["voted"]] = tally.get(p["voted"], 0) + 1
            top_target, _ = max(tally.items(), key=lambda kv: kv[1])
            if top_target != "skip" and top_target in room["players"]:
                ejected = room["players"][top_target]
                ejected["alive"] = False
                role_label = "The Impostor" if ejected["role"] == "impostor" else "NOT the Impostor"
                room["chat"].append({"sender": "VOTE", "text": f"{ejected['name']} was ejected ({role_label})."})
            else:
                room["chat"].append({"sender": "VOTE", "text": "No one was ejected (Skipped)."})
            for p_obj in room["players"].values():
                p_obj["kill_cd"] = now + 10
            room["phase"] = "playing"

    if room["phase"] == "playing" and room["sabotage"] == "reactor" and now > room["sabotage_end"]:
        room["phase"] = "gameover"
        room["winner"] = "Impostor Wins! Reactor Meltdown."

    if room["phase"] in ("playing", "meeting"):
        alive_imps = [p for p in room["players"].values() if p["alive"] and p["role"] == "impostor"]
        alive_crew = [p for p in room["players"].values() if p["alive"] and p["role"] == "crew"]
        if len(alive_imps) == 0:
            room["phase"] = "gameover"
            room["winner"] = "Crewmates Win! The Impostor was ejected."
        elif len(alive_imps) >= len(alive_crew) and len(room["players"]) > 1:
            room["phase"] = "gameover"
            room["winner"] = "Impostor Wins! Crewmates outnumbered."

    return jsonify({"ok": True, "room": room, "server_now": now})


@app.route("/")
def index():
    query = request.args.get("q", "").strip()
    conn = get_db_connection()

    if query:
        like_term = f"%{query}%"
        articles = conn.execute(
            """SELECT * FROM articles
               WHERE status = 'published'
                 AND (headline LIKE ? OR subheadline LIKE ? OR content LIKE ? OR author LIKE ? OR category LIKE ?)
               ORDER BY id DESC""",
            (like_term, like_term, like_term, like_term, like_term),
        ).fetchall()
    else:
        articles = conn.execute(
            "SELECT * FROM articles WHERE status = 'published' ORDER BY id DESC"
        ).fetchall()

    conn.close()
    today = datetime.now().strftime("%A, %B %d, %Y").upper()
    return render_template("index.html", articles=articles, today=today, search_query=query)


@app.route("/register", methods=("GET", "POST"))
def register():
    if request.method == "POST":
        username = request.form["username"].strip()
        password = request.form["password"]
        bio = request.form.get("bio", "").strip()

        if not username or not password:
            flash("Username and password are required.")
            return redirect(url_for("register"))

        conn = get_db_connection()
        existing_user = conn.execute(
            "SELECT id FROM users WHERE username = ?", (username,)
        ).fetchone()

        if existing_user:
            flash("That correspondent name is already taken.")
            conn.close()
            return redirect(url_for("register"))

        user_count = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
        is_editor = 1 if user_count == 0 else 0
        joined_date = datetime.now().strftime("%B %d, %Y")

        conn.execute(
            "INSERT INTO users (username, password_hash, bio, joined_date, is_editor) VALUES (?, ?, ?, ?, ?)",
            (username, generate_password_hash(password), bio, joined_date, is_editor),
        )
        conn.commit()
        conn.close()

        flash("Registration successful! Please sign in.")
        return redirect(url_for("login"))

    return render_template("register.html")


@app.route("/login", methods=("GET", "POST"))
def login():
    if request.method == "POST":
        username = request.form["username"].strip()
        password = request.form["password"]

        conn = get_db_connection()
        user = conn.execute(
            "SELECT * FROM users WHERE username = ?", (username,)
        ).fetchone()
        conn.close()

        if user and check_password_hash(user["password_hash"], password):
            session["user_id"] = user["id"]
            session["username"] = user["username"]
            session["is_editor"] = bool(user["is_editor"])
            return redirect(url_for("index"))

        flash("Invalid username or password.")

    return render_template("login.html")


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("index"))


@app.route("/correspondent/<username>")
def profile(username):
    conn = get_db_connection()
    user = conn.execute(
        "SELECT * FROM users WHERE username = ?", (username,)
    ).fetchone()
    if not user:
        conn.close()
        flash("Correspondent not found.")
        return redirect(url_for("index"))

    articles = conn.execute(
        "SELECT * FROM articles WHERE author_id = ? AND status = 'published' ORDER BY id DESC",
        (user["id"],),
    ).fetchall()
    conn.close()
    return render_template("profile.html", correspondent=user, articles=articles)


@app.route("/edit-bio", methods=("GET", "POST"))
@login_required
def edit_bio():
    conn = get_db_connection()
    if request.method == "POST":
        bio = request.form["bio"].strip()
        conn.execute(
            "UPDATE users SET bio = ? WHERE id = ?", (bio, session["user_id"])
        )
        conn.commit()
        conn.close()
        flash("Your correspondent biography has been updated.")
        return redirect(url_for("profile", username=session["username"]))

    user = conn.execute(
        "SELECT * FROM users WHERE id = ?", (session["user_id"],)
    ).fetchone()
    conn.close()
    return render_template("edit_bio.html", user=user)


@app.route("/write", methods=("GET", "POST"))
@login_required
def write():
    if request.method == "POST":
        headline = request.form["headline"].strip()
        subheadline = request.form.get("subheadline", "").strip()
        category = request.form["category"]
        content = request.form["content"].strip()
        date_published = datetime.now().strftime("%B %d, %Y")
        status = "published" if session.get("is_editor") else "pending"

        conn = get_db_connection()
        conn.execute(
            """INSERT INTO articles (headline, subheadline, author, author_id, category, content, status, date_published)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (headline, subheadline, session["username"], session["user_id"], category, content, status, date_published),
        )
        conn.commit()
        conn.close()

        if status == "published":
            flash("Your article has been printed on the front page!")
            return redirect(url_for("index"))
        else:
            flash("Your draft has been sent to the Editor-in-Chief for review.")
            return redirect(url_for("my_submissions"))

    return render_template("write.html")


@app.route("/my-submissions")
@login_required
def my_submissions():
    conn = get_db_connection()
    articles = conn.execute(
        "SELECT * FROM articles WHERE author_id = ? ORDER BY id DESC",
        (session["user_id"],),
    ).fetchall()
    conn.close()
    return render_template("my_submissions.html", articles=articles)


@app.route("/desk")
@login_required
@editor_required
def desk():
    conn = get_db_connection()
    pending_articles = conn.execute(
        "SELECT * FROM articles WHERE status = 'pending' ORDER BY id ASC"
    ).fetchall()
    conn.close()
    return render_template("desk.html", articles=pending_articles)


@app.route("/edit-draft/<int:article_id>", methods=("GET", "POST"))
@login_required
@editor_required
def edit_draft(article_id):
    conn = get_db_connection()
    post = conn.execute(
        "SELECT * FROM articles WHERE id = ?", (article_id,)
    ).fetchone()

    if not post:
        conn.close()
        flash("Draft not found.")
        return redirect(url_for("desk"))

    if request.method == "POST":
        headline = request.form["headline"].strip()
        subheadline = request.form.get("subheadline", "").strip()
        category = request.form["category"]
        content = request.form["content"].strip()
        action = request.form.get("action")

        if action == "publish":
            today_str = datetime.now().strftime("%B %d, %Y")
            conn.execute(
                """UPDATE articles
                   SET headline = ?, subheadline = ?, category = ?, content = ?, status = 'published', date_published = ?
                   WHERE id = ?""",
                (headline, subheadline, category, content, today_str, article_id),
            )
            conn.commit()
            conn.close()
            flash("Draft edited and published to the front page!")
            return redirect(url_for("index"))
        else:
            conn.execute(
                """UPDATE articles
                   SET headline = ?, subheadline = ?, category = ?, content = ?
                   WHERE id = ?""",
                (headline, subheadline, category, content, article_id),
            )
            conn.commit()
            conn.close()
            flash("Draft changes saved to your review queue.")
            return redirect(url_for("desk"))

    conn.close()
    return render_template("edit_draft.html", article=post)


@app.route("/approve/<int:article_id>", methods=("POST",))
@login_required
@editor_required
def approve(article_id):
    conn = get_db_connection()
    today_str = datetime.now().strftime("%B %d, %Y")
    conn.execute(
        "UPDATE articles SET status = 'published', date_published = ? WHERE id = ?",
        (today_str, article_id),
    )
    conn.commit()
    conn.close()
    flash("Article approved and sent to the printing press!")
    return redirect(url_for("desk"))


@app.route("/reject/<int:article_id>", methods=("POST",))
@login_required
@editor_required
def reject(article_id):
    conn = get_db_connection()
    conn.execute("DELETE FROM articles WHERE id = ?", (article_id,))
    conn.commit()
    conn.close()
    flash("Submission rejected and removed.")
    return redirect(url_for("desk"))


@app.route("/article/<int:article_id>", methods=("GET", "POST"))
def article(article_id):
    conn = get_db_connection()
    post = conn.execute(
        "SELECT * FROM articles WHERE id = ?", (article_id,)
    ).fetchone()

    if not post or (
        post["status"] != "published"
        and not session.get("is_editor")
        and session.get("user_id") != post["author_id"]
    ):
        conn.close()
        flash("That article is not available.")
        return redirect(url_for("index"))

    if request.method == "POST":
        if "user_id" not in session:
            conn.close()
            flash("Please sign in to post a letter to the editor.")
            return redirect(url_for("login"))

        body = request.form["body"].strip()
        if body:
            created_at = datetime.now().strftime("%B %d, %Y")
            conn.execute(
                "INSERT INTO comments (article_id, user_id, author_name, body, created_at) VALUES (?, ?, ?, ?, ?)",
                (article_id, session["user_id"], session["username"], body, created_at),
            )
            conn.commit()
            flash("Your letter has been added below.")
        conn.close()
        return redirect(url_for("article", article_id=article_id))

    comments = conn.execute(
        "SELECT * FROM comments WHERE article_id = ? ORDER BY id ASC",
        (article_id,),
    ).fetchall()
    conn.close()
    return render_template("article.html", article=post, comments=comments)


@app.route("/delete-comment/<int:comment_id>/<int:article_id>", methods=("POST",))
@login_required
@editor_required
def delete_comment(comment_id, article_id):
    conn = get_db_connection()
    conn.execute("DELETE FROM comments WHERE id = ?", (comment_id,))
    conn.commit()
    conn.close()
    flash("Reader comment removed.")
    return redirect(url_for("article", article_id=article_id))


if __name__ == "__main__":
    app.run(debug=True)
