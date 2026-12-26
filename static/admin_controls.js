/* Caiman /admin Controls - Part 1 */
(function() {
    function lockBeacon() {
        try {
            if (navigator.sendBeacon) navigator.sendBeacon("/api/lock-admin");
            else fetch("/api/lock-admin", { method: "POST", keepalive: true }).catch(function() {});
        } catch (e) {}
    }
    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === "hidden") lockBeacon();
    });
    window.addEventListener("pagehide", lockBeacon);

    let lastEnter = 0;
    document.addEventListener("keydown", function(e) {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
        if (e.key === "`" || e.key === "~") {
            e.preventDefault();
            lockBeacon();
            window.location.href = "/";
        } else if (e.key === "Enter" && tag !== "input" && tag !== "textarea") {
            const now = Date.now();
            if (now - lastEnter < 1000) {
                lastEnter = 0;
                lockBeacon();
                window.location.href = "/";
            } else {
                lastEnter = now;
            }
        }
    }, true);

    window.adminMuted = true;
    window.toggleAdminMute = function() {
        window.adminMuted = !window.adminMuted;
        const btn = document.getElementById("mute-toggle-btn");
        if (btn) btn.textContent = window.adminMuted ? "Unmute Audio (Muted)" : "Mute Audio";
        const f = document.getElementById("game-frame");
        if (f) {
            f.setAttribute("allow", window.adminMuted ? "fullscreen; gamepad" : "autoplay; fullscreen; gamepad");
            if (f.src && f.src !== "about:blank") f.src = f.src;
        }
    };

    let dimmed = false;
    window.toggleDimLights = function() {
        dimmed = !dimmed;
        const btn = document.getElementById("dim-lights-btn");
        if (btn) btn.textContent = dimmed ? "Lights On" : "Dim Lights";
        document.body.style.backgroundColor = dimmed ? "#05070a" : "";
        ["games-lobby", "admin-collections-bar", "admin-ad-728", "admin-ad-300"].forEach(function(id) {
            const el = document.getElementById(id);
            if (el) el.style.opacity = dimmed ? "0.2" : "1";
        });
    };

    let splitOn = false;
    window.toggleSplitScreen = function() {
        const box = document.getElementById("game-box");
        const f1 = document.getElementById("game-frame");
        const btn = document.getElementById("split-screen-btn");
        if (!box || !f1) return;
        splitOn = !splitOn;
        if (btn) btn.textContent = splitOn ? "Single Screen" : "Split Screen";
        let f2 = document.getElementById("game-frame-2");
        if (splitOn) {
            box.style.display = "flex";
            box.style.gap = "8px";
            f1.style.width = "50%";
            if (!f2) {
                f2 = document.createElement("iframe");
                f2.id = "game-frame-2";
                f2.setAttribute("allow", "fullscreen; gamepad");
                f2.style.cssText = "width:50%;height:100%;border:0;border-left:2px solid var(--border);background:#000;";
                box.appendChild(f2);
            }
            f2.style.display = "block";
            if ((!f2.src || f2.src === "about:blank") && typeof embeds !== "undefined" && embeds.length) {
                const ext = embeds.filter(e => !String(e.url || "").startsWith("lab://"));
                const pool = ext.length ? ext : embeds;
                f2.src = pool[Math.floor(Math.random() * pool.length)].url;
            }
        } else {
            box.style.display = "";
            box.style.gap = "";
            f1.style.width = "100%";
            if (f2) { f2.src = "about:blank"; f2.style.display = "none"; }
        }
    };

    let pipActive = false;
    window.togglePipPlayer = function() {
        const panel = document.getElementById("game-player-panel");
        const lobby = document.getElementById("games-lobby");
        const btn = document.getElementById("pip-toggle-btn");
        if (!panel) return;
        pipActive = !pipActive;
        if (pipActive) {
            panel.classList.add("pip-floating");
            panel.style.display = "flex";
            if (lobby) lobby.style.display = "grid";
            if (btn) btn.textContent = "Dock Player";
        } else {
            panel.classList.remove("pip-floating");
            panel.style.display = "flex";
            if (lobby) lobby.style.display = "none";
            if (btn) btn.textContent = "Float Mini-Viewer";
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const ZOOM_MODES = ["Standard", "Compact", "Large"];
    let zoomIdx = Number(localStorage.getItem("cahs_grid_zoom_idx") || "0") % ZOOM_MODES.length;
    function applyGridZoom() {
        const lobby = document.getElementById("games-lobby");
        const btn = document.getElementById("grid-zoom-btn");
        const mode = ZOOM_MODES[zoomIdx];
        if (btn) btn.textContent = "Grid: " + mode;
        if (!lobby) return;
        lobby.classList.remove("grid-compact", "grid-large");
        if (mode === "Compact") lobby.classList.add("grid-compact");
        else if (mode === "Large") lobby.classList.add("grid-large");
    }
    window.cycleGridZoom = function() {
        zoomIdx = (zoomIdx + 1) % ZOOM_MODES.length;
        localStorage.setItem("cahs_grid_zoom_idx", String(zoomIdx));
        applyGridZoom();
    };
    applyGridZoom();

    window.launchRandomModule = function() {
        if (typeof embeds !== "undefined" && embeds.length && typeof loadEmbed === "function") {
            loadEmbed(Math.floor(Math.random() * embeds.length));
            return;
        }
        const cards = Array.from(document.querySelectorAll("#games-lobby .game-card"));
        if (cards.length) cards[Math.floor(Math.random() * cards.length)].click();
    };

    window.reportBrokenModule = async function() {
        const f = document.getElementById("game-frame");
        const url = f ? f.getAttribute("src") : "";
        if (!url || url === "about:blank") { alert("Open a module first before flagging it."); return; }
        await fetch("/api/report-broken", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: url })
        }).catch(function() {});
        alert("Flagged! Loading next item...");
        const nb = document.getElementById("next-btn");
        if (nb) nb.click();
    };

    window.reviewFlaggedModules = async function() {
        const pin = prompt("Enter Editorial PIN to review flagged items:");
        if (!pin) return;
        const res = await fetch("/api/report-broken");
        const d = await res.json();
        const list = d.reports || [];
        if (!list.length) { alert("No broken items flagged right now!"); return; }
        if (!confirm("Flagged (" + list.length + " total):\n" + list[0].url + "\n\nClick OK to remove it.")) return;
        const rm = await fetch("/api/remove-embed", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: pin.trim(), url: list[0].url })
        });
        const rmd = await rm.json();
        if (!rm.ok) { alert(rmd.error || "Invalid PIN"); return; }
        if (Array.isArray(rmd.embeds)) {
            embeds = rmd.embeds;
            if (typeof renderGamesLobby === "function") renderGamesLobby();
        }
        alert("Removed!");
    };

    window.openAddModulePinModal = async function() {
        const pin = prompt("Enter Editorial PIN to add a module:");
        if (!pin) return;
        const rawUrl = prompt("Paste module embed URL (https://...):");
        if (!rawUrl || !rawUrl.trim().startsWith("http")) { alert("Valid https:// URL required."); return; }
        const name = prompt("Module title:", "New Module") || "New Module";
        const thumb = prompt("Thumbnail image URL (optional):", "") || "";
        const res = await fetch("/api/admin-add-embed", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: pin.trim(), name: name.trim(), url: rawUrl.trim(), thumb: thumb.trim() })
        });
        const d = await res.json();
        if (!res.ok) { alert(d.error || "Invalid PIN"); return; }
        if (Array.isArray(d.embeds)) {
            embeds = d.embeds;
            if (typeof renderGamesLobby === "function") renderGamesLobby();
        }
        alert("Module added!");
    };

    const FOLDERS_KEY = "cahs_custom_folders_v1";
    let activeFolder = "";
    function getFolders() {
        try { return JSON.parse(localStorage.getItem(FOLDERS_KEY) || "{}"); } catch (e) { return {}; }
    }
    function saveFolders(obj) { localStorage.setItem(FOLDERS_KEY, JSON.stringify(obj)); }

    function renderFolderTabs() {
        const bar = document.getElementById("custom-folder-tabs");
        if (!bar) return;
        const folders = getFolders();
        const names = Object.keys(folders);
        let h = '<span class="meta" style="font-weight:700;">FOLDERS:</span>' +
            '<button type="button" class="btn ' + (!activeFolder ? 'active-cat' : '') + '" onclick="selectCustomFolder(\'\')">Default Servers</button>';
        names.forEach(function(fn) {
            const count = (folders[fn] || []).length;
            h += '<button type="button" class="btn ' + (activeFolder === fn ? 'active-cat' : '') + '" onclick="selectCustomFolder(\'' + fn.replace(/'/g, "") + '\')">' + fn + ' (' + count + ')</button>';
        });
        bar.innerHTML = h;
    }

    window.createCustomFolder = function() {
        const name = prompt("New folder name (e.g., Top Picks, Chill, Two Player):");
        if (!name || !name.trim()) return;
        const clean = name.trim();
        const folders = getFolders();
        if (!folders[clean]) folders[clean] = [];
        saveFolders(folders);
        activeFolder = clean;
        renderFolderTabs();
        if (typeof renderGamesLobby === "function") renderGamesLobby();
    };

    window.selectCustomFolder = function(name) {
        activeFolder = name;
        renderFolderTabs();
        if (typeof renderGamesLobby === "function") renderGamesLobby();
    };

    if (typeof window.getFilteredGames === "function") {
        const origFilter = window.getFilteredGames;
        window.getFilteredGames = function() {
            const base = origFilter();
            if (!activeFolder) return base;
            const urls = new Set((getFolders()[activeFolder] || []));
            return (typeof embeds !== "undefined" ? embeds : [])
                .map((item, idx) => ({ item, idx }))
                .filter(({ item }) => urls.has(item.url));
        };
    }
    renderFolderTabs();

    const QUEUE_KEY = "cahs_play_queue_v1";
    function getQueue() {
        try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]"); } catch (e) { return []; }
    }
    function saveQueue(arr) { localStorage.setItem(QUEUE_KEY, JSON.stringify(arr)); renderQueueStrip(); }

    function renderQueueStrip() {
        const strip = document.getElementById("play-queue-strip");
        const cntEl = document.getElementById("queue-count");
        const q = getQueue();
        if (cntEl) cntEl.textContent = String(q.length);
        if (!strip) return;
        if (!q.length) { strip.style.display = "none"; strip.innerHTML = ""; return; }
        strip.style.display = "flex";
        strip.innerHTML = q.map(function(item, i) {
            return '<div style="position:relative;flex-shrink:0;">' +
                '<img src="' + (item.thumb || "") + '" alt="" onclick="launchQueuedIndex(' + i + ')" style="width:84px;height:56px;object-fit:cover;border-radius:4px;border:1px solid var(--border);cursor:pointer;">' +
                '<span style="position:absolute;bottom:2px;left:2px;background:rgba(0,0,0,0.75);color:#fff;font-size:0.65rem;padding:1px 4px;border-radius:2px;">#' + (i + 1) + '</span></div>';
        }).join("");
    }

    window.launchQueuedIndex = function(i) {
        const q = getQueue();
        if (!q[i] || typeof embeds === "undefined") return;
        const idx = embeds.findIndex(e => e.url === q[i].url);
        if (idx >= 0 && typeof loadEmbed === "function") loadEmbed(idx);
    };

    window.playNextInQueue = function() {
        const q = getQueue();
        if (!q.length) { alert("Queue is empty! Right-click any thumbnail to add it to your Up Next queue."); return; }
        const nextItem = q.shift();
        saveQueue(q);
        if (typeof embeds !== "undefined") {
            const idx = embeds.findIndex(e => e.url === nextItem.url);
            if (idx >= 0 && typeof loadEmbed === "function") loadEmbed(idx);
        }
    };

    window.clearPlayQueue = function() { saveQueue([]); };

    const lobby = document.getElementById("games-lobby");
    if (lobby) {
        lobby.addEventListener("contextmenu", function(e) {
            const card = e.target.closest(".game-card");
            if (!card) return;
            e.preventDefault();
            const img = card.querySelector("img");
            const thumb = img ? img.getAttribute("src") : "";
            const match = (typeof embeds !== "undefined" ? embeds : []).find(it => it.thumb === thumb);
            if (!match) return;
            const q = getQueue();
            q.push({ url: match.url, thumb: match.thumb || "" });
            saveQueue(q);
        });
    }
    renderQueueStrip();

    window.populateLeftThumbRail = function() {
        const lr = document.getElementById("admin-left-rail");
        if (!lr || typeof embeds === "undefined" || !Array.isArray(embeds)) return;
        const pool = embeds.map((item, idx) => ({ item, idx })).filter(x => x.item && x.item.thumb);
        const picks = pool.sort(() => Math.random() - 0.5).slice(0, 14);
        lr.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
            '<span class="meta" style="font-size:0.68rem;font-weight:700;">MORE</span>' +
            '<button type="button" class="btn" style="padding:1px 6px;font-size:0.72rem;" onclick="populateLeftThumbRail()">?</button></div>' +
            picks.map(x => '<img class="rail-mini-thumb" src="' + x.item.thumb + '" alt="" loading="lazy" onclick="loadEmbed(' + x.idx + ')">').join("");
    };
    window.populateLeftThumbRail();

    const t0 = Date.now();
    setInterval(function() {
        const el = document.getElementById("admin-session-timer");
        if (!el) return;
        const s = Math.floor((Date.now() - t0) / 1000);
        el.textContent = "Session: " + String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    }, 1000);
})();


