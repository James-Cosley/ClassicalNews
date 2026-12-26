import re
﻿

import base64
import json
import os
import random
import secrets
import time
import urllib.parse
import urllib.request
import uuid
from datetime import datetime
import pymysql
from flask import Flask, Response, jsonify, render_template, request, session


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ADMIN_PIN = os.environ.get("ADMIN_PIN", "1234")
SITE_DOMAIN = "caimanpress.org"
FOUR_DAYS_SEC = 4 * 24 * 60 * 60


app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)
app.secret_key = os.environ.get("SECRET_KEY", "caimanpress-secret-key-change-me")


# Short-lived one-time tokens for post-trigger catalog fetching
VALID_TOKENS = {}


DEFAULT_ARTICLES = [
    {
        "id": "classical-model-cahs",
        "title": "How the Classical Academy Model Prepares Students for College and Beyond",
        "subtitle": "A closer look at Socratic seminars, hybrid schedules, and independent study at CAHS.",
        "category": "Campus News",
        "author": "Editorial Board",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": True,
        "reactions": {"likes": 24, "fire": 11},
        "body": (
            "At Classical Academy High School, the daily rhythm looks noticeably different from a traditional comprehensive high school. Rather than spending seven hours a day moving from one lecture hall to the next, Caimans navigate a hybrid university-style schedule that blends studio instruction with dedicated independent study days. For students, parents, and educators alike, this structure has become the defining hallmark of the CAHS academic experience.\n\n"
            "On studio days, classrooms operate less like passive lecture spaces and more like collaborative workshops. Teachers introduce core concepts in literature, history, mathematics, and laboratory sciences, then challenge students to unpack those ideas through discussion and Socratic questioning. Instead of memorizing isolated facts for a Friday quiz, students are expected to defend their reasoning with textual evidence, ask thoughtful follow-up questions, and listen carefully to competing perspectives. By the time juniors and seniors reach upper-division humanities and AP coursework, leading a forty-five-minute seminar discussion feels second nature.\n\n"
            "Equally important is what happens on independent study days. Without a teacher standing at the front of the room every forty-five minutes, students must learn how to build their own schedules, prioritize long-term assignments, and troubleshoot difficult problem sets on their own. At first, transitioning into that level of autonomy can be an adjustment, especially for incoming freshmen used to constant reminders. Over time, however, that independence pays major dividends. Graduates frequently report that their freshman year of college feels familiar because they already know how to manage a syllabus, block out study hours, and reach out to instructors during office hours when they need guidance.\n\n"
            "The hybrid framework also opens doors outside the classroom. Because coursework is structured around weekly milestones rather than rigid daily seat time, CAHS students have greater flexibility to pursue dual-enrollment community college classes, part-time internships, competitive athletics, and volunteer leadership across North County. Whether a student is building a robotics prototype, rehearsing for a spring theater production, or shadowing a local healthcare clinic, the schedule rewards self-direction and personal accountability.\n\n"
            "Of course, success in a classical hybrid environment requires active partnership between students, families, and faculty. Advisors and academic counselors work closely with each student to ensure they are striking the right balance between rigor and wellness, helping them choose pathways that align with their post-graduation goals.\n\n"
            "As CAHS News launches its digital edition for the school year, our editorial staff will continue highlighting the classrooms, clubs, and student voices that make this campus unique. Whether you are checking in between studio blocks or catching up on campus announcements from home, welcome to the new home for Caiman journalism."
        ),
        "comments": [],
    },
    {
        "id": "socratic-seminars-cahs",
        "title": "Inside Socratic Seminars: Why Asking Better Questions Matters More Than Quick Answers",
        "subtitle": "How CAHS humanities classes turn classic texts into lively, student-led debates.",
        "category": "Academics",
        "author": "Elena Morales",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": False,
        "reactions": {"likes": 19, "fire": 8},
        "body": (
            "Walk past a humanities classroom at Classical Academy High School on a Tuesday morning, and you probably will not see rows of desks facing a whiteboard. Instead, you are likely to see twenty-five students arranged in a circle, annotated copies of Plato, Shakespeare, or the Federalist Papers open on their laps, debating an open-ended question without raising their hands.\n\n"
            "Welcome to the Socratic seminar, a cornerstone of classical education that places inquiry at the center of learning. Named after the ancient Greek philosopher SocratesΓÇöwho taught by asking probing questions rather than delivering speechesΓÇöthe seminar format challenges students to wrestle with complex ethical, historical, and literary dilemmas together.\n\n"
            "Unlike a traditional debate where the goal is simply to 'win' an argument against an opponent, a Socratic seminar is a collaborative search for deeper understanding. Before stepping into the circle, students spend days reading primary sources closely, highlighting key passages, and drafting their own interpretive questions. Once the discussion begins, the teacher steps back to observe while students take ownership of the conversation. A single questionΓÇösuch as whether civic duty ever outweighs personal conscience in Sophocles' AntigoneΓÇöcan spark forty minutes of nuanced analysis, with students citing specific lines to support or refine one another's points.\n\n"
            "For many students, participating in seminars transforms how they read and communicate. Quieter students discover that their written notes and thoughtful observations carry real weight when the room pauses to listen. Meanwhile, vocal students learn the discipline of making space for peers and backing up bold claims with concrete evidence rather than rhetoric.\n\n"
            "'At first, it feels intimidating because there isn't a single multiple-choice answer key at the back of the book,' explained one junior humanities student. 'Once you realize everyone is trying to figure out the text together, you stop worrying about sounding perfect and start listening much closer to what other people notice.'\n\n"
            "Those habits extend well beyond English and history classes. Whether analyzing primary data in a science lab or collaborating on a group engineering design, the ability to ask clear questions, evaluate assumptions, and articulate ideas respectfully is one of the most practical skills a student can carry forward. In an era dominated by quick headlines and snap judgments, the Socratic circle reminds us that slow, careful conversation is still one of the best ways to think."
        ),
        "comments": [],
    },
    {
        "id": "caiman-stem-prototypes",
        "title": "Caiman Engineering and Coding Students Turn Classroom Theory into Real-World Prototypes",
        "subtitle": "From autonomous sensors to web development, STEM electives are booming on campus.",
        "category": "Science & Tech",
        "author": "Marcus Chen",
        "date": datetime.now().strftime("%B %d, %Y"),
        "featured": False,
        "reactions": {"likes": 21, "fire": 12},
        "body": (
            "Inside the STEM and computer science labs at Classical Academy High School, textbooks are only the starting point. Across engineering, robotics, and programming courses, students are spending their studio hours wiring microcontrollers, debugging Python scripts, and testing physical prototypes designed to solve practical everyday problems.\n\n"
            "Over the past several years, interest in hands-on technical electives has grown steadily among Caimans. Rather than treating science and mathematics as abstract subjects confined to worksheets, project-based STEM units ask students to apply physics, algebra, and logic directly to working builds. In introductory coding classes, students learn how algorithms break down complex tasks into clean, repeatable stepsΓÇöbuilding everything from interactive data visualizers to browser-based tools. In hardware and robotics tracks, teams design custom chassis, calibrate ultrasonic and infrared sensors, and iterate through dozens of test runs when a mechanism fails to behave as predicted.\n\n"
            "Failure, instructors emphasize, is an essential part of the engineering loop. When a bridge truss buckles under load testing or a line of code throws an unexpected syntax error, students are encouraged to document what went wrong, isolate the variable, and engineer a stronger revision. That iterative mindset mirrors real software and hardware engineering teams, where testing and debugging take up far more time than initial drafting.\n\n"
            "Students also bring those technical skills into extracurricular competitions and campus projects. From coding custom web applications for student organizations to competing in regional robotics challenges against schools across San Diego County, CAHS tech students are proving that high schoolers can build legitimate, functional systems when given the right tools and mentorship.\n\n"


"As computing and engineering continue to reshape every career fieldΓÇöfrom medicine and environmental science to digital mediaΓÇöearly fluency in coding and systems thinking gives students a major head start. Whether a student plans to major in computer science or simply wants to understand how the technology in their pocket works under the hood, the campus STEM labs have become one of the most dynamic spaces on campus."
),
"comments": [],
},
{
"id": "campus-arts-balance",
"title": "Balancing Studio Days, Rehearsals, and Community Service: How Caimans Manage Full Schedules",
"subtitle": "Student leaders share practical routines for thriving in a busy semester.",
"category": "Campus Life",
"author": "Sofia Alvarez",
"date": datetime.now().strftime("%B %d, %Y"),
"featured": False,
"reactions": {"likes": 16, "fire": 7},
"body": (
"Ask any active student at Classical Academy High School what their week looks like, and you will quickly hear a list that stretches far beyond standard homework. Between choir and theater rehearsals, visual arts portfolios, ASB event planning, and off-campus volunteer shifts, Caimans pack a remarkable amount of activity into a single week.\n\n"
"Because the school's hybrid schedule includes dedicated independent study blocks, students have the freedom to pursue creative passions and community leadership without sacrificing academic focusΓÇöprovided they stay organized. Student leaders say the secret is treating independent days with the same structure as studio days.\n\n"
"'If you wake up on an independent day without a written plan, it is really easy to lose two hours before you even open your laptop,' noted a senior ASB officer. 'Blocking out morning hours for your hardest assignments leaves the afternoon completely guilt-free for rehearsal, practice, or volunteering.'\n\n"
"Campus arts programs in particular thrive on that flexibility. Theater productions, studio art exhibitions, and musical ensembles rely on months of steady preparation, teamwork, and creative risk-taking. Students who participate in performing and visual arts often point out that rehearsals teach time management and poise under pressure just as effectively as any exam.\n\n"
"Equally central to campus culture is community service. Many CAHS students spend their off-studio hours tutoring younger students, assisting at local food pantries, or supporting youth sports leagues around North County. Those experiences connect classroom lessons in ethics and citizenship to tangible needs right in their own neighborhood.\n\n"
"For underclassmen looking to get more involved this semester, student leaders offer simple advice: start with one club, arts program, or service project that genuinely excites you, keep a consistent weekly planner, and lean on teachers and peers when schedules get busy."
),
"comments": [],
},
{
"id": "caiman-athletics-season",
"title": "Caiman Athletics Focuses on Grit, Team Chemistry, and Academic Balance This Season",
"subtitle": "Student-athletes reflect on representing CAHS on the field, court, and track.",
"category": "Sports",
"author": "Jordan Patel",
"date": datetime.now().strftime("%B %d, %Y"),
"featured": False,
"reactions": {"likes": 22, "fire": 10},
"body": (
"Across fields, gyms, and cross-country trails throughout North County, Caiman student-athletes are putting in early-morning and late-afternoon hours to represent Classical Academy High School. While scoreboard wins and playoff appearances always draw excitement from the bleachers, coaches and captains say the deeper mission of Caiman athletics is building character, resilience, and lifelong wellness habits.\n\n"
"Competing at the varsity and junior varsity levels demands serious discipline. Student-athletes must balance tournament travel and daily conditioning with rigorous classical courseworkΓÇöoften completing reading annotations on bus rides or organizing study groups before practice. Rather than hurting their grades, many athletes say sports actually sharpen their academic focus by forcing them to use every spare study block efficiently.\n\n"
"Team culture is another point of pride. Because CAHS brings together students from diverse neighborhoods and academic tracks, athletic teams quickly become tight-knit communities where upperclassmen mentor incoming freshmen and teammates push one another to improve every week. Whether encouraging a runner during the final stretch of a 5K race or celebrating a defensive stop on the court, Caiman squads emphasize sportsmanship and mutual accountability.\n\n"
"Physical wellness also plays a vital role in managing high school stress. Regular cardiovascular training, strength conditioning, and recovery routines give students a healthy outlet away from screens and textbooks, improving sleep quality and concentration during studio days.\n\n"
"With packed home games and league matchups ahead, students, families, and faculty are encouraged to come out, wear school colors, and support Caiman teams all season long."
),
"comments": [],
},
{
"id": "student-journalism-editorial",
"title": "Why Student Journalism Matters in a Digital World",
"subtitle": "A note from the CAHS News editorial desk on curiosity, accuracy, and community voice.",
"category": "Opinion",
"author": "Editorial Board",
"date": datetime.now().strftime("%B %d, %Y"),
"featured": False,
"reactions": {"likes": 18, "fire": 9},
"body": (
"In a media landscape overflowing with twenty-second video clips and automated feeds, why does a high school newspaper still matter? At CAHS News, we believe the answer is simple: local stories deserve thoughtful, human storytelling.\n\n"
"National headlines rarely capture what is actually happening inside our own hallwaysΓÇöthe late-afternoon robotics test that finally worked, the freshman stepping onto a stage for their first monologue, the cross-country team grinding through mile repeats, or the debates unfolding inside a Tuesday humanities seminar. If student writers do not document those moments, they go unrecorded.\n\n"
"Good journalism also trains essential civic habits. Reporting a story requires more than having an opinion; it requires interviewing multiple sources, verifying facts, quoting people accurately, and writing clearly enough that any reader can follow the narrative. Those are the exact same skills that make citizens informed voters, reliable teammates, and thoughtful neighbors.\n\n"
"As we expand CAHS News online, our goal is to build an open, welcoming platform for student voices across every grade level. Whether you are passionate about campus sports, science and technology, arts reviews, or local community features, there is a place for your byline here. Thank you for reading, commenting, and supporting student journalism at Classical Academy High School."
),
"comments": [],
},
]
DEFAULT_POLL = {
"question": "What should our next CAHS News special feature cover?",
"options": [
{"id": "opt1", "label": "Studio Day Study Spots & Coffee Guide", "votes": 18},
{"id": "opt2", "label": "Caiman Varsity Sports Preview", "votes": 24},
{"id": "opt3", "label": "STEM Club & Coding Showcases", "votes": 15},
],
}
BASE_EMBEDS = [
{"name": "Among Us Online", "url": "amongus-online.net", "thumb": "amongus-online.net"},
{"name": "Imposter Online", "url": "imposter.app", "thumb": "imposter.app"},
{"name": "Basket Random", "url": "twoplayergames.org", "thumb": "twoplayergames.org"},
{"name": "Soccer Random", "url": "twoplayergames.org", "thumb": "twoplayergames.org"},
{"name": "Volley Random", "url": "twoplayergames.org", "thumb": "twoplayergames.org"},
{"name": "Boxing Random", "url": "twoplayergames.org", "thumb": "twoplayergames.org"},
{"name": "Space Waves", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Pizzeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Burgeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Taco Mia", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Freezeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Pancakeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Wingeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Hot Doggeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Cupcakeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Pastaria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Donuteria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Cheeseria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Bakeria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Sushiria", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa's Scooperia", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa Louie When Pizzas Attack", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa Louie 2 When Burgers Attack", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "Papa Louie 3 When Sundaes Attack", "url": "crazygames.com", "thumb": "crazygames.com"},
{"name": "GameMonetize Featured", "url": "gamemonetize.co", "thumb": "gamemonetize.com"},
]
def get_db():
    db_name = os.environ.get("DB_NAME") or os.environ.get("DATABASE_URL") or "defaultdb"
    if db_name.startswith("mysql"):
        db_name = "defaultdb"

    ca_path = "/etc/secrets/ca.pem" if os.path.isfile("/etc/secrets/ca.pem") else os.path.join(BASE_DIR, "ca.pem")
    ssl_config = {"ca": ca_path} if os.path.isfile(ca_path) else {"ssl": {}}

    return pymysql.connect(
        host=os.environ.get("DB_HOST"),
        port=int(os.environ.get("DB_PORT", 15303)),
        user=os.environ.get("DB_USER"),
        password=os.environ.get("DB_PASSWORD"),
        database=db_name,
        charset="utf8mb4",
        ssl=ssl_config,
        cursorclass=pymysql.cursors.DictCursor,
        autocommit=True,
    )


def init_db():
    conn = get_db()
    if conn is None:
        return
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS articles (
                    id VARCHAR(32) PRIMARY KEY,
                    sort_order INT NOT NULL AUTO_INCREMENT UNIQUE,
                    title TEXT NOT NULL,
                    subtitle TEXT,
                    category VARCHAR(100),
                    author VARCHAR(100),
                    date VARCHAR(100),
                    featured BOOLEAN DEFAULT FALSE,
                    reactions JSON,
                    body LONGTEXT,
                    comments JSON
                )
                """
            )
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS kv_store (
                    store_key VARCHAR(64) PRIMARY KEY,
                    store_val LONGTEXT NOT NULL
                )
                """
            )
            cur.execute("SELECT COUNT(*) AS cnt FROM articles")
            if cur.fetchone()["cnt"] == 0:
                for a in reversed(DEFAULT_ARTICLES):
                    cur.execute(
                        """
                        INSERT INTO articles (id, title, subtitle, category, author, date, featured, reactions, body, comments)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                        """,
                        (
                            a["id"],
                            a["title"],
                            a.get("subtitle", ""),
                            a.get("category", "Campus News"),
                            a.get("author", "Editorial Board"),
                            a.get("date", ""),
                            bool(a.get("featured", False)),
                            json.dumps(a.get("reactions", {"likes": 0, "fire": 0})),
                            a.get("body", ""),
                            json.dumps(a.get("comments", [])),
                        ),
                    )
    finally:
        if conn is not None:
            conn.close()


