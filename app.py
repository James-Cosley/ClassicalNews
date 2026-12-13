import json
import os
import urllib.request
import uuid
from datetime import datetime
from flask import Flask, Response, jsonify, render_template, request, redirect, url_for

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "newspaper.json")
GAMES_FILE = os.path.join(BASE_DIR, "games.json")
POLL_FILE = os.path.join(BASE_DIR, "poll.json")

ADMIN_PIN = os.environ.get("ADMIN_PIN", "1234")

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
        "reactions": {"likes": 14, "fire": 6},
        "body": (
            "Welcome to the new digital edition of The Daily Chronicle.\n\n"
            "Readers can browse stories by section, filter breaking headlines, react to stories, and publish "
            "new articles directly from the newsroom desk at the top of the front page.\n\n"
            "Our editorial team is committed to delivering accurate reporting on community events, technology, "
            "and student achievements throughout the week."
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
        "reactions": {"likes": 9, "fire": 4},
        "body": (
            "After months of late-afternoon testing in the engineering lab, the robotics club demonstrated "
            "its latest autonomous rover prototype this week.\n\n"
            "Using ultrasonic distance sensors and a Python pathfinding script, the rover successfully navigated "
            "an outdoor obstacle course without manual remote input."
        ),
        "comments": [],
    },
]

DEFAULT_POLL = {
    "question": "What should our next weekend special section cover?",
    "options": [
        {"id": "opt1", "label": "Local Dining & Coffee Guide", "votes": 18},
        {"id": "opt2", "label": "High School Sports Preview", "votes": 24},
        {"id": "opt3", "label": "Tech & Coding Tutorials", "votes": 15},
    ],
}