window.cloakTab = function() {
    document.title = "Google Docs - Essay Draft";
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
        link = document.createElement("link");
        link.rel = "shortcut icon";
        document.head.appendChild(link);
    }
    link.href = "https://gstatic.com";
    alert("Tab cloaked as Google Docs!");
};

window.openBlankLauncher = function() {
    const win = window.open("about:blank", "_blank");
    if (!win) { alert("Allow pop-ups to open about:blank!"); return; }
    win.document.write("<!DOCTYPE html><html><head><title>Classes</title></head><body style='margin:0;overflow:hidden;'><iframe src='" + window.location.href + "' style='width:100vw;height:100vh;border:0;'></iframe></body></html>");
    win.document.close();
};

window.openCurrentInTab = function() {
    const f = document.getElementById("game-frame");
    const url = f ? f.getAttribute("src") : "";
    if (!url || url === "about:blank") { alert("Open a module first!"); return; }
    window.open(url, "_blank", "noopener,noreferrer");
};

window.cycleNextServer = function() {
    const next = (typeof activeServer === "number" && activeServer >= 1 && activeServer < 4) ? activeServer + 1 : 1;
    if (typeof setServer === "function") setServer(next);
};


setInterval(function() {
    if (document.visibilityState !== "visible") return;
    document.querySelectorAll("iframe[src*='/ad-frame/']").forEach(function(ifr) {
        const rect = ifr.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight) {
            const base = ifr.getAttribute("src").split("?")[0];
            ifr.src = base + "?r=" + Date.now();
        }
    });
}, 60000);



