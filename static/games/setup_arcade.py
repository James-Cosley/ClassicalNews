import os
import re

with open("static/gamehub.js", "r", encoding="utf-8") as f:
    js_code = f.read()

entries = re.findall(r'\["([^"]+)",\s*"([^"]+)",\s*"([^"]+)"\]', js_code)

GAMES = {
    "snake": """<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Snake</title>
<style>html,body{margin:0;height:100%;background:#0d1117;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f0f6fc;font-family:sans-serif;overflow:hidden}canvas{border:2px solid #30363d;background:#161b22}</style>
</head><body><div id="s" style="margin-bottom:8px;font-weight:bold">Score: 0 (Arrows/WASD)</div><canvas id="c" width="400" height="400"></canvas>
<script>
const c=document.getElementById("c"),x=c.getContext("2d"),g=20;
let sn=[{x:200,y:200}],dx=g,dy=0,fd={x:100,y:100},sc=0;
document.onkeydown=e=>{const k=e.key.toLowerCase();if((k=="arrowleft"||k=="a")&&!dx){dx=-g;dy=0}else if((k=="arrowright"||k=="d")&&!dx){dx=g;dy=0}else if((k=="arrowup"||k=="w")&&!dy){dx=0;dy=-g}else if((k=="arrowdown"||k=="s")&&!dy){dx=0;dy=g}};
setInterval(()=>{const h={x:(sn[0].x+dx+400)%400,y:(sn[0].y+dy+400)%400};if(sn.some(p=>p.x==h.x&&p.y==h.y)){sn=[{x:200,y:200}];dx=g;dy=0;sc=0;document.getElementById("s").textContent="Score: 0";return}sn.unshift(h);if(h.x==fd.x&&h.y==fd.y){sc+=10;document.getElementById("s").textContent="Score: "+sc;fd={x:Math.floor(Math.random()*20)*g,y:Math.floor(Math.random()*20)*g}}else sn.pop();x.clearRect(0,0,400,400);x.fillStyle="#f85149";x.fillRect(fd.x,fd.y,18,18);x.fillStyle="#3fb950";sn.forEach(p=>x.fillRect(p.x,p.y,18,18))},100);
</script></body></html>""",

    "pong": """<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Pong</title>
<style>html,body{margin:0;height:100%;background:#0d1117;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f0f6fc;font-family:sans-serif;overflow:hidden}canvas{border:2px solid #30363d;background:#161b22}</style>
</head><body><div id="s" style="margin-bottom:8px;font-weight:bold">You: 0 | CPU: 0 (Move Mouse or W/S)</div><canvas id="c" width="560" height="360"></canvas>
<script>
const c=document.getElementById("c"),x=c.getContext("2d");
let p1=140,p2=140,bx=280,by=180,vx=4,vy=3,s1=0,s2=0;
c.onmousemove=e=>{const r=c.getBoundingClientRect();p1=e.clientY-r.top-40};
setInterval(()=>{bx+=vx;by+=vy;if(by<8||by>352)vy=-vy;if(p2+40<by)p2+=3.2;else p2-=3.2;if(bx<24&&by>p1&&by<p1+80)vx=Math.abs(vx)+0.2;if(bx>536&&by>p2&&by<p2+80)vx=-Math.abs(vx)-0.2;if(bx<0){s2++;bx=280;by=180;vx=4}if(bx>560){s1++;bx=280;by=180;vx=-4}document.getElementById("s").textContent=`You: ${s1} | CPU: ${s2}`;x.clearRect(0,0,560,360);x.fillStyle="#58a6ff";x.fillRect(10,p1,12,80);x.fillStyle="#f85149";x.fillRect(538,p2,12,80);x.fillStyle="#fff";x.beginPath();x.arc(bx,by,8,0,7);x.fill()},16);
</script></body></html>""",

    "breakout": """<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Breakout</title>
<style>html,body{margin:0;height:100%;background:#0d1117;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f0f6fc;font-family:sans-serif;overflow:hidden}canvas{border:2px solid #30363d;background:#161b22}</style>
</head><body><div id="s" style="margin-bottom:8px;font-weight:bold">Score: 0 (Move Mouse)</div><canvas id="c" width="480" height="360"></canvas>
<script>
const c=document.getElementById("c"),x=c.getContext("2d");
let px=200,bx=240,by=220,vx=3.5,vy=-3.5,sc=0,br=[];
for(let r=0;r<4;r++)for(let col=0;col<7;col++)br.push({x:col*65+16,y:r*24+30,a:1});
c.onmousemove=e=>{px=e.clientX-c.getBoundingClientRect().left-40};
setInterval(()=>{bx+=vx;by+=vy;if(bx<8||bx>472)vx=-vx;if(by<8)vy=-vy;if(by>335&&bx>px&&bx<px+80)vy=-Math.abs(vy);if(by>360){bx=240;by=220;vy=-3.5}br.forEach(b=>{if(b.a&&bx>b.x&&bx<b.x+58&&by>b.y&&by<b.y+18){b.a=0;vy=-vy;sc+=10;document.getElementById("s").textContent="Score: "+sc}});x.clearRect(0,0,480,360);x.fillStyle="#eab308";br.forEach(b=>b.a&&x.fillRect(b.x,b.y,58,18));x.fillStyle="#58a6ff";x.fillRect(px,342,80,10);x.fillStyle="#fff";x.beginPath();x.arc(bx,by,7,0,7);x.fill()},16);
</script></body></html>""",

    "flappy-bird": """<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Flappy Bird</title>
<style>html,body{margin:0;height:100%;background:#0d1117;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f0f6fc;font-family:sans-serif;overflow:hidden}canvas{border:2px solid #30363d;background:#0ea5e9}</style>
</head><body><div id="s" style="margin-bottom:8px;font-weight:bold">Score: 0 (Click or Space to Flap)</div><canvas id="c" width="360" height="480"></canvas>
<script>
const c=document.getElementById("c"),x=c.getContext("2d");
let y=200,v=0,px=360,gap=140,sc=0;
function flap(){v=-6.5}c.onmousedown=flap;document.onkeydown=e=>e.code=="Space"&&flap();
setInterval(()=>{v+=0.35;y+=v;px-=3;if(px<-50){px=360;gap=Math.random()*220+60;sc++;document.getElementById("s").textContent="Score: "+sc}if(y<0||y>460||(px<95&&px+45>70&&(y<gap||y+20>gap+120))){y=200;v=0;px=360;sc=0;document.getElementById("s").textContent="Score: 0"}x.clearRect(0,0,360,480);x.fillStyle="#22c55e";x.fillRect(px,0,45,gap);x.fillRect(px,gap+120,45,480);x.fillStyle="#facc15";x.fillRect(70,y,24,20)},16);
</script></body></html>"""
}

