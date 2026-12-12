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


# --- DEDICATED FULL-SCREEN ARCADE PAGE ---
@app.route("/arcade")
def arcade():
    return render_template("arcade.html")


# --- MULTIPLAYER AMONG-US STYLE ROOM STORE ---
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
        "tasks_goal": 5,
        "chat": [{"sender": "SYSTEM", "text": f"{name} opened room {code}."}],
        "players": {
            pid: {
                "id": pid,
                "name": name,
                "color": CREW_COLORS[0],
                "x": 250,
                "y": 175,
                "role": "crew",
                "alive": True,
                "voted": None,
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
            "x": 230 + random.randint(-30, 30),
            "y": 175 + random.randint(-25, 25),
            "role": "crew",
            "alive": room["phase"] == "lobby",
            "voted": None,
            "last_seen": time.time(),
        }
        room["chat"].append({"sender": "SYSTEM", "text": f"{name} joined the ship."})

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

    if "x" in data and "y" in data and room["phase"] == "playing" and player["alive"]:
        player["x"] = max(20, min(480, float(data["x"])))
        player["y"] = max(20, min(330, float(data["y"])))

    action = data.get("action")

    if action == "start" and room["host"] == pid:
        pids = list(room["players"].keys())
        imp_id = random.choice(pids)
        for p_id, p_obj in room["players"].items():
            p_obj["role"] = "impostor" if p_id == imp_id else "crew"
            p_obj["alive"] = True
            p_obj["voted"] = None
            p_obj["x"] = 250 + random.randint(-35, 35)
            p_obj["y"] = 175 + random.randint(-25, 25)
        room["phase"] = "playing"
        room["winner"] = ""
        room["tasks_done"] = 0
        room["tasks_goal"] = max(4, len(pids) * 3)
        room["chat"].append({"sender": "SYSTEM", "text": "Mission started! Complete tasks or find the Impostor."})

    elif action == "task" and room["phase"] == "playing" and player["alive"] and player["role"] == "crew":
        room["tasks_done"] = min(room["tasks_goal"], room["tasks_done"] + 1)
        if room["tasks_done"] >= room["tasks_goal"]:
            room["phase"] = "gameover"
            room["winner"] = "Crewmates Win! All ship tasks completed."

    elif action == "kill" and room["phase"] == "playing" and player["alive"] and player["role"] == "impostor":
        target_id = data.get("target")
        target = room["players"].get(target_id)
        if target and target["alive"] and target["role"] != "impostor":
            target["alive"] = False
            room["chat"].append({"sender": "ALERT", "text": f"{target['name']} was eliminated!"})

    elif action == "meeting" and room["phase"] == "playing" and player["alive"]:
        room["phase"] = "meeting"
        for p_obj in room["players"].values():
            p_obj["voted"] = None
        room["chat"].append({"sender": "MEETING", "text": f"{player['name']} called an Emergency Meeting!"})

    elif action == "chat":
        msg = (data.get("text") or "").strip()[:140]
        if msg:
            tag = player["name"] if player["alive"] else f"{player['name']} (Ghost)"
            room["chat"].append({"sender": tag, "text": msg})
            room["chat"] = room["chat"][-30:]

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
            room["phase"] = "playing"

    if room["phase"] in ("playing", "meeting"):
        alive_imps = [p for p in room["players"].values() if p["alive"] and p["role"] == "impostor"]
        alive_crew = [p for p in room["players"].values() if p["alive"] and p["role"] == "crew"]
        if len(alive_imps) == 0:
            room["phase"] = "gameover"
            room["winner"] = "Crewmates Win! The Impostor was ejected."
        elif len(alive_imps) >= len(alive_crew) and len(room["players"]) > 1:
