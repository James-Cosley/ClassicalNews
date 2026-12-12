import json
import os
import uuid
from datetime import datetime
from flask import Flask, Response, redirect, render_template, request, url_for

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
        "subtitle": "Local news, campus updates, arts, and daily puzzles in one place.",
        "category": "Local",
        "author": "Editorial Board",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": True,
        "body": (
            "Welcome to the digital edition of The Daily Chronicle.\n\n"
            "Everything on this site—from breaking campus headlines to our daily brainteasers—runs "
            "right from the main front page without reloading or leaving the site."
        ),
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


@app.route("/")
def index():
    articles = load_articles()
    return render_template(
        "index.html",
        articles=articles,
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )


@app.route("/publish", methods=["POST"])
def publish():
    title = request.form.get("title", "").strip()
    subtitle = request.form.get("subtitle", "").strip()
    category = request.form.get("category", "Local").strip() or "Local"
    author = request.form.get("author", "Staff Writer").strip() or "Staff Writer"
    body = request.form.get("body", "").strip()

    if title and body:
        articles = load_articles()
        articles.insert(
            0,
            {
                "id": uuid.uuid4().hex[:10],
                "title": title,
                "subtitle": subtitle,
                "category": category,
                "author": author,
                "date": datetime.now().strftime("%B %d, %Y"),
                "featured": False,
                "body": body,
            },
        )
        save_articles(articles)

    return redirect(url_for("index"))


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
