# Lägger till övningar för programmet "Feminin form" i data/ovningar.js.
# Kör från appmappen: python3 build/add_fem.py .   (bilder hämtas från Free Exercise DB)
import json, os, sys, io, urllib.request
from PIL import Image
root = sys.argv[1] if len(sys.argv) > 1 else "."
SRC = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/"
P = os.path.join(root, "data", "ovningar.js")
s = open(P, encoding="utf-8").read()
head = s[:s.index("[") + 1]
arr = json.loads(s[s.index("["):s.rindex("]") + 1])
by = {e["id"]: e for e in arr}
db = {e["id"]: e for e in json.load(open(sys.argv[2]))} if len(sys.argv) > 2 else {}

def steps_en(i):
    return [x.strip() for x in db[i]["instructions"]] if i in db else []

NEW = [
 # id, sv, en, type, m, eq, st_sv, st_en (None = originaltext), bild ("db" eller "svg")
 ("Barbell_Hip_Thrust", "Hip thrust", "Hip thrust", "strength", ["glutes", "hamstrings"], [],
  ["Sitt på golvet med övre delen av ryggen mot soffkanten, en bänk eller en stadig stol.",
   "Fötterna i golvet, gärna med en hantel på höften.",
   "Tryck upp höften tills kroppen är rak från knä till axel och kläm ihop sätet.",
   "Sänk långsamt och upprepa."],
  ["Sit on the floor with your upper back against a sofa, bench or sturdy chair.",
   "Feet flat on the floor; rest a dumbbell on your hips if you like.",
   "Drive your hips up until your body is straight from knee to shoulder and squeeze your glutes.",
   "Lower slowly and repeat."], "db"),
 ("Stomach_Vacuum", "Magindragning", "Stomach vacuum", "strength", ["abs", "obliques"], [],
  ["Stå rakt med händerna på höfterna.",
   "Andas ut helt och dra in magen så långt du kan, som om naveln ska in mot ryggraden.",
   "Håll 15–20 sekunder och andas lugnt och ytligt.",
   "Slappna av. Upprepa 3–5 gånger."], None, "db"),
 ("Band_Pull_Apart", "Bandisärdrag", "Band pull apart", "strength", ["upperback", "shoulders", "traps"], ["band|miniband"],
  ["Håll ett band med raka armar framför bröstet.",
   "Dra isär bandet ut åt sidorna tills det når bröstet.",
   "Håll axlarna bakåt och nere och gå tillbaka långsamt."], None, "db"),
 ("Leg_Lift", "Stående benlyft bakåt", "Standing leg lift", "strength", ["glutes", "hamstrings"], [],
  ["Stå rakt och håll i en stol eller vägg för balans.",
   "Lyft ena benet bakåt med böjt knä, utan att svanka.",
   "Sänk långsamt. Gör alla reps och byt ben."], None, "db"),
 ("Side_Leg_Raises", "Bensving åt sidan", "Side leg swings", "mobility", ["hips", "adductors"], [],
  ["Stå bredvid en stol och håll i den.",
   "Sväng ena benet rakt ut åt sidan och tillbaka framför det andra.",
   "Öka rörelsen lite i taget, 10 svingar per ben."], None, "db"),
 ("x_clam", "Musslan", "Clamshell", "strength", ["glutes", "hips"], [],
  ["Ligg på sidan med huvudet på armen, knäna böjda och fötterna ihop.",
   "Lyft det övre knät så högt du kan utan att höften rullar bakåt.",
   "Sänk långsamt. Svårare: miniband runt knäna."],
  ["Lie on your side, head on your arm, knees bent and feet together.",
   "Lift your top knee as high as you can without rolling your hips back.",
   "Lower slowly. Harder: put a mini band around your knees."], "svg"),
 ("x_sideraise", "Sidolyft liggande", "Side-lying leg raise", "strength", ["hips", "glutes"], [],
  ["Ligg på sidan med raka ben och huvudet på armen.",
   "Lyft det övre benet snett uppåt med tårna pekande framåt.",
   "Sänk långsamt utan att vila benen mot varandra."],
  ["Lie on your side with straight legs, head on your arm.",
   "Raise your top leg up and slightly back, toes pointing forward.",
   "Lower slowly without resting the legs together."], "svg"),
 ("x_curtsy", "Curtsy-utfall", "Curtsy lunge", "strength", ["glutes", "quads", "hips", "adductors"], [],
  ["Stå med fötterna höftbrett och händerna på höfterna.",
   "Kliv snett bakåt så att benet korsar bakom det andra, och böj båda knäna.",
   "Tryck dig upp med det främre benet och byt sida. Svårare: håll hantlar."],
  ["Stand with feet hip-width apart, hands on your hips.",
   "Step one leg back diagonally so it crosses behind the other, and bend both knees.",
   "Push back up with the front leg and switch sides. Harder: hold dumbbells."], "svg"),
 ("x_wallangel", "Väggänglar", "Wall angels", "mobility", ["upperback", "shoulders", "traps"], [],
  ["Stå med rygg, bakhuvud och armar mot en vägg.",
   "Böj armarna som en målstolpe, armbågar och händer mot väggen.",
   "Glid armarna uppåt och ner igen, långsamt, utan att släppa väggen."],
  ["Stand with your back, head and arms against a wall.",
   "Bend your arms like a goalpost, elbows and hands touching the wall.",
   "Slide your arms up and down slowly without leaving the wall."], "svg"),
]