BASE_EMBEDS = [
    {"name": "Imposter Online", "url": "https://imposter.app/online/", "thumb": "https://imposter.app/favicon.ico"},
    {"name": "Basket Random", "url": "https://www.twoplayergames.org/embed/basket-random", "thumb": "https://images.twoplayergames.org/files/games/other/Basket_Random/Basket_Random.jpg"},
    {"name": "Soccer Random", "url": "https://www.twoplayergames.org/embed/soccer-random", "thumb": "https://images.twoplayergames.org/files/games/other/Soccer_Random/Soccer_Random.jpg"},
    {"name": "Volley Random", "url": "https://www.twoplayergames.org/embed/volley-random", "thumb": "https://images.twoplayergames.org/files/games/other/Volley_Random/Volley_Random.jpg"},
    {"name": "Boxing Random", "url": "https://www.twoplayergames.org/embed/boxing-random", "thumb": "https://images.twoplayergames.org/files/games/other/Boxing_Random/Boxing_Random.jpg"},
    {"name": "Space Waves", "url": "https://www.crazygames.com/embed/space-waves", "thumb": "https://images.crazygames.com/space-waves/20240417033633/space-waves-cover"},
    {"name": "Papa's Pizzeria", "url": "https://www.crazygames.com/embed/papas-pizzeria", "thumb": "https://images.crazygames.com/papas-pizzeria/20210212101014/papas-pizzeria-cover"},
    {"name": "Papa's Burgeria", "url": "https://www.crazygames.com/embed/papas-burgeria", "thumb": "https://images.crazygames.com/papas-burgeria/20210212100643/papas-burgeria-cover"},
    {"name": "Papa's Taco Mia", "url": "https://www.crazygames.com/embed/papas-taco-mia", "thumb": "https://images.crazygames.com/papas-taco-mia/20210212101222/papas-taco-mia-cover"},
    {"name": "Papa's Freezeria", "url": "https://www.crazygames.com/embed/papas-freezeria", "thumb": "https://images.crazygames.com/papas-freezeria/20210212100856/papas-freezeria-cover"},
    {"name": "Papa's Pancakeria", "url": "https://www.crazygames.com/embed/papas-pancakeria", "thumb": "https://images.crazygames.com/papas-pancakeria/20210212101001/papas-pancakeria-cover"},
    {"name": "Papa's Wingeria", "url": "https://www.crazygames.com/embed/papas-wingeria", "thumb": "https://images.crazygames.com/papas-wingeria/20210212101256/papas-wingeria-cover"},
    {"name": "Papa's Hot Doggeria", "url": "https://www.crazygames.com/embed/papas-hot-doggeria", "thumb": "https://images.crazygames.com/papas-hot-doggeria/20210212100926/papas-hot-doggeria-cover"},
    {"name": "Papa's Cupcakeria", "url": "https://www.crazygames.com/embed/papas-cupcakeria", "thumb": "https://images.crazygames.com/papas-cupcakeria/20210212100733/papas-cupcakeria-cover"},
    {"name": "Papa's Pastaria", "url": "https://www.crazygames.com/embed/papas-pastaria", "thumb": "https://images.crazygames.com/papas-pastaria/20210212101008/papas-pastaria-cover"},
    {"name": "Papa's Donuteria", "url": "https://www.crazygames.com/embed/papas-donuteria", "thumb": "https://images.crazygames.com/papas-donuteria/20210212100822/papas-donuteria-cover"},
    {"name": "Papa's Cheeseria", "url": "https://www.crazygames.com/embed/papas-cheeseria", "thumb": "https://images.crazygames.com/papas-cheeseria/20210212100704/papas-cheeseria-cover"},
    {"name": "Papa's Bakeria", "url": "https://www.crazygames.com/embed/papas-bakeria", "thumb": "https://images.crazygames.com/papas-bakeria/20210212100612/papas-bakeria-cover"},
    {"name": "Papa's Sushiria", "url": "https://www.crazygames.com/embed/papas-sushiria", "thumb": "https://images.crazygames.com/papas-sushiria/20210212101211/papas-sushiria-cover"},
    {"name": "Papa's Scooperia", "url": "https://www.crazygames.com/embed/papas-scooperia", "thumb": "https://images.crazygames.com/papas-scooperia/20210212101140/papas-scooperia-cover"},
    {"name": "Papa Louie When Pizzas Attack", "url": "https://www.crazygames.com/embed/papa-louie-when-pizzas-attack", "thumb": "https://images.crazygames.com/papa-louie-when-pizzas-attack/20210212100531/papa-louie-when-pizzas-attack-cover"},
    {"name": "Papa Louie 2 When Burgers Attack", "url": "https://www.crazygames.com/embed/papa-louie-2-when-burgers-attack", "thumb": "https://images.crazygames.com/papa-louie-2-when-burgers-attack/20210212100512/papa-louie-2-when-burgers-attack-cover"},
    {"name": "Papa Louie 3 When Sundaes Attack", "url": "https://www.crazygames.com/embed/papa-louie-3-when-sundaes-attack", "thumb": "https://images.crazygames.com/papa-louie-3-when-sundaes-attack/20210212100521/papa-louie-3-when-sundaes-attack-cover"},
    {"name": "GameMonetize Featured", "url": "https://html5.gamemonetize.co/uw4s71zy0s3jxo6hckel04mw9rbopba8/", "thumb": "https://img.gamemonetize.com/uw4s71zy0s3jxo6hckel04mw9rbopba8/512x384.jpg"},
]


def fetch_ad_eligible_games(limit=500):
    feed_url = f"https://gamemonetize.com/feed.php?format=0&num={limit}&type=html5"
    req = urllib.request.Request(feed_url, headers={"User-Agent": "Mozilla/5.0"})
    results = []
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
            if isinstance(raw, list):
                for item in raw:
                    title = str(item.get("title", "")).strip()
                    embed_url = str(item.get("url", "")).strip()
                    thumb_url = str(item.get("thumb", "")).strip()
                    if title and embed_url.startswith("http"):
                        results.append({"name": title, "url": embed_url, "thumb": thumb_url})
    except Exception:
        pass
    return results[:limit]


