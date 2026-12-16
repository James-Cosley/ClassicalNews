import json
import os
import urllib.parse
import urllib.request
import uuid
from datetime import datetime
import pymysql
from flask import Flask, Response, jsonify, render_template, request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ADMIN_PIN = os.environ.get("ADMIN_PIN", "1234")

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)
app.secret_key = os.environ.get("SECRET_KEY", "newspaper-secret-key-change-me")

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
            "Welcome to the Socratic seminar, a cornerstone of classical education that places inquiry at the center of learning. Named after the ancient Greek philosopher Socrates—who taught by asking probing questions rather than delivering speeches—the seminar format challenges students to wrestle with complex ethical, historical, and literary dilemmas together.\n\n"
            "Unlike a traditional debate where the goal is simply to 'win' an argument against an opponent, a Socratic seminar is a collaborative search for deeper understanding. Before stepping into the circle, students spend days reading primary sources closely, highlighting key passages, and drafting their own interpretive questions. Once the discussion begins, the teacher steps back to observe while students take ownership of the conversation. A single question—such as whether civic duty ever outweighs personal conscience in Sophocles' Antigone—can spark forty minutes of nuanced analysis, with students citing specific lines to support or refine one another's points.\n\n"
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
            "Over the past several years, interest in hands-on technical electives has grown steadily among Caimans. Rather than treating science and mathematics as abstract subjects confined to worksheets, project-based STEM units ask students to apply physics, algebra, and logic directly to working builds. In introductory coding classes, students learn how algorithms break down complex tasks into clean, repeatable steps—building everything from interactive data visualizers to browser-based tools. In hardware and robotics tracks, teams design custom chassis, calibrate ultrasonic and infrared sensors, and iterate through dozens of test runs when a mechanism fails to behave as predicted.\n\n"
            "Failure, instructors emphasize, is an essential part of the engineering loop. When a bridge truss buckles under load testing or a line of code throws an unexpected syntax error, students are encouraged to document what went wrong, isolate the variable, and engineer a stronger revision. That iterative mindset mirrors real software and hardware engineering teams, where testing and debugging take up far more time than initial drafting.\n\n"
            "Students also bring those technical skills into extracurricular competitions and campus projects. From coding custom web applications for student organizations to competing in regional robotics challenges against schools across San Diego County, CAHS tech students are proving that high schoolers can build legitimate, functional systems when given the right tools and mentorship.\n\n"
            "As computing and engineering continue to reshape every career field—from medicine and environmental science to digital media—early fluency in coding and systems thinking gives students a major head start. Whether a student plans to major in computer science or simply wants to understand how the technology in their pocket works under the hood, the campus STEM labs have become one of the most dynamic spaces on campus."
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
            "Because the school's hybrid schedule includes dedicated independent study blocks, students have the freedom to pursue creative passions and community leadership without sacrificing academic focus—provided they stay organized. Student leaders say the secret is treating independent days with the same structure as studio days.\n\n"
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
            "Competing at the varsity and junior varsity levels demands serious discipline. Student-athletes must balance tournament travel and daily conditioning with rigorous classical coursework—often completing reading annotations on bus rides or organizing study groups before practice. Rather than hurting their grades, many athletes say sports actually sharpen their academic focus by forcing them to use every spare study block efficiently.\n\n"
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
            "National headlines rarely capture what is actually happening inside our own hallways—the late-afternoon robotics test that finally worked, the freshman stepping onto a stage for their first monologue, the cross-country team grinding through mile repeats, or the debates unfolding inside a Tuesday humanities seminar. If student writers do not document those moments, they go unrecorded.\n\n"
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
    {"name": "Among Us Online", "url": "https://amongus-online.net/game/amongus", "thumb": "https://amongus-online.net/favicon.ico"},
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
                for idx, a in enumerate(reversed(DEFAULT_ARTICLES)):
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
                f"https://gamemonetize.com/feed.php?format=0&num=40&type=html5&name={urllib.parse.quote(keyword)}"
            )
        )
    results.extend(fetch_feed_query(f"https://gamemonetize.com/feed.php?format=0&num={limit}&type=html5"))
    for cat in ("Action", "Racing", "Shooting", "Arcade", "Sports"):
        results.extend(
            fetch_feed_query(f"https://gamemonetize.com/feed.php?format=0&num=200&type=html5&category={cat}")
        )
    return results