(function() {
    function makeAutoThumb(seed) {
        const hues =;
        const h1 = hues[seed % hues.length];
        const h2 = (h1 + 48) % 360;
        const ns = "http://w3.org" + "2000/svg";
        const svg = "<svg xmlns='" + ns + "' width='320' height='200' viewBox='0 0 320 200'>" +
            "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
            "<stop offset='0%' stop-color='hsl(" + h1 + ",65%,24%)'/>" +
            "<stop offset='100%' stop-color='hsl(" + h2 + ",70%,16%)'/>" +
            "</linearGradient></defs>" +
            "<rect width='320' height='200' fill='url(#g)'/>" +
            "<circle cx='" + (70 + (seed * 31) % 180) + "' cy='" + (50 + (seed * 23) % 100) + "' r='" + (26 + seed % 22) + "' fill='hsl(" + h2 + ",80%,55%)' fill-opacity='0.28'/>" +
            "<rect x='22' y='22' width='276' height='156' rx='8' fill='none' stroke='rgba(255,255,255,0.2)' stroke-width='2'/>" +
            "<text x='160' y='106' fill='rgba(255,255,255,0.85)' font-family='monospace' font-size='15' font-weight='700' text-anchor='middle'>#" + (seed + 1) + "</text>" +
            "</svg>";
        return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
    }

    function upgradeMissingThumbs() {
        document.querySelectorAll("#games-lobby .game-card").forEach(function(card, i) {
            const img = card.querySelector("img");
            const fb = card.querySelector(".game-thumb-fallback");
            const broken = !img || img.style.display === "none" || (img.complete && img.naturalWidth === 0) || (fb && fb.style.display !== "none");
            if (broken) {
                if (fb) fb.style.display = "none";
                if (img) {
                    img.onerror = null;
                    img.src = makeAutoThumb(i);
                    img.style.display = "block";
                }
            }
        });
    }

    const lobby = document.getElementById("games-lobby");
    if (lobby) {
        new MutationObserver(function() { setTimeout(upgradeMissingThumbs, 150); }).observe(lobby, { childList: true });
        setTimeout(upgradeMissingThumbs, 350);
        setTimeout(upgradeMissingThumbs, 1600);
    }
})();