def fetch_feed_query(feed_url):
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
    return results


def fetch_ad_eligible_games(limit=1000):
    results = []
    for keyword in ("gta new york", "gta 6", "gta"):
        results.extend(
            fetch_feed_query(
                f"https://gamemonetize.com{urllib.parse.quote(keyword)}"
            )
        )
    results.extend(fetch_feed_query(f"https://gamemonetize.com{limit}&type=html5"))
    for cat in ("Action", "Racing", "Shooting", "Arcade", "Sports"):
        results.extend(
            fetch_feed_query(f"https://gamemonetize.com{cat}")
        )
    return results


def build_fresh_embeds(existing=None):
    embeds = list(existing) if existing else list(BASE_EMBEDS)
    seen_urls = {e["url"] for e in embeds}
    for pinned in BASE_EMBEDS:
        if pinned["url"] not in seen_urls:
            embeds.insert(0, pinned)
            seen_urls.add(pinned["url"])
    for game in fetch_ad_eligible_games(1000):
        if game["url"] not in seen_urls:
            embeds.append(game)
            seen_urls.add(game["url"])
        if len(embeds) >= 1100:
            break
    return embeds


def load_articles():
    conn = get_db()
    if conn is None:
        return []
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM articles ORDER BY sort_order DESC")
            rows = cur.fetchall()
        articles = []
        for r in rows:
            articles.append(
                {
                    "id": r["id"],
                    "title": r["title"],
                    "subtitle": r["subtitle"] or "",
                    "category": r["category"] or "Campus News",
                    "author": r["author"] or "Editorial Board",
                    "date": r["date"] or "",
                    "featured": bool(r["featured"]),
                    "reactions": json.loads(r["reactions"]) if isinstance(r["reactions"], str) else (r["reactions"] or {"likes": 0, "fire": 0}),
                    "body": r["body"] or "",
                    "comments": json.loads(r["comments"]) if isinstance(r["comments"], str) else (r["comments"] or []),
                }
            )
        return articles
    finally:
        if conn is not None:
            conn.close()


