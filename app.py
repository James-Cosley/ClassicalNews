from datetime import datetime
from functools import wraps
import os
import sqlite3
from flask import Flask, flash, redirect, render_template, request, session, url_for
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
