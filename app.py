import json
import os
import uuid
from datetime import datetime
from flask import Flask, Response, jsonify, render_template, request, redirect, url_for

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "newspaper.json")

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)
app.secret_key = os.environ.get("SECRET_KEY", "newspaper-secret-key-change-me")

DEFAULT_ARTICLES = [
    {
        "id": "welcome-edition",
        "title": "The Daily Chronicle Launches Digital Edition",
        "subtitle": "Local news, campus updates, arts, and opinion delivered fresh every morning.",
        "category": "Local",
        "author": "Editorial Board",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": True,
        "body": (
            "Welcome to the new digital edition of The Daily Chronicle.\n\n"
            "Readers can browse stories by section, filter breaking headlines, and publish new articles "
            "directly from the newsroom desk at the top of the front page."
        ),
        "comments": [],
    },
    {
        "id": "science-fair-2026",
        "title": "Student Robotics Team Unveils Autonomous Rover Prototype",
        "subtitle": "Built from scratch over six months using custom sensors and Python navigation.",
        "category": "Science & Tech",
        "author": "Maya Lin",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": False,
        "body": (
            "After months of late-afternoon testing in the engineering lab, the robotics club demonstrated "
            "its latest autonomous rover prototype this week."
        ),
        "comments": [],
    },
]


def load_articles():
    if not os.path.isfile(DATA_FILE):
        save_articles(DEFAULT_ARTICLES)
        return list(DEFAULT_ARTICLES)
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else list(DEFAULT_ARTICLES)
    except Exception:
        return list(DEFAULT_ARTICLES)


def save_articles(articles):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(articles, f, indent=2, ensure_ascii=False)


# Single root route: URL stays strictly at "/"
@app.route("/")
def index():
    articles = load_articles()
    categories = ["All"] + sorted({a.get("category", "General") for a in articles})
    featured = next((a for a in articles if a.get("featured")), articles[0] if articles else None)
    rest = [a for a in articles if not featured or a["id"] != featured["id"]]

    return render_template(
        "index.html",
        featured=featured,
        articles=rest,
        all_articles=articles,
        categories=categories,
        active_category="All",
        search_query="",
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )


# Background API endpoints (called via JS fetch so the URL bar never changes)
@app.route("/api/articles", methods=["GET"])
def api_get_articles():
    return jsonify(load_articles())


@app.route("/api/publish", methods=["POST"])
def api_publish():
    data = request.get_json(silent=True) or request.form
    title = data.get("title", "").strip()
    subtitle = data.get("subtitle", "").strip()
    category = data.get("category", "Local").strip() or "Local"
    author = data.get("author", "Staff Writer").strip() or "Staff Writer"
    body = data.get("body", "").strip()
    featured = bool(data.get("featured") in (True, "on", "true"))

    if not title or not body:
        return jsonify({"error": "Title and body required"}), 400

    articles = load_articles()
    if featured:
        for a in articles:
            a["featured"] = False

    new_article = {
        "id": uuid.uuid4().hex[:10],
        "title": title,
        "subtitle": subtitle,
        "category": category,
        "author": author,
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": featured,
        "body": body,
        "comments": [],
    }
    articles.insert(0, new_article)
    save_articles(articles)
    return jsonify({"article": new_article, "articles": articles})


@app.route("/api/article/<article_id>/comment", methods=["POST"])
def api_add_comment(article_id):
    data = request.get_json(silent=True) or request.form
    author = data.get("author", "Reader").strip() or "Reader"
    text = data.get("text", "").strip()
    if not text:
        return jsonify({"error": "Comment text required"}), 400

    articles = load_articles()
    updated_article = None
    for a in articles:
        if a["id"] == article_id:
            a.setdefault("comments", []).append(
                {
                    "author": author,
                    "text": text,
                    "date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
                }
            )
            updated_article = a
            save_articles(articles)
            break

    return jsonify({"article": updated_article, "articles": articles})


@app.route("/api/article/<article_id>/delete", methods=["POST"])
def api_delete_article(article_id):
    articles = [a for a in load_articles() if a["id"] != article_id]
    save_articles(articles)
    return jsonify({"articles": articles})


@app.route("/api/hope-view", methods=["GET"])
def api_hope_fragment():
    # Serves the HTML of hope.html in the background without navigating to /hope
    return render_template("hope.html")


@app.route("/ads.txt")
def ads_txt():
    ads_path = os.path.join(BASE_DIR, "ads.txt")
    if os.path.isfile(ads_path):
        with open(ads_path, "r", encoding="utf-8") as f:
            content = f.read()
    else:
        content = "google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n"
    return Response(content, mimetype="text/plain")


# Catch-all so any manual sub-path automatically resets to "/"
@app.route("/<path:subpath>")
def catch_all(subpath):
    return redirect(url_for("index"))


if __name__ == "__main__":
    app.run(debug=True)