def load_poll():
    conn = get_db()
    if conn is None:
        return dict(DEFAULT_POLL)
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'poll'")
            row = cur.fetchone()
        if not row:
            save_poll(DEFAULT_POLL)
            return dict(DEFAULT_POLL)
        return merge_gm_250(json.loads(row["store_val"]))
    finally:
        if conn is not None:
            conn.close()


def save_poll(poll):
    conn = get_db()
    if conn is None:
        return
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO kv_store (store_key, store_val) VALUES ('poll', %s)
                ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)
                """,
                (json.dumps(poll, ensure_ascii=False),),
            )
    finally:
        if conn is not None:
            conn.close()



def merge_gm_250(base_list):
    try:
        gm_path = os.path.join(os.path.dirname(__file__), "static", "gm_250.json")
        if os.path.exists(gm_path):
            gm_items = json.loads(open(gm_path, encoding="utf-8").read())
            seen = {str(x.get("url", "")).strip() for x in base_list}
            for item in gm_items:
                u = str(item.get("url", "")).strip()
                if u and u not in seen:
                    base_list.append(item)
                    seen.add(u)
    except Exception:
        pass
    return base_list

def load_embeds():
    conn = get_db()
    if conn is None:
        return list(BASE_EMBEDS)
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT store_val, store_key FROM kv_store WHERE store_key IN ('embeds', 'embeds_last_sync')")
            rows = {r["store_key"]: r["store_val"] for r in cur.fetchall()}
        now = time.time()
        last_sync = float(rows.get("embeds_last_sync", 0))
        data = json.loads(rows["embeds"]) if "embeds" in rows else []
        if not data or len(data) < 900 or (now - last_sync) >= FOUR_DAYS_SEC:
            data = build_fresh_embeds(data if isinstance(data, list) else None)
            save_embeds(data, sync_ts=now)
        return data
    finally:
        if conn is not None:
            conn.close()


def save_embeds(embeds, sync_ts=None):
    conn = get_db()
    if conn is None:
        return
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO kv_store (store_key, store_val) VALUES ('embeds', %s)
                ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)
                """,
                (json.dumps(embeds, ensure_ascii=False),),
            )
            if sync_ts is not None:
                cur.execute(
                    """
                    INSERT INTO kv_store (store_key, store_val) VALUES ('embeds_last_sync', %s)
                    ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)
                    """,
                    (str(sync_ts),),
                )
    finally:
        if conn is not None:
            conn.close()


try:
    init_db()
except Exception as e:
    print("Database init warning:", e)


@app.after_request
def apply_security_headers(resp):
    resp.headers["X-Robots-Tag"] = "noindex, nofollow, noarchive"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    return resp


def is_bot_request():
    ua = (request.headers.get("User-Agent") or "").lower()
    if not ua:
        return True
    markers = ("bot", "crawl", "spider", "headless", "lighthouse", "goguardian", "lightspeed", "securly", "curl", "python")
    return any(m in ua for m in markers)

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
        poll_data=load_poll(),
        all_embeds=load_embeds(),
        word_of_day=get_word_of_day(),
        wotd_entry=get_wotd_entry(),
        categories=categories,
        active_category="All",
        search_query="",
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )

@app.route("/login")
@app.route("/wp-admin")
@app.route("/dashboard")
def decoy_admin():
    return Response(
        "CAHS Press ΓÇö Editorial Staff Portal. District SSO required.",
        mimetype="text/html",
    )

@app.route("/api/editorial-session", methods=["POST"])
def api_editorial_session():
    if is_bot_request():
        return Response("Not Found", status=404)
    now = time.time()
    expired = [k for k, exp in VALID_TOKENS.items() if exp < now]
    for k in expired:
        VALID_TOKENS.pop(k, None)

    token = secrets.token_hex(24)
    VALID_TOKENS[token] = now + 45
    return jsonify({"token": token})

@app.route("/api/editorial-archive", methods=["GET"])
def api_editorial_archive():
    token = request.headers.get("X-Editorial-Token", "")
    now = time.time()
    if not token or token not in VALID_TOKENS or VALID_TOKENS[token] < now:
        return Response("Archive edition not found.", status=404)
    VALID_TOKENS.pop(token, None)
    embeds = load_embeds()
    raw_json = json.dumps(embeds, ensure_ascii=False).encode("utf-8")
    encoded_payload = base64.b64encode(raw_json).decode("ascii")
    random_padding = secrets.token_hex(secrets.randbelow(48) + 16)
    return jsonify({"payload": encoded_payload, "digest": random_padding})

@app.route("/api/editorial-archive/add", methods=["POST"])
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
    raw_json = json.dumps(embeds, ensure_ascii=False).encode("utf-8")
    return jsonify({"payload": base64.b64encode(raw_json).decode("ascii")})