def build_initial_embeds():
    embeds = list(BASE_EMBEDS)
    seen_urls = {e["url"] for e in embeds}
    for game in fetch_ad_eligible_games(500):
        if game["url"] not in seen_urls:
            embeds.append(game)
            seen_urls.add(game["url"])
    return embeds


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


def load_poll():
    if not os.path.isfile(POLL_FILE):
        save_poll(DEFAULT_POLL)
        return dict(DEFAULT_POLL)
    try:
        with open(POLL_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return dict(DEFAULT_POLL)


def save_poll(poll):
    with open(POLL_FILE, "w", encoding="utf-8") as f:
        json.dump(poll, f, indent=2, ensure_ascii=False)


def load_embeds():
    if not os.path.isfile(GAMES_FILE):
        initial = build_initial_embeds()
        save_embeds(initial)
        return initial
    try:
        with open(GAMES_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else build_initial_embeds()
    except Exception:
        return build_initial_embeds()


def save_embeds(embeds):
    with open(GAMES_FILE, "w", encoding="utf-8") as f:
        json.dump(embeds, f, indent=2, ensure_ascii=False)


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
        all_embeds=load_embeds(),
        poll_data=load_poll(),
        categories=categories,
        active_category="All",
        search_query="",
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )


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
        "reactions": {"likes": 1, "fire": 0},
        "body": body,
        "comments": [],
    }
    articles.insert(0, new_article)
    save_articles(articles)
    return jsonify({"article": new_article, "articles": articles})


@app.route("/api/article/<article_id>/react", methods=["POST"])
def api_react_article(article_id):
    data = request.get_json(silent=True) or {}
    kind = data.get("kind", "likes")
    articles = load_articles()
    for a in articles:
        if a["id"] == article_id:
            a.setdefault("reactions", {"likes": 0, "fire": 0})
            if kind in a["reactions"]:
                a["reactions"][kind] += 1
            save_articles(articles)
            break
    return jsonify({"articles": articles})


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
    data = request.get_json(silent=True) or {}
    pin = str(data.get("pin", "")).strip()
    if pin != ADMIN_PIN:
        return jsonify({"error": "Invalid Admin PIN"}), 403

    articles = [a for a in load_articles() if a["id"] != article_id]
    save_articles(articles)
    return jsonify({"articles": articles})


@app.route("/api/poll/vote", methods=["POST"])
def api_vote_poll():
    data = request.get_json(silent=True) or {}
    option_id = data.get("option_id")
    poll = load_poll()
    for opt in poll.get("options", []):
        if opt["id"] == option_id:
            opt["votes"] = int(opt.get("votes", 0)) + 1
            save_poll(poll)
            break
    return jsonify(poll)


@app.route("/api/embeds", methods=["GET"])
def api_get_embeds():
    return jsonify(load_embeds())


@app.route("/api/embeds", methods=["POST"])
def api_add_embed():
    data = request.get_json(silent=True) or {}
    name = data.get("name", "").strip()
    url = data.get("url", "").strip()
    thumb = data.get("thumb", "").strip()
    if not name or not url.startswith("http"):
        return jsonify({"error": "Valid name and URL required"}), 400

    embeds = load_embeds()
    if not any(e["url"] == url for e in embeds):
        embeds.append({"name": name, "url": url, "thumb": thumb})
        save_embeds(embeds)

    return jsonify(embeds)


@app.route("/googleca3cd7bccb481806.html")
def google_site_verification():
    return Response(
        "google-site-verification: googleca3cd7bccb481806.html",
        mimetype="text/html",
    )


@app.route("/ads.txt")
def ads_txt():
    ads_path = os.path.join(BASE_DIR, "ads.txt")
    if os.path.isfile(ads_path):
        with open(ads_path, "r", encoding="utf-8") as f:
            content = f.read()
    else:
        content = "google.com, pub-8959255234600715, DIRECT, f08c47fec0942fa0\n"
    return Response(content, mimetype="text/plain")


@app.route("/<path:subpath>")
def catch_all(subpath):
    return redirect(url_for("index"))


if __name__ == "__main__":
    app.run(debug=True)
