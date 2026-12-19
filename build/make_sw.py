# Skapar sw.js (service worker) med en lista över alla filer som ska fungera utan nät.
# Kör: python3 build/make_sw.py . efter varje ändring. Versionen räknas fram ur filernas innehåll.
import os, sys, json, hashlib
root = sys.argv[1]
files = []
for r, _, fl in os.walk(root):
    for f in fl:
        p = os.path.relpath(os.path.join(r, f), root).replace(os.sep, "/")
        if p == "sw.js" or p.startswith((".", "build/", "preview/")) or "/." in p or p.endswith((".zip", ".md")): continue
        files.append(p)
files.sort()
h = hashlib.sha1()
with open(__file__, "rb") as fh: h.update(fh.read())  # ny version även när bara det här skriptet ändras
for p in files:
    with open(os.path.join(root, p), "rb") as fh: h.update(p.encode()); h.update(fh.read())
version = h.hexdigest()[:10]
core = ["./", "index.html", "css/app.css", "js/content.js", "js/icons.js", "js/bodymap.js", "js/sets.js", "js/today.js", "js/app.js", "data/ovningar.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"]
core = [p for p in core if p == "./" or p in files]  # bara filer som finns
rest = [p for p in files if p not in core]
sw = f"""// iForm service worker – genereras av make_sw.py. Version ändras automatiskt när filerna ändras.
const VERSION = "iform-{version}";
const CORE = {json.dumps(core)};
const REST = {json.dumps(rest)};
self.addEventListener("install", e => {{
  e.waitUntil((async () => {{
    const c = await caches.open(VERSION);
    // cache: "reload" så att inte gamla kopior från webbläsarens minne följer med.
    await c.addAll(CORE.map(u => new Request(u, {{cache: "reload"}})));
    // Bilderna hämtas i bakgrunden; ett fel på en bild stoppar inte installationen.
    await Promise.all(REST.map(u => c.add(u).catch(() => null)));
    self.skipWaiting();
  }})());
}});
self.addEventListener("activate", e => {{
  e.waitUntil((async () => {{
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  }})());
}});
self.addEventListener("fetch", e => {{
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === "navigate" || /\\.(js|css|webmanifest|html)$/.test(new URL(req.url).pathname);
  e.respondWith((async () => {{
    const c = await caches.open(VERSION);
    if (isPage) {{
      // Bara själva appen sparas som "index.html", inte till exempel en förhandsversion i en undermapp.
      const isApp = req.mode === "navigate" && new URL(req.url).pathname.replace(/index\\.html$/, "") === new URL(self.registration.scope).pathname;
      try {{ const r = await fetch(req.mode === "navigate" ? req.url : req, {{cache: "no-cache"}}); if (r.ok) c.put(isApp ? "index.html" : req, r.clone()); return r; }}
      catch {{ return (await c.match(isApp ? "index.html" : req, {{ignoreSearch: true}})) || (await c.match("index.html")); }}
    }}
    const hit = await c.match(req);
    if (hit) return hit;
    const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
  }})());
}});
"""
open(os.path.join(root, "sw.js"), "w").write(sw)
print("sw.js", version, len(core), "core,", len(rest), "other files")