def fetch_img(i, n):
    d = os.path.join(root, "img", i); os.makedirs(d, exist_ok=True)
    out = os.path.join(d, f"{n}.jpg")
    if os.path.exists(out): return
    raw = urllib.request.urlopen(SRC + f"{i}/{n}.jpg", timeout=30).read()
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    if im.width > 560: im = im.resize((560, round(im.height * 560 / im.width)), Image.LANCZOS)
    im.save(out, "JPEG", quality=80, optimize=True)

for (i, sv, en, typ, m, eq, ssv, sen, kind) in NEW:
    if kind == "db":
        for n in (0, 1): fetch_img(i, n)
        img = [f"img/{i}/0.jpg", f"img/{i}/1.jpg"]
    else:
        img = [f"img/{i}/0.svg", f"img/{i}/1.svg"]
    e = {"id": i, "sv": sv, "en": en, "type": typ, "lvl": "beginner", "m": m, "eq": eq,
         "st": {"sv": ssv, "en": sen or steps_en(i)}, "img": img}
    if i in by: by[i].update(e)
    else: arr.append(e); by[i] = e

# Egna ritade bilder för äldre egna övningar
for i in ("x_birddog", "x_wallsit"):
    by[i]["img"] = [f"img/{i}/0.svg", f"img/{i}/1.svg"]

with open(P, "w", encoding="utf-8") as f:
    f.write(head + "\n" + ",\n".join(json.dumps(e, ensure_ascii=False) for e in arr) + "\n];\n")
print(len(arr), "övningar")

# Tydligare svenska namn (Micke 2026-12-05: "jag vet inte vad ett sidolyft är")
RENAME = {
 "x_sideraise": "Benlyft i sidoläge",
 "x_clam": "Knälyft i sidoläge (musslan)",
 "x_curtsy": "Korsat utfall bakåt (curtsy)",
 "x_wallangel": "Armglid mot vägg (väggänglar)",
 "Barbell_Hip_Thrust": "Höftlyft mot soffa (hip thrust)",
 "Glute_Kickback": "Benspark bakåt på alla fyra",
 "Dead_Bug": "Arm och ben i ryggläge (död insekt)",
 "x_birddog": "Arm och ben på alla fyra (fågelhunden)",
 "Plie_Dumbbell_Squat": "Bred knäböj med hantel (sumo)",
 "Ankle_On_The_Knee": "Sätesstretch, fot på knä",
 "Cat_Stretch": "Ryggrörlighet på alla fyra (katt och ko)",
 "Reverse_Flyes": "Armlyft framåtböjd (omvända flyes)",
 "Stomach_Vacuum": "Magindragning stående",
}
for i, n in RENAME.items():
    if i in by: by[i]["sv"] = n
with open(P, "w", encoding="utf-8") as f:
    f.write(head + "\n" + ",\n".join(json.dumps(e, ensure_ascii=False) for e in arr) + "\n];\n")
print("namn uppdaterade:", len(RENAME))
