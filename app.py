import os
from flask import Flask, render_template, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)
app.secret_key = os.environ.get("SECRET_KEY", "local-arcade-secret-key")
app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/arcade")
def arcade():
    return render_template("arcade.html")


@app.route("/static/games/<slug>/index.html")
def serve_game(slug):
    game_dir = os.path.join(BASE_DIR, "static", "games", slug)
    index_path = os.path.join(game_dir, "index.html")
    if os.path.isfile(index_path):
        return send_from_directory(game_dir, "index.html")

    return f"""<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>{slug}</title>
<style>
  body {{ margin:0; height:100vh; background:#0d1117; color:#f0f6fc; font-family:system-ui,sans-serif;
         display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:20px; }}
  code {{ background:#161b22; padding:4px 8px; border-radius:4px; color:#58a6ff; }}
</style>
</head>
<body>
  <h2>{slug}</h2>
  <p style="color:#8b949e;max-width:440px;">
    Folder not generated yet. Run <code>python setup_arcade.py</code> or place your game at
    <code>static/games/{slug}/index.html</code>.
  </p>
</body>
</html>"""


if __name__ == "__main__":
    app.run(debug=True)