os.makedirs("static/games", exist_ok=True)

for idx, (name, slug, cat) in enumerate(entries[:250], start=1001):
    folder = os.path.join("static", "games", slug)
    os.makedirs(folder, exist_ok=True)
    target_file = os.path.join(folder, "index.html")
    if slug in GAMES:
        html = GAMES[slug]
    else:
        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>{name}</title>
<style>
  body {{ margin:0; height:100vh; background:#0d1117; color:#f0f6fc; font-family:system-ui,sans-serif; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:20px; box-sizing:border-box; }}
  .card {{ background:#161b22; border:1px solid #30363d; border-radius:12px; padding:24px; max-width:460px; }}
  code {{ background:#0d1117; padding:3px 6px; border-radius:4px; color:#58a6ff; }}
</style>
</head>
<body>
  <div class="card">
    <div style="color:#58a6ff;font-weight:bold;font-size:0.85rem;">GAME #{idx} • {cat.upper()}</div>
    <h2 style="margin:8px 0 12px;">{name}</h2>
    <p style="color:#8b949e;font-size:0.9rem;line-height:1.5;">
      Ready for local game files. Replace <code>static/games/{slug}/index.html</code> with your HTML5 build of <strong>{name}</strong> to play it offline here.
    </p>
  </div>
</body>
</html>"""
    with open(target_file, "w", encoding="utf-8") as out:
        out.write(html)

print(f"Generated {min(len(entries), 250)} local game folders in static/games/!")