def build_initial_embeds():
    embeds = list(BASE_EMBEDS)
    seen_urls = {e["url"] for e in embeds}
    for game in fetch_ad_eligible_games(1000):
        if game["url"] not in seen_urls:
            embeds.append(game)
            seen_urls.add(game["url"])
        if len(embeds) >= 1050:
            break
    return embeds


def load_articles():
    conn = get_db()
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
        conn.close()


def load_poll():
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'poll'")
            row = cur.fetchone()
            if not row:
                save_poll(DEFAULT_POLL)
                return dict(DEFAULT_POLL)
            return json.loads(row["store_val"])
    finally:
        conn.close()


def save_poll(poll):
    conn = get_db()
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
        conn.close()


def load_embeds():
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT store_val FROM kv_store WHERE store_key = 'embeds'")
            row = cur.fetchone()
            if not row:
                initial = build_initial_embeds()
                save_embeds(initial)
                return initial
            data = json.loads(row["store_val"])
            if isinstance(data, list) and len(data) < 900:
                seen_urls = {e["url"] for e in data}
                for pinned in BASE_EMBEDS:
                    if pinned["url"] not in seen_urls:
                        data.insert(0, pinned)
                        seen_urls.add(pinned["url"])
                for game in fetch_ad_eligible_games(1000):
                    if game["url"] not in seen_urls:
                        data.append(game)
                        seen_urls.add(game["url"])
                    if len(data) >= 1050:
                        break
                save_embeds(data)
            return data
    finally:
        conn.close()


def save_embeds(embeds):
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO kv_store (store_key, store_val) VALUES ('embeds', %s)
                ON DUPLICATE KEY UPDATE store_val = VALUES(store_val)
                """,
                (json.dumps(embeds, ensure_ascii=False),),
            )
    finally:
        conn.close()


try:
    init_db()
except Exception as e:
    print("Database init warning:", e)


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
    category = data.get("category", "Campus News").strip() or "Campus News"
    author = data.get("author", "Staff Writer").strip() or "Staff Writer"
    body = data.get("body", "").strip()
    featured = bool(data.get("featured") in (True, "on", "true"))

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
    try:
        with conn.cursor() as cur:
            if featured:
                cur.execute("UPDATE articles SET featured = FALSE")
            cur.execute(
                """
                INSERT INTO articles (id, title, subtitle, category, author, date, featured, reactions, body, comments)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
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
        conn.close()

    return jsonify({"article": new_article, "articles": load_articles()})


@app.route("/api/article/<article_id>/react", methods=["POST"])
def api_react_article(article_id):
    data = request.get_json(silent=True) or {}
    kind = data.get("kind", "likes")
    conn = get_db()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT reactions FROM articles WHERE id = %s", (article_id,))
            row = cur.fetchone()
            if row:
                reactions = json.loads(row["reactions"]) if isinstance(row["reactions"], str) else (row["reactions"] or {"likes": 0, "fire": 0})
                if kind in reactions:
                    reactions[kind] += 1
                    cur.execute("UPDATE articles SET reactions = %s WHERE id = %s", (json.dumps(reactions), article_id))
    finally:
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
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT comments FROM articles WHERE id = %s", (article_id,))
            row = cur.fetchone()
            if row:
                comments = json.loads(row["comments"]) if isinstance(row["comments"], str) else (row["comments"] or [])
                comments.append(
                    {
                        "author": author,
                        "text": text,
                        "date": datetime.now().strftime("%b %d, %Y %I:%M %p"),
                    }
                )
                cur.execute("UPDATE articles SET comments = %s WHERE id = %s", (json.dumps(comments), article_id))
    finally:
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
    try:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM articles WHERE id = %s", (article_id,))
    finally:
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


@app.route("/robots.txt")
def robots_txt():
    content = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /api/\n"
        "Sitemap: https://www.cahsnews.com/sitemap.xml\n"
    )
    return Response(content, mimetype="text/plain")


@app.route("/sitemap.xml")
def sitemap_xml():
    today_iso = datetime.now().strftime("%Y-%m-%d")
    xml_content = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.cahsnews.com/</loc>
    <lastmod>{today_iso}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>"""
    return Response(xml_content, mimetype="application/xml")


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
        content = "google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n"
    return Response(content, mimetype="text/plain")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