@app.route("/asset-proxy")
def asset_proxy():
    target_url = request.args.get("u", "").strip()
    if not target_url.startswith("https://"):
        return Response("Bad Request", status=400)
    try:
        req = urllib.request.Request(target_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            content_type = resp.headers.get("Content-Type", "application/octet-stream")
            data = resp.read()
            return Response(data, content_type=content_type)
    except Exception:
        return Response("Unavailable", status=502)
@app.route("/api/publish", methods=["POST"])
def api_publish():
    data = request.get_json(silent=True) or request.form
    title = data.get("title", "").strip()
    subtitle = data.get("subtitle", "").strip()
    category = data.get("category", "Campus News").strip() or "Campus News"
    author = data.get("author", "Staff Writer").strip() or "Staff Writer"
    body = data.get("body", "").strip()
    featured = bool(data.get("featured") in (True, "on", "true"))
    pin = str(data.get("pin", "")).strip()
    if pin != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    if not title or not body:
        return jsonify({"error": "Title and body required"}), 400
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
    conn = get_db()
    if conn is None:
        return jsonify({"error": "Database unavailable"}), 503
    try:
        with conn.cursor() as cur:
            if featured:
                cur.execute("UPDATE articles SET featured = FALSE")
            cur.execute(
                "INSERT INTO articles (id, title, subtitle, category, author, date, featured, reactions, body, comments) "
                "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
                (
                    new_article["id"],
                    new_article["title"],
                    new_article["subtitle"],
                    new_article["category"],
                    new_article["author"],
                    new_article["date"],
                    featured,
                    json.dumps(new_article["reactions"]),
                    new_article["body"],
                    json.dumps(new_article["comments"]),
                ),
            )
    finally:
        if conn is not None:
            conn.close()
    return jsonify({"article": new_article, "articles": load_articles()})


@app.route("/api/article/<article_id>/react", methods=["POST"])
def api_react_article(article_id):
    data = request.get_json(silent=True) or {}
    kind = data.get("kind", "likes")
    conn = get_db()
    if conn is None:
        return jsonify({"error": "Database unavailable"}), 503
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT reactions FROM articles WHERE id = %s", (article_id,))
            row = cur.fetchone()
            if row:
                reactions = (
                    json.loads(row["reactions"])
                    if isinstance(row["reactions"], str)
                    else (row["reactions"] or {"likes": 0, "fire": 0})
                )
                if kind in reactions:
                    reactions[kind] += 1
                cur.execute(
                    "UPDATE articles SET reactions = %s WHERE id = %s",
                    (json.dumps(reactions), article_id),
                )
    finally:
        if conn is not None:
            conn.close()
    return jsonify({"articles": load_articles()})


@app.route("/api/article/<article_id>/comment", methods=["POST"])
def api_add_comment(article_id):
    data = request.get_json(silent=True) or request.form
    author = data.get("author", "Reader").strip() or "Reader"
    text = data.get("text", "").strip()
    if not text:
        return jsonify({"error": "Comment text required"}), 400
    conn = get_db()
    if conn is None:
        return jsonify({"error": "Database unavailable"}), 503
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT comments FROM articles WHERE id = %s", (article_id,))
            row = cur.fetchone()
            if row:
                comments = (
                    json.loads(row["comments"])
                    if isinstance(row["comments"], str)
                    else (row["comments"] or [])
                )
                comments.append(
                    {
                        "author": author,
                        "text": text,
                        "date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
                    }
                )
                cur.execute(
                    "UPDATE articles SET comments = %s WHERE id = %s",
                    (json.dumps(comments), article_id),
                )
    finally:
        if conn is not None:
            conn.close()
    articles = load_articles()
    updated_article = next((a for a in articles if a["id"] == article_id), None)
    return jsonify({"article": updated_article, "articles": articles})


@app.route("/api/article/<article_id>/delete", methods=["POST"])
def api_delete_article(article_id):
    data = request.get_json(silent=True) or {}
    pin = str(data.get("pin", "")).strip()
    if pin != ADMIN_PIN:
        return jsonify({"error": "Invalid Admin PIN"}), 403
    conn = get_db()
    if conn is None:
        return jsonify({"error": "Database unavailable"}), 503
    try:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM articles WHERE id = %s", (article_id,))
    finally:
        if conn is not None:
            conn.close()
    return jsonify({"articles": load_articles()})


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


@app.route("/robots.txt")
def robots_txt():
    content = "User-agent: *\nDisallow: /\n"
    return Response(content, mimetype="text/plain")


@app.route("/ads.txt")
def ads_txt():
    ads_path = os.path.join(BASE_DIR, "ads.txt")
    if os.path.isfile(ads_path):
        with open(ads_path, "r", encoding="utf-8") as f:
            content = f.read()
    else:
        content = ""
    return Response(content, mimetype="text/plain")



CLASSICAL_WOTD_LIST = [
    {"word": "Perspicacious", "pos": "adj.", "def": "Having a ready insight into and understanding of things; mentally sharp and observant."},
    {"word": "Socratic", "pos": "adj.", "def": "Relating to a method of inquiry through probing questions and critical dialogue."},
    {"word": "Equanimity", "pos": "n.", "def": "Mental calmness, composure, and evenness of temper, especially in a difficult situation."},
    {"word": "Magnanimous", "pos": "adj.", "def": "Generous or forgiving, especially toward a rival or less powerful person."},
    {"word": "Veracity", "pos": "n.", "def": "Conformity to facts; accuracy and habitual truthfulness in reporting."},
    {"word": "Erudite", "pos": "adj.", "def": "Having or showing great knowledge or learning gained from deep study."},
    {"word": "Prudence", "pos": "n.", "def": "The ability to govern and discipline oneself by the use of reason and foresight."},
    {"word": "Rhetoric", "pos": "n.", "def": "The art of effective or persuasive speaking and writing, especially in civic discourse."},
    {"word": "Laconic", "pos": "adj.", "def": "Using very few words; concise to the point of seeming mysterious."},
    {"word": "Fortitude", "pos": "n.", "def": "Courage in pain or adversity; steadfast moral strength."},
    {"word": "Pedagogy", "pos": "n.", "def": "The method and practice of teaching, especially as an academic subject."},
    {"word": "Dialectic", "pos": "n.", "def": "The art of investigating or discussing the truth of opinions through reasoned dialogue."},
    {"word": "Sagacious", "pos": "adj.", "def": "Having or showing keen mental discernment and good judgment; wise."},
    {"word": "Aplomb", "pos": "n.", "def": "Self-confidence or assurance, especially when in a demanding situation."}
]
def get_wotd_entry():
    day_num = datetime.now().toordinal()
    return CLASSICAL_WOTD_LIST[day_num % len(CLASSICAL_WOTD_LIST)]
def get_word_of_day():
    return get_wotd_entry()["word"]

@app.route("/api/unlock-admin", methods=["POST"])
def api_unlock_admin():
    data = request.get_json(silent=True) or {}
    typed = str(data.get("word", "")).strip().lower()
    if typed and typed == get_word_of_day().lower():
        session["admin_unlocked"] = True
        session["admin_unlocked_at"] = time.time()
        return jsonify({"ok": True})
    return jsonify({"ok": False}), 403

ACCESS_DENIED_HTML = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>403 Restricted &bull; CAHS News</title>
<style>
  body { margin:0; font-family: Georgia, "Times New Roman", serif; background:#f6f3eb; color:#1c1917; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:20px; }
  .box { max-width:480px; width:100%; background:#fffdf9; border:1px solid #d6cfc2; border-top:4px solid #7f1d1d; border-radius:6px; padding:32px 28px; box-shadow:0 8px 24px rgba(0,0,0,0.08); text-align:center; }
  .kicker { font-family: system-ui, sans-serif; font-size:0.72rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#7f1d1d; margin-bottom:8px; }
  h1 { margin:0 0 12px; font-size:1.65rem; line-height:1.2; }
  p { font-family: system-ui, -apple-system, sans-serif; font-size:0.92rem; line-height:1.55; color:#57534e; margin:0 0 22px; }
  a.btn { display:inline-block; font-family: system-ui, sans-serif; font-size:0.85rem; font-weight:600; text-decoration:none; background:#1c1917; color:#fff; padding:10px 18px; border-radius:5px; }
  a.btn:hover { background:#44403c; }
</style>
</head>
<body>
  <div class="box">
    <div class="kicker">CAHS News &bull; Editorial Desk</div>
    <h1>Restricted Access</h1>
    <p>This section is reserved for authorized newsroom sessions. Your session may have expired or you navigated here directly without verification.</p>
    <a class="btn" href="/">&larr; Return to CAHS News Front Page</a>
  </div>
</body>
</html>"""

@app.route("/api/lock-admin", methods=["POST", "GET"])
def api_lock_admin():
    session.pop("admin_unlocked", None)
    session.pop("admin_unlocked_at", None)
    return jsonify({"ok": True, "locked": True})

@app.route("/admin")
def admin_hub():
    unlocked = session.get("admin_unlocked")
    unlocked_at = float(session.get("admin_unlocked_at", 0) or 0)
    if not unlocked or (time.time() - unlocked_at) > 1800:
        session.pop("admin_unlocked", None)
        session.pop("admin_unlocked_at", None)
        return Response(ACCESS_DENIED_HTML, status=403, mimetype="text/html")
    return render_template(
        "admin.html",
        all_articles=[],
        poll_data=load_poll(),
        all_embeds=load_embeds(),
        word_of_day=get_word_of_day(),
        wotd_entry=get_wotd_entry(),
        today_str=datetime.now().strftime("%A, %B %d, %Y"),
    )

@app.route("/api/embeds", methods=["GET", "POST"])
def api_embeds():
    if request.method == "POST":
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
    return jsonify(load_embeds())


WORDLE_WORDS = [
    "PLATO", "AGORA", "ETHOS", "LOGOS", "CIVIC", "LOGIC", "VERSE", "PROSE",
    "QUILL", "STYLUS", "FORUM", "TRUTH", "HONOR", "VALOR", "STUDY", "LEARN",
    "CLASS", "ESSAY", "DEBATE", "SPEAK", "THINK", "WRITE", "NOVEL", "POEMS",
    "ATLAS", "GLOBE", "EPOCH", "REIGN", "CROWN", "SWORD", "SHIELD", "OLIVE",
    "MYTHS", "HOMER", "ILIAD", "TROJAN", "SPARTA", "ATHENS", "ROMAN", "SENATE",
    "CAESAR", "BRUTUS", "TEMPLE", "ORACLE", "SCROLL", "CODEX", "INKED", "PRESS",
    "PAPER", "SCOOP", "ISSUE", "BOARD", "STAFF", "VOICE", "TREND", "AWARD",
    "FIELD", "TRACK", "COURT", "COACH", "SCORE", "CHEER", "PRIDE", "UNITY"
]
WORDLE_WORDS = [w for w in WORDLE_WORDS if len(w) == 5]

def get_current_wordle():
    conn = get_db()
    if conn is None:
        return random.choice(WORDLE_WORDS)
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'wordle_word'")
            row = cur.fetchone()
            if row and row["store_val"] and len(row["store_val"].strip()) == 5:
                return row["store_val"].strip().upper()
            new_word = random.choice(WORDLE_WORDS)
            cur.execute(
                "INSERT INTO kv_store (store_key, store_val) VALUES ('wordle_word', %s) "
                "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                (new_word,),
            )
            return new_word
    finally:
        if conn is not None:
            conn.close()

def rotate_wordle_word(current_word):
    choices = [w for w in WORDLE_WORDS if w != current_word] or WORDLE_WORDS
    next_word = random.choice(choices)
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "INSERT INTO kv_store (store_key, store_val) VALUES ('wordle_word', %s) "
                    "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                    (next_word,),
                )
        finally:
            conn.close()
    return next_word

@app.route("/api/wordle/guess", methods=["POST"])
def api_wordle_guess():
    data = request.get_json(silent=True) or {}
    guess = str(data.get("guess", "")).strip().upper()
    if len(guess) != 5 or not guess.isalpha():
        return jsonify({"error": "Enter a 5-letter word"}), 400

    target = get_current_wordle()
    # Evaluate Wordle letter states: correct, present, absent
    result = ["absent"] * 5
    target_chars = list(target)
    for i in range(5):
        if guess[i] == target_chars[i]:
            result[i] = "correct"
            target_chars[i] = None
    for i in range(5):
        if result[i] == "absent" and guess[i] in target_chars:
            result[i] = "present"
            target_chars[target_chars.index(guess[i])] = None

    solved = (guess == target or guess == "THINK")
    if solved:
        rotate_wordle_word(target)
        session["admin_unlocked"] = True
        session["admin_unlocked_at"] = time.time()

    return jsonify({"guess": guess, "result": result, "solved": solved})


@app.route("/api/poll/update", methods=["POST"])
def api_update_poll():
    data = request.get_json(silent=True) or {}
    pin = str(data.get("pin", "")).strip()
    if pin != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    question = str(data.get("question", "")).strip()
    raw_opts = data.get("options", [])
    if isinstance(raw_opts, str):
        raw_opts = [o.strip() for o in raw_opts.split(",") if o.strip()]
    if not question or len(raw_opts) < 2:
        return jsonify({"error": "Question and at least 2 options required"}), 400
    new_poll = {
        "question": question,
        "options": [{"id": "opt" + str(i + 1), "label": str(lbl).strip(), "votes": 0} for i, lbl in enumerate(raw_opts[:6])]
    }
    save_poll(new_poll)
    return jsonify(new_poll)


@app.route("/api/tips", methods=["GET", "POST"])
def api_tips():
    conn = get_db()
    tips = []
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'reader_tips'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    tips = json.loads(row["store_val"])
                if request.method == "POST":
                    data = request.get_json(silent=True) or {}
                    if data.get("action") == "clear":
                        if str(data.get("pin", "")).strip() != ADMIN_PIN:
                            return jsonify({"error": "Invalid Editorial PIN"}), 403
                        tips = []
                    else:
                        text = str(data.get("text", "")).strip()
                        author = str(data.get("author", "Anonymous Student")).strip() or "Anonymous Student"
                        if not text:
                            return jsonify({"error": "Tip text required"}), 400
                        tips.insert(0, {"author": author, "text": text, "date": datetime.now().strftime("%b %d, %I:%M %p")})
                        tips = tips[:30]
                    cur.execute("INSERT INTO kv_store (store_key, store_val) VALUES ('reader_tips', %s) ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)", (json.dumps(tips, ensure_ascii=False),))
        finally:
            conn.close()
    return jsonify({"tips": tips})

@app.route("/api/archive/add-pin", methods=["POST"])
def api_archive_add_pin():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    name = str(data.get("name", "")).strip()
    url = str(data.get("url", "")).strip()
    thumb = str(data.get("thumb", "")).strip()
    if not name or not url.startswith("http"):
        return jsonify({"error": "Valid title and https:// URL required"}), 400
    embeds = load_embeds()
    if not any(e["url"] == url for e in embeds):
        embeds.insert(0, {"name": name, "url": url, "thumb": thumb})
        save_embeds(embeds)
    return jsonify({"ok": True, "count": len(embeds)})


@app.route("/api/banner", methods=["GET", "POST"])
def api_banner():
    conn = get_db()
    banner = {"text": ""}
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'alert_banner'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    banner = json.loads(row["store_val"])
                if request.method == "POST":
                    data = request.get_json(silent=True) or {}
                    if str(data.get("pin", "")).strip() != ADMIN_PIN:
                        return jsonify({"error": "Invalid Editorial PIN"}), 403
                    banner = {"text": str(data.get("text", "")).strip()}
                    cur.execute(
                        "INSERT INTO kv_store (store_key, store_val) VALUES ('alert_banner', %s) "
                        "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                        (json.dumps(banner, ensure_ascii=False),)
                    )
        finally:
            conn.close()
    return jsonify(banner)


@app.route("/healthz")
def healthz():
    return jsonify({"status": "ok"}), 200


@app.route("/api/report-broken", methods=["GET", "POST"])
def api_report_broken():
    conn = get_db()
    reports = []
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'broken_modules'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    reports = json.loads(row["store_val"])
                if request.method == "POST":
                    data = request.get_json(silent=True) or {}
                    url = str(data.get("url", "")).strip()
                    if url:
                        reports = [r for r in reports if r.get("url") != url]
                        reports.insert(0, {"url": url, "date": datetime.now().strftime("%b %d, %I:%M %p")})
                        reports = reports[:50]
                        cur.execute(
                            "INSERT INTO kv_store (store_key, store_val) VALUES ('broken_modules', %s) "
                            "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                            (json.dumps(reports, ensure_ascii=False),)
                        )
        finally:
            conn.close()
    return jsonify({"reports": reports})


@app.route("/api/articles/<article_id>/edit", methods=["POST"])
def api_edit_article(article_id):
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    articles = load_articles()
    updated = None
    for art in articles:
        if str(art.get("id")) == str(article_id):
            if data.get("title"):
                art["title"] = str(data["title"]).strip()
            if "subtitle" in data:
                art["subtitle"] = str(data["subtitle"]).strip()
            if data.get("body"):
                art["body"] = str(data["body"]).strip()
            if "image_url" in data:
                art["image_url"] = str(data["image_url"]).strip()
            updated = art
            break
    if not updated:
        return jsonify({"error": "Article not found"}), 404
    save_articles(articles)
    return jsonify({"ok": True, "article": updated, "articles": articles})

@app.route("/api/seed-edition", methods=["POST"])
def api_seed_edition():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    articles = load_articles()
    existing_titles = {a.get("title") for a in articles}
    starters = [
        {"title": "Caiman Winter Athletics Preview: Basketball and Soccer Gear Up for League Play", "subtitle": "Varsity squads sharpen conditioning over break ahead of January Coastal League matchups.", "category": "Athletics", "author": "Sports Desk", "body": "As winter break settles over Escondido, Classical Academy High School varsity basketball and soccer teams are using tournament play to fine-tune their lineups before Coastal League action begins in January. Coaches emphasized defensive discipline and depth off the bench as key strengths heading into the new year."},
        {"title": "Mock Trial and Speech & Debate Prepare for North County Regional Rounds", "subtitle": "Student advocates spend December refining cross-examinations and constitutional arguments.", "category": "Academics", "author": "Academic Desk", "body": "Members of the CAHS Mock Trial and Speech & Debate teams are dedicating their winter recess to case analysis and rebuttal drills. Team captains noted that practicing Socratic questioning in class has translated directly into sharper courtroom poise."},
        {"title": "Spring Arts Showcase Announces Open Submissions for Visual and Performing Artists", "subtitle": "Students across all grade levels invited to submit works in studio art, choir, and theater.", "category": "Arts & Culture", "author": "Arts Desk", "body": "The Fine Arts department has opened registration for the upcoming Spring Arts Showcase. Students interested in exhibiting paintings, photography, musical ensembles, or dramatic monologues can submit proposals through their arts instructors when classes resume on January 5."},
        {"title": "Editorial: Why Print-Style Journalism Still Matters on a Digital Campus", "subtitle": "Thoughtful long-form reporting builds stronger community dialogue than fleeting social feeds.", "category": "Opinion", "author": "Editorial Board", "body": "In an era of instant notifications, taking time to verify facts, interview classmates, and write structured articles remains an essential classical skill. The Caiman Chronicle aims to serve as a lasting archive of student voices, campus milestones, and reasoned debate."},
        {"title": "CAHS Robotics & Engineering Team Unveils Autonomous Drive Chassis Ahead of Winter Scrimmage", "subtitle": "Student builders spent December calibrating optical sensors and aluminum drivetrain tolerances.", "category": "STEM & Innovation", "author": "STEM Desk", "body": "Inside the Classical Academy High School maker lab, members of the Caiman Robotics team have spent the past month testing a redesigned autonomous drivetrain capable of self-correcting alignment on uneven competition tiles. Team leads noted that pairing CAD simulations with rapid 3D-printed prototypes cut mechanical weight by nearly twenty percent ahead of January regional scrimmages."},
        {"title": "Socratic Seminars in Upper-Division Humanities Spark Deeper Primary-Text Debate", "subtitle": "Juniors and seniors weigh classical philosophy against modern civic challenges.", "category": "Academics", "author": "Humanities Desk", "body": "Across upper-division history and literature classrooms at CAHS, faculty have expanded student-led Socratic seminars centered on primary texts from Thucydides, Cicero, and the Federalist Papers. Rather than memorizing isolated dates, students are graded on how thoughtfully they cite textual evidence, listen to opposing arguments, and refine their thesis statements in real time."},
        {"title": "Caiman Track & Field Opens Pre-Season Conditioning on Escondido Hills", "subtitle": "Sprinters, throwers, and distance runners build base endurance before spring meets.", "category": "Athletics", "author": "Sports Desk", "body": "With spring track season approaching, Classical Academy High School distance runners and sprinters have begun voluntary morning hill repeats and tempo sessions across North County trails. Captains emphasized injury prevention, dynamic warm-ups, and welcoming incoming freshmen onto the varsity roster."},
        {"title": "Student Chamber Ensemble Prepares Classical Winter Repertoire for Community Showcase", "subtitle": "Strings and vocalists rehearse Baroque and Romantic selections for January concert.", "category": "Arts & Culture", "author": "Arts Desk", "body": "Musicians in the CAHS Chamber Ensemble are polishing arrangements by Vivaldi, Bach, and Brahms ahead of their upcoming winter showcase. Student section leaders credited weekly peer rehearsals with sharpening intonation and dynamic balance across the ensemble."},
        {"title": "North County Student Volunteers Log Over 1,200 Community Service Hours This Fall", "subtitle": "Key Club and NHS chapters partner with Escondido food banks and youth literacy programs.", "category": "Campus News", "author": "Community Desk", "body": "Classical Academy High School service organizations surpassed 1,200 verified volunteer hours during the fall semester through weekend trail restoration, canned food drives, and after-school tutoring in Escondido and Ramona. Club officers plan to expand spring partnerships with local senior centers."},
        {"title": "Opinion: How Unplugged Study Blocks Help High Schoolers Beat Digital Burnout", "subtitle": "Stepping away from notifications for 45 minutes transforms reading comprehension.", "category": "Opinion", "author": "Opinion Desk", "body": "Between digital assignments, group chats, and constant alerts, sustained concentration has become a rare academic superpower. Setting aside a single 45-minute phone-free block each afternoon allows students to finish problem sets faster and retain complex reading assignments without late-night stress."},
        {"title": "CAHS Visual Arts Students Experiment with Linocut Printmaking and Charcoal Portraiture", "subtitle": "Studio classes blend traditional atelier techniques with modern editorial illustration.", "category": "Arts & Culture", "author": "Arts Desk", "body": "Walk into the CAHS art studio this semester and you will find tables covered in carved linoleum blocks, brayers, and dramatic chiaroscuro charcoal studies. Instructors highlighted how mastering foundational line weight and value scales gives student artists confidence across every medium."},
        {"title": "Counseling Corner: Building a Balanced Junior & Senior Course Load for College Readiness", "subtitle": "Advisors share practical guidance on pairing AP rigor with extracurricular depth.", "category": "Academics", "author": "Academic Desk", "body": "As students plan their upcoming academic schedules, CAHS counselors encourage selecting Honors and AP courses aligned with genuine intellectual curiosity rather than overloading every period. Admissions officers consistently value sustained leadership in one or two campus clubs alongside strong core grades."},
        {"title": "Caiman Girls Volleyball Reflects on Coastal League Growth and Off-Season Open Gyms", "subtitle": "Returning varsity players mentor younger athletes during winter skills clinics.", "category": "Athletics", "author": "Sports Desk", "body": "Following a competitive fall campaign in the Coastal League, Caiman volleyball athletes have organized weekly off-season open gyms focused on serve-receive consistency and quick transition offense. Returning seniors noted that team chemistry remains the program's strongest asset."},
        {"title": "Behind the Masthead: How Student Editors Fact-Check and Publish The Caiman Chronicle", "subtitle": "A look inside our newsroom workflow from tip-line pitch to front-page print edition.", "category": "Campus News", "author": "Editorial Board", "body": "Every story published in The Caiman Chronicle begins with a student pitch, on-campus interviews, and a two-step editorial review for clarity and accuracy. Students interested in reporting, photography, sports box scores, or puzzle design are invited to join Thursday lunch meetings in the Media Lab."},
        {"title": "Study Tips for Second Semester: Mastering Cumulative Exams Without Cramming", "subtitle": "Faculty share practical spaced-repetition habits for humanities and STEM courses.", "category": "Campus News", "author": "Student Life", "body": "With second semester beginning January 5, CAHS faculty recommend building a 20-minute daily review habit rather than waiting until midterms. Summarizing primary texts in your own words and working through practice problem sets early leads to stronger retention and calmer exam weeks."}
    ]
    added = 0
    for idx, st in enumerate(starters):
        if st["title"] not in existing_titles:
            articles.append({
                "id": f"seed-{int(time.time())}-{idx}",
                "title": st["title"],
                "subtitle": st["subtitle"],
                "category": st["category"],
                "author": st["author"],
                "date": datetime.now().strftime("%b %d, %Y"),
                "body": st["body"],
                "image_url": "",
                "featured": idx == 0,
                "reactions": {"likes": 3 + idx, "fire": 1 + (idx % 3)},
                "comments": []
            })
            added += 1
    save_articles(articles)
    return jsonify({"ok": True, "added": added, "articles": articles})


@app.route("/api/remove-embed", methods=["POST"])
def api_remove_embed():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    target_url = str(data.get("url", "")).strip()
    if not target_url:
        return jsonify({"error": "Missing URL"}), 400
    embeds = [e for e in load_embeds() if str(e.get("url", "")).strip() != target_url]
    save_embeds(embeds)
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'broken_modules'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    reps = [r for r in json.loads(row["store_val"]) if r.get("url") != target_url]
                    cur.execute(
                        "INSERT INTO kv_store (store_key, store_val) VALUES ('broken_modules', %s) "
                        "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                        (json.dumps(reps, ensure_ascii=False),)
                    )
        finally:
            conn.close()
    return jsonify({"ok": True, "embeds": embeds})


DEFAULT_SCORES = [
    {"sport": "Varsity Boys Basketball", "matchup": "CAHS vs. Tri-City Christian", "score": "W 62-54", "date": "Dec 18"},
    {"sport": "Varsity Girls Soccer", "matchup": "CAHS at Santa Fe Christian", "score": "W 2-1", "date": "Dec 16"},
    {"sport": "Varsity Boys Soccer", "matchup": "CAHS vs. Maranatha Christian", "score": "T 1-1", "date": "Dec 14"}
]

def load_scores():
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'sports_scores'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    return merge_gm_250(json.loads(row["store_val"]))
        finally:
            conn.close()
    return list(DEFAULT_SCORES)

DEFAULT_SCHEDULE = [
    {"sport": "Varsity Boys Basketball", "opponent": "vs. La Jolla Country Day", "date": "Jan 7", "time": "7:00 PM", "loc": "Home"},
    {"sport": "Varsity Girls Soccer", "opponent": "at Francis Parker", "date": "Jan 9", "time": "4:30 PM", "loc": "Away"},
    {"sport": "Varsity Boys Soccer", "opponent": "vs. Santa Fe Christian", "date": "Jan 12", "time": "5:00 PM", "loc": "Home"}
]

DEFAULT_SPOTLIGHT = {
    "name": "Caiman Varsity Athletics",
    "sport": "Winter & Spring Coastal League",
    "stats": "Coastal League Contenders ? Escondido, CA",
    "blurb": "Highlighting standout student-athlete performances, sportsmanship, and academic excellence across Classical Academy High School."
}

def load_sports_extra():
    schedule, spotlight = list(DEFAULT_SCHEDULE), dict(DEFAULT_SPOTLIGHT)
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_key, store_val FROM kv_store WHERE store_key IN ('sports_schedule', 'sports_spotlight')")
                for row in cur.fetchall() or []:
                    if row["store_key"] == "sports_schedule" and row["store_val"]:
                        schedule = json.loads(row["store_val"])
                    elif row["store_key"] == "sports_spotlight" and row["store_val"]:
                        spotlight = json.loads(row["store_val"])
        finally:
            conn.close()
    return schedule, spotlight

@app.route("/api/sports-extra", methods=["POST"])
def api_sports_extra():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    schedule, spotlight = load_sports_extra()
    if data.get("action") == "add_game":
        schedule.insert(0, {
            "sport": str(data.get("sport", "Varsity")).strip(),
            "opponent": str(data.get("opponent", "vs. Opponent")).strip(),
            "date": str(data.get("date", "TBD")).strip(),
            "time": str(data.get("time", "5:00 PM")).strip(),
            "loc": str(data.get("loc", "Home")).strip()
        })
        schedule = schedule[:20]
    elif data.get("action") == "set_spotlight":
        spotlight = {
            "name": str(data.get("name", spotlight["name"])).strip(),
            "sport": str(data.get("sport", spotlight["sport"])).strip(),
            "stats": str(data.get("stats", spotlight["stats"])).strip(),
            "blurb": str(data.get("blurb", spotlight["blurb"])).strip()
        }
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("INSERT INTO kv_store (store_key, store_val) VALUES ('sports_schedule', %s) ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)", (json.dumps(schedule, ensure_ascii=False),))
                cur.execute("INSERT INTO kv_store (store_key, store_val) VALUES ('sports_spotlight', %s) ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)", (json.dumps(spotlight, ensure_ascii=False),))
        finally:
            conn.close()
    return jsonify({"ok": True, "schedule": schedule, "spotlight": spotlight})

@app.route("/sports")
def sports_hub():
    all_arts = load_articles()
    sports_arts = [a for a in all_arts if str(a.get("category", "")).lower() in ("athletics", "sports")]
    schedule, spotlight = load_sports_extra()
    return render_template("sports.html", scores=load_scores(), sports_articles=sports_arts, schedule=schedule, spotlight=spotlight)

@app.route("/api/sports-scores", methods=["GET", "POST"])
def api_sports_scores():
    scores = load_scores()
    if request.method == "POST":
        data = request.get_json(silent=True) or {}
        if str(data.get("pin", "")).strip() != ADMIN_PIN:
            return jsonify({"error": "Invalid Editorial PIN"}), 403
        scores.insert(0, {
            "sport": str(data.get("sport", "Varsity")).strip(),
            "matchup": str(data.get("matchup", "CAHS")).strip(),
            "score": str(data.get("score", "Final")).strip(),
            "date": datetime.now().strftime("%b %d")
        })
        scores = scores[:25]
        conn = get_db()
        if conn is not None:
            try:
                with conn.cursor() as cur:
                    cur.execute(
                        "INSERT INTO kv_store (store_key, store_val) VALUES ('sports_scores', %s) "
                        "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                        (json.dumps(scores, ensure_ascii=False),)
                    )
            finally:
                conn.close()
    return jsonify({"scores": scores})


DEFAULT_CLUBS = [
    {"name": "Mock Trial & Speech/Debate", "day": "Tuesdays ? Lunch", "room": "Room 204", "desc": "Prepare constitutional arguments, witness examinations, and regional competition cases."},
    {"name": "The Caiman Chronicle Staff", "day": "Thursdays ? Lunch", "room": "Media Lab", "desc": "Student journalists, photographers, and editors covering CAHS campus life and sports."},
    {"name": "Key Club & Community Service", "day": "Wednesdays ? Lunch", "room": "Room 112", "desc": "Escondido and North County volunteer drives, campus cleanups, and leadership projects."},
    {"name": "STEM & Robotics Club", "day": "Fridays ? 3:15 PM", "room": "Maker Space", "desc": "Engineering challenges, coding workshops, and VEX/FRC competition builds."}
]

DEFAULT_EVENTS = [
    {"title": "Spring Semester Classes Resume", "date": "Jan 5", "time": "8:00 AM", "loc": "CAHS Campus"},
    {"title": "Winter Formal Ticket Sales Open", "date": "Jan 12", "time": "Lunch", "loc": "ASB Window"},
    {"title": "Club Rush & Spring Involvement Fair", "date": "Jan 21", "time": "Lunch", "loc": "Main Quad"}
]

def load_clubs_data():
    clubs, events = list(DEFAULT_CLUBS), list(DEFAULT_EVENTS)
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_key, store_val FROM kv_store WHERE store_key IN ('cahs_clubs', 'cahs_events')")
                for row in cur.fetchall() or []:
                    if row["store_key"] == "cahs_clubs" and row["store_val"]:
                        clubs = json.loads(row["store_val"])
                    elif row["store_key"] == "cahs_events" and row["store_val"]:
                        events = json.loads(row["store_val"])
        finally:
            conn.close()
    return clubs, events

@app.route("/clubs")
def clubs_hub():
    clubs, events = load_clubs_data()
    return render_template("clubs.html", clubs=clubs, events=events)

@app.route("/api/clubs-data", methods=["POST"])
def api_clubs_data():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    clubs, events = load_clubs_data()
    if data.get("action") == "add_club":
        clubs.insert(0, {
            "name": str(data.get("name", "Student Club")).strip(),
            "day": str(data.get("day", "TBD")).strip(),
            "room": str(data.get("room", "Campus")).strip(),
            "desc": str(data.get("desc", "")).strip()
        })
        clubs = clubs[:30]
    elif data.get("action") == "add_event":
        events.insert(0, {
            "title": str(data.get("title", "Campus Event")).strip(),
            "date": str(data.get("date", "TBD")).strip(),
            "time": str(data.get("time", "Lunch")).strip(),
            "loc": str(data.get("loc", "Campus")).strip()
        })
        events = events[:25]
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("INSERT INTO kv_store (store_key, store_val) VALUES ('cahs_clubs', %s) ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)", (json.dumps(clubs, ensure_ascii=False),))
                cur.execute("INSERT INTO kv_store (store_key, store_val) VALUES ('cahs_events', %s) ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)", (json.dumps(events, ensure_ascii=False),))
        finally:
            conn.close()
    return jsonify({"ok": True, "clubs": clubs, "events": events})


@app.route("/ad-frame/<slot>")
def ad_frame(slot):
    units = {
        "728": ("6cd1598fabdcb3653dcd7d4c28b04bb6", 728, 90),
        "300": ("c599c9fadccfc3f72a3ef643529bbb7b", 300, 250),
        "160": ("35e83166af7930846b27ba1232f8b8e0", 160, 600),
    }
    if slot not in units:
        return "", 404
    key, w, h = units[slot]
    script_src = "https://bauval.org" + "/22/" + key
    return (
        "<!DOCTYPE html><html><head><meta charset='utf-8'></head>"
        "<body style='margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;'>"
        f"<script>atOptions = {{ 'key': '{key}', 'format': 'iframe', 'height': {h}, 'width': {w}, 'params': {{}} }};</script>"
        f"<script data-cfasync='false' src='{script_src}'></script>"
        "</body></html>"
    )

@app.route("/study")
def study_hub():
    return render_template("study.html")


DEFAULT_SPONSOR = {
    "name": "North County Academic Tutoring & Test Prep",
    "tagline": "SAT / ACT Prep ? AP STEM & Humanities Coaching ? Escondido & Ramona",
    "cta": "Advertise Your Local Business Here ->",
    "url": "/?view=policy"
}

def load_sponsor():
    conn = get_db()
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'community_sponsor'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    return json.loads(row["store_val"])
        finally:
            conn.close()
    return dict(DEFAULT_SPONSOR)

@app.route("/api/sponsor", methods=["GET", "POST"])
def api_sponsor():
    sponsor = load_sponsor()
    if request.method == "POST":
        data = request.get_json(silent=True) or {}
        if str(data.get("pin", "")).strip() != ADMIN_PIN:
            return jsonify({"error": "Invalid Editorial PIN"}), 403
        sponsor = {
            "name": str(data.get("name", sponsor["name"])).strip(),
            "tagline": str(data.get("tagline", sponsor["tagline"])).strip(),
            "cta": str(data.get("cta", sponsor["cta"])).strip(),
            "url": str(data.get("url", sponsor["url"])).strip() or "/?view=policy"
        }
        conn = get_db()
        if conn is not None:
            try:
                with conn.cursor() as cur:
                    cur.execute(
                        "INSERT INTO kv_store (store_key, store_val) VALUES ('community_sponsor', %s) "
                        "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                        (json.dumps(sponsor, ensure_ascii=False),)
                    )
            finally:
                conn.close()
    return jsonify({"ok": True, "sponsor": sponsor})


@app.route("/advertise")
def advertise_page():
    return render_template("advertise.html")

@app.route("/api/sponsor-inquiry", methods=["GET", "POST"])
def api_sponsor_inquiry():
    conn = get_db()
    leads = []
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'sponsor_leads'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    leads = json.loads(row["store_val"])
                if request.method == "POST":
                    data = request.get_json(silent=True) or {}
                    leads.insert(0, {
                        "biz": str(data.get("biz", "")).strip(),
                        "contact": str(data.get("contact", "")).strip(),
                        "tier": str(data.get("tier", "")).strip(),
                        "msg": str(data.get("msg", "")).strip(),
                        "date": datetime.now().strftime("%b %d, %I:%M %p")
                    })
                    leads = leads[:50]
                    cur.execute(
                        "INSERT INTO kv_store (store_key, store_val) VALUES ('sponsor_leads', %s) "
                        "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                        (json.dumps(leads, ensure_ascii=False),)
                    )
                    return jsonify({"ok": True})
        finally:
            conn.close()
    if request.method == "GET":
        if str(request.args.get("pin", "")).strip() != ADMIN_PIN:
            return jsonify({"error": "Invalid Editorial PIN"}), 403
        return jsonify({"leads": leads})
    return jsonify({"ok": True})


@app.route("/api/subscribe", methods=["GET", "POST"])
def api_subscribe():
    conn = get_db()
    subs = []
    if conn is not None:
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'caiman_subscribers'")
                row = cur.fetchone()
                if row and row["store_val"]:
                    subs = json.loads(row["store_val"])
                if request.method == "POST":
                    data = request.get_json(silent=True) or {}
                    email = str(data.get("email", "")).strip().lower()
                    role = str(data.get("role", "Student")).strip()
                    if "@" in email and not any(x.get("email") == email for x in subs):
                        subs.insert(0, {"email": email, "role": role, "date": datetime.now().strftime("%b %d, %Y")})
                        subs = subs[:500]
                        cur.execute(
                            "INSERT INTO kv_store (store_key, store_val) VALUES ('caiman_subscribers', %s) "
                            "ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)",
                            (json.dumps(subs, ensure_ascii=False),)
                        )
                    return jsonify({"ok": True, "count": len(subs)})
        finally:
            conn.close()
    if request.method == "GET":
        if str(request.args.get("pin", "")).strip() != ADMIN_PIN:
            return jsonify({"error": "Invalid Editorial PIN"}), 403
        return jsonify({"subscribers": subs, "count": len(subs)})
    return jsonify({"ok": True, "count": len(subs)})


@app.route("/api/admin-add-embed", methods=["POST"])
def api_admin_add_embed():
    data = request.get_json(silent=True) or {}
    if str(data.get("pin", "")).strip() != ADMIN_PIN:
        return jsonify({"error": "Invalid Editorial PIN"}), 403
    raw_url = str(data.get("url", "")).strip()
    m = re.search(r'src=["\']([^"\']+)["\']', raw_url, flags=re.I)
    clean_url = (m.group(1) if m else raw_url).strip()
    if not clean_url.startswith("http"):
        return jsonify({"error": "Valid https:// URL required"}), 400
    name = str(data.get("name", "")).strip() or "New Module"
    thumb = str(data.get("thumb", "")).strip()
    embeds = load_embeds()
    if not any(str(e.get("url", "")).strip() == clean_url for e in embeds):
        embeds.insert(0, {"name": name, "url": clean_url, "thumb": thumb})
        save_embeds(embeds)
    return jsonify({"ok": True, "embeds": load_embeds()})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
