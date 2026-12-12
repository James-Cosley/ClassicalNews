import json
import os
import uuid
from datetime import datetime
from flask import Flask, Response, abort, redirect, render_template, request, url_for

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "newspaper.json")

# 1. Create the Flask 'app' instance FIRST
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
            "directly from the newsroom desk at the top of the front page.\n\n"
            "Every story supports reader discussion below the fold so the community can share perspectives "
            "and follow developing coverage."
        ),
        "comments": [
            {
                "author": "Alex M.",
                "text": "Clean layout! Easy to read on both laptop and phone.",
                "date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
            }
        ],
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
            "its latest autonomous rover prototype this week.\n\n"
            "The vehicle maps obstacles in real time and adjusts its route without manual remote control. "
            "Team members plan to enter the regional showcase next month."
        ),
        "comments": [],
    },
    {
        "id": "autumn-arts-festival",
        "title": "Weekend Arts & Music Showcase Draws Record Crowds",
        "subtitle": "Student bands, photography exhibits, and mural painters filled the main courtyard.",
        "category": "Culture",
        "author": "Jordan Vance",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": False,
        "body": (
            "More than forty student artists and musicians took part in this weekend's Arts & Music Showcase.\n\n"
            "Highlights included live acoustic sets, a darkroom photography gallery, and a collaborative "
            "community mural painted over the course of Saturday afternoon."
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


# 2. Define all @app.route(...) handlers AFTER 'app' is created
@app.route("/")
def index():
    articles = load_articles()
    category = request.args.get("category", "All").strip()
    query = request.args.get("q", "").strip().lower()

    categories = ["All"] + sorted({a.get("category", "General") for a in articles})

    filtered = articles
    if category and category != "All":
        filtered = [a for a in filtered if a.get("category") == category]
    if query:
        filtered = [
            a
            for a in filtered
            if query in a.get("title", "").lower()
            or query in a.get("subtitle", "").lower()
            or query in a.get("body", "").lower()
            or query in a.get("author", "").lower()
        ]

    featured = next((a for a in filtered if a.get("featured")), filtered[0] if filtered else None)
    rest = [a for a in filtered if not featured or a["id"] != featured["id"]]

    return render_template(
        "index.html",
        featured=featured,
        articles=rest,
        categories=categories,
        active_category=category,
        search_query=request.args.get("q", ""),
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )


@app.route("/publish", methods=["POST"])
def publish():
    title = request.form.get("title", "").strip()
    subtitle = request.form.get("subtitle", "").strip()
    category = request.form.get("category", "Local").strip() or "Local"
    author = request.form.get("author", "Staff Writer").strip() or "Staff Writer"
    body = request.form.get("body", "").strip()
    featured = request.form.get("featured") == "on"

    if not title or not body:
        return redirect(url_for("index"))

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
    return redirect(url_for("article_detail", article_id=new_article["id"]))


@app.route("/article/<article_id>")
def article_detail(article_id):
    articles = load_articles()
    article = next((a for a in articles if a["id"] == article_id), None)
    if not article:
        abort(404)
    return render_template(
        "article.html",
        article=article,
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )


@app.route("/article/<article_id>/comment", methods=["POST"])
def add_comment(article_id):
    author = request.form.get("author", "Reader").strip() or "Reader"
    text = request.form.get("text", "").strip()
    if not text:
        return redirect(url_for("article_detail", article_id=article_id))

    articles = load_articles()
    for a in articles:
        if a["id"] == article_id:
            a.setdefault("comments", []).append(
                {
                    "author": author,
                    "text": text,
                    "date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
                }
            )
            save_articles(articles)
            break

    return redirect(url_for("article_detail", article_id=article_id))


@app.route("/article/<article_id>/delete", methods=["POST"])
def delete_article(article_id):
    articles = [a for a in load_articles() if a["id"] != article_id]
    save_articles(articles)
    return redirect(url_for("index"))


@app.route("/secret")
def secret_page():
    return render_template("secret.html")


@app.route("/ads.txt")
def ads_txt():
    ads_path = os.path.join(BASE_DIR, "ads.txt")
    if os.path.isfile(ads_path):
        with open(ads_path, "r", encoding="utf-8") as f:
            content = f.read()
    else:
        content = "google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n"
    return Response(content, mimetype="text/plain")


if __name__ == "__main__":
    app.run(debug=True)