window.openSiteOpsModal = async function() {
    const pin = prompt("Enter Editorial PIN to open Site Operations:");
    if (!pin) return;
    const cleanPin = pin.trim();

    const [subRes, leadRes, flagRes] = await Promise.all([
        fetch("/api/subscribe?pin=" + encodeURIComponent(cleanPin)),
        fetch("/api/sponsor-inquiry?pin=" + encodeURIComponent(cleanPin)),
        fetch("/api/report-broken")
    ]);

    if (subRes.status === 403 || leadRes.status === 403) {
        alert("Invalid Editorial PIN.");
        return;
    }

    const subData = await subRes.json().catch(() => ({ count: 0 }));
    const leadData = await leadRes.json().catch(() => ({ leads: [] }));
    const flagData = await flagRes.json().catch(() => ({ reports: [] }));

    let modal = document.getElementById("site-ops-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "site-ops-modal";
        modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9800;display:flex;align-items:center;justify-content:center;padding:16px;";
        document.body.appendChild(modal);
    }

    const totalItems = (typeof embeds !== "undefined" && Array.isArray(embeds)) ? embeds.length : 0;
    const leadsHtml = (leadData.leads || []).slice(0, 5).map(l =>
        "<div style='padding:6px 0;border-bottom:1px solid var(--border);font-size:0.82rem;'>" +
        "<strong>" + l.biz + "</strong> (" + l.tier + ") &bull; " + l.contact + "<br>" +
        "<span class='meta'>" + l.date + " ? " + (l.msg || "") + "</span></div>"
    ).join("") || "<p class='meta'>No sponsor inquiries yet.</p>";

    modal.innerHTML =
        "<div style='background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:8px;max-width:620px;width:100%;max-height:85vh;overflow-y:auto;padding:20px;'>" +
        "<div style='display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:10px;margin-bottom:12px;'>" +
        "<strong>CAHS News &amp; Archive Operations</strong>" +
        "<button type='button' class='btn' onclick='document.getElementById("site-ops-modal").style.display="none"'>Close</button>" +
        "</div>" +
        "<div style='display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px;text-align:center;'>" +
        "<div style='border:1px solid var(--border);padding:10px;border-radius:6px;'><div class='meta'>Archive Items</div><strong style='font-size:1.3rem;'>" + totalItems + "</strong></div>" +
        "<div style='border:1px solid var(--border);padding:10px;border-radius:6px;'><div class='meta'>Subscribers</div><strong style='font-size:1.3rem;'>" + (subData.count || 0) + "</strong></div>" +
        "<div style='border:1px solid var(--border);padding:10px;border-radius:6px;'><div class='meta'>Flagged Links</div><strong style='font-size:1.3rem;'>" + ((flagData.reports || []).length) + "</strong></div>" +
        "</div>" +
        "<div style='margin-bottom:12px;'><strong>Recent Sponsor Inquiries</strong>" + leadsHtml + "</div>" +
        "<div style='display:flex;gap:8px;flex-wrap:wrap;'>" +
        "<a class='btn' href='/' target='_blank'>Open Front Page</a>" +
        "<a class='btn' href='/sports' target='_blank'>Sports Desk</a>" +
        "<a class='btn' href='/clubs' target='_blank'>Clubs &amp; Events</a>" +
        "<a class='btn' href='/study' target='_blank'>Study Hall</a>" +
        "<a class='btn' href='/advertise' target='_blank'>Rate Card</a>" +
        "</div></div>";
    modal.style.display = "flex";
};

document.addEventListener("keydown", function(e) {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "/") {
        const inp = document.getElementById("game-filter");
        if (inp) { e.preventDefault(); inp.focus(); }
    } else if (e.key === "[") {
        const pb = document.getElementById("prev-btn");
        if (pb) pb.click();
    } else if (e.key === "]") {
        const nb = document.getElementById("next-btn");
        if (nb) nb.click();
    }
});
