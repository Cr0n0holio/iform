# Lägger till yogaställningar i data/ovningar.js (Micke 2026-12-19: "yoga övningar och yogamatta som redskap").
# Bilderna ritas av build/make_figs.py. Kör från appmappen:  python3 build/make_figs.py .  &&  python3 build/add_yoga.py .
# Går att köra flera gånger: befintliga poster skrivs över.
import json, os, sys
root = sys.argv[1] if len(sys.argv) > 1 else "."
P = os.path.join(root, "data", "ovningar.js")
s = open(P, encoding="utf-8").read()
head = s[:s.index("[") + 1].replace("type = strength|mobility|balance|cardio", "type = strength|mobility|balance|cardio|yoga")
arr = json.loads(s[s.index("["):s.rindex("]") + 1])
by = {e["id"]: e for e in arr}

# id, svenskt namn, engelskt namn, nivå, muskler, utrustning, steg sv, steg en
NEW = [
 ("x_downdog", "Höften upp i ett V (nedåtgående hund)", "Downward dog", "beginner", ["hamstrings", "calves", "shoulders", "upperback"], ["mat"],
  ["Börja på alla fyra med händerna lite framför axlarna.",
   "Sätt ner tårna och tryck höften uppåt och bakåt så att kroppen blir ett upp-och-nedvänt V.",
   "Låt huvudet hänga mellan armarna. Böj knäna lite om det behövs och sträva med hälarna mot golvet."],
  ["Start on all fours with your hands slightly in front of your shoulders.",
   "Tuck your toes and push your hips up and back so your body forms an upside-down V.",
   "Let your head hang between your arms. Bend your knees a little if needed and reach your heels toward the floor."]),
 ("x_cobra", "Bröstet upp från magläge (kobran)", "Cobra", "beginner", ["lowerback", "abs", "chest"], ["mat"],
  ["Ligg på magen med händerna under axlarna och armbågarna nära kroppen.",
   "Tryck lätt i händerna och lyft bröstet. Höften och benen ligger kvar.",
   "Håll axlarna nere och blicken framåt. Sänk långsamt."],
  ["Lie on your stomach with your hands under your shoulders and elbows close to your body.",
   "Press gently into your hands and lift your chest. Hips and legs stay down.",
   "Keep your shoulders down and look ahead. Lower slowly."]),
 ("x_warrior1", "Utfall med armarna upp (krigaren 1)", "Warrior I", "beginner", ["quads", "glutes", "hips", "shoulders"], [],
  ["Ta ett långt steg bakåt och vrid bakre foten lite utåt.",
   "Böj främre knät tills det är rakt ovanför foten. Bakre benet är rakt.",
   "Sträck armarna mot taket med höften riktad framåt. Byt sida."],
  ["Take a long step back and turn your back foot out slightly.",
   "Bend your front knee until it is right above your ankle. Keep the back leg straight.",
   "Reach your arms up with your hips facing forward. Switch sides."]),
 ("x_warrior2", "Brett utfall med armarna ut (krigaren 2)", "Warrior II", "beginner", ["quads", "adductors", "glutes", "shoulders"], [],
  ["Stå brett. Vrid ena foten rakt ut åt sidan och den andra lite inåt.",
   "Böj knät över den utåtvända foten tills låret är nästan vågrätt.",
   "Sträck armarna åt sidorna i axelhöjd och titta över främre handen. Byt sida."],
  ["Stand wide. Turn one foot straight out to the side and the other slightly in.",
   "Bend the knee over the turned-out foot until the thigh is almost level.",
   "Reach your arms out at shoulder height and look over your front hand. Switch sides."]),
 ("x_tree", "Stå på ett ben med foten mot benet (trädet)", "Tree pose", "beginner", ["calves", "glutes", "abs", "hips"], [],
  ["Stå på ett ben och sätt andra foten mot insidan av vaden eller låret, aldrig mot knät.",
   "Tryck foten och benet mot varandra och håll höften rak.",
   "Händerna mot bröstet eller upp över huvudet. Fäst blicken på en punkt. Byt ben."],
  ["Stand on one leg and place the other foot on the inside of your calf or thigh, never on the knee.",
   "Press foot and leg into each other and keep your hips level.",
   "Hands at your chest or overhead. Fix your gaze on one point. Switch legs."]),
 ("x_triangle", "Brett stående sidosträck (triangeln)", "Triangle pose", "beginner", ["hamstrings", "obliques", "adductors"], [],
  ["Stå brett med raka ben, främre foten pekar åt sidan. Armarna ut åt sidorna.",
   "Skjut höften bakåt och fäll överkroppen åt sidan över främre benet.",
   "Ta handen mot smalbenet och sträck andra armen mot taket. Byt sida."],
  ["Stand wide with straight legs, front foot pointing to the side. Arms out to the sides.",
   "Push your hips back and tip your upper body sideways over the front leg.",
   "Rest your hand on your shin and reach the other arm up. Switch sides."]),
 ("x_chair", "Sitt på en osynlig stol (stolen)", "Chair pose", "beginner", ["quads", "glutes", "shoulders"], [],
  ["Stå med fötterna ihop eller höftbrett.",
   "Böj knäna och skjut höften bakåt som om du ska sätta dig på en stol.",
   "Sträck armarna upp i linje med ryggen och ha vikten på hälarna."],
  ["Stand with your feet together or hip-width apart.",
   "Bend your knees and push your hips back as if sitting down on a chair.",
   "Reach your arms up in line with your back, weight in your heels."]),
 ("x_pigeon", "Höftstretch med benet framför dig (duvan)", "Pigeon pose", "intermediate", ["glutes", "hips"], ["mat"],
  ["Börja på alla fyra. För ena knät fram bakom handen och lägg smalbenet snett framför dig.",
   "Sträck andra benet rakt bakåt längs golvet.",
   "Håll höften rak och sjunk ner så långt det känns bra. Lägg en kudde under höften om det behövs. Byt sida."],
  ["Start on all fours. Bring one knee forward behind your hand and lay the shin at an angle in front of you.",
   "Stretch the other leg straight back along the floor.",
   "Keep your hips square and sink down as far as feels good. Put a cushion under your hip if needed. Switch sides."]),
 ("x_boat", "Balansera på sittbenen (båten)", "Boat pose", "intermediate", ["abs", "hips"], ["mat"],
  ["Sitt med böjda knän och fötterna i golvet.",
   "Luta dig bakåt med rak rygg och lyft fötterna från golvet.",
   "Sträck armarna framåt och andas lugnt. Svårare: sträck benen."],
  ["Sit with bent knees and feet on the floor.",
   "Lean back with a straight back and lift your feet off the floor.",
   "Reach your arms forward and breathe calmly. Harder: straighten your legs."]),
 ("x_lowlunge", "Lågt utfall med knät i golvet (låg halvmåne)", "Low lunge", "beginner", ["hips", "quads"], ["mat"],
  ["Ta ett långt steg fram och sätt bakre knät i mattan.",
   "Skjut höften framåt tills du känner sträck på framsidan av bakre låret.",
   "Sträck armarna upp och lyft bröstet. Byt sida."],
  ["Take a long step forward and put your back knee down on the mat.",
   "Push your hips forward until you feel a stretch in the front of the back thigh.",
   "Reach your arms up and lift your chest. Switch sides."]),
 ("x_butterfly", "Fotsulorna ihop, knäna ut (fjärilen)", "Butterfly stretch", "beginner", ["adductors", "hips"], ["mat"],
  ["Sitt på golvet och sätt fotsulorna mot varandra.",
   "Håll i fötterna och låt knäna sjunka ut mot golvet.",
   "Sitt rak i ryggen. Fäll framåt från höften för mer sträck."],
  ["Sit on the floor and put the soles of your feet together.",
   "Hold your feet and let your knees sink toward the floor.",
   "Sit tall. Fold forward from your hips for more stretch."]),
 ("x_fold", "Fäll framåt stående (framåtfällning)", "Standing forward fold", "beginner", ["hamstrings", "lowerback", "calves"], [],
  ["Stå med fötterna höftbrett och sträck armarna upp.",
   "Fäll framåt från höften med lätt böjda knän.",
   "Låt huvud och armar hänga tungt. Rulla långsamt upp igen."],
  ["Stand with feet hip-width apart and reach your arms up.",
   "Fold forward from your hips with slightly bent knees.",
   "Let your head and arms hang heavy. Roll up again slowly."]),
 ("x_happybaby", "Håll fötterna i ryggläge (glad bebis)", "Happy baby", "beginner", ["hips", "adductors", "lowerback"], ["mat"],
  ["Ligg på rygg och dra knäna mot bröstet.",
   "Håll i fötterna, smalbenen eller knävecken med fotsulorna mot taket.",
   "Dra knäna ner bredvid kroppen och gunga lätt från sida till sida."],
  ["Lie on your back and pull your knees to your chest.",
   "Hold your feet, shins or the backs of your knees with your soles facing up.",
   "Draw your knees down beside your body and rock gently side to side."]),
 ("x_twist", "Vridning i ryggläge (liggande vridning)", "Supine twist", "beginner", ["lowerback", "obliques", "glutes"], ["mat"],
  ["Ligg på rygg med armarna ut åt sidorna och böjda knän.",
   "Låt knäna falla åt ena sidan medan axlarna ligger kvar i golvet.",
   "Vrid huvudet åt andra hållet. Andas lugnt och byt sida."],
  ["Lie on your back with arms out to the sides and knees bent.",
   "Let your knees fall to one side while your shoulders stay on the floor.",
   "Turn your head the other way. Breathe calmly and switch sides."]),
]

for i, sv, en, lvl, m, eq, st_sv, st_en in NEW:
    e = {"id": i, "sv": sv, "en": en, "type": "yoga", "lvl": lvl, "m": m, "eq": eq,
         "st": {"sv": st_sv, "en": st_en}, "img": [f"img/{i}/0.svg", f"img/{i}/1.svg"]}
    assert os.path.exists(os.path.join(root, "img", i, "1.svg")), "kör make_figs.py först: " + i
    if i in by: arr[arr.index(by[i])] = e
    else: arr.append(e)
    by[i] = e

# Befintliga yogaställningar flyttas till typen yoga
for i in ("Childs_Pose", "Cat_Stretch"):
    by[i]["type"] = "yoga"

with open(P, "w", encoding="utf-8") as f:
    f.write(head + "\n" + ",\n".join(json.dumps(e, ensure_ascii=False) for e in arr) + "\n];\n")
print(len(arr), "övningar,", len(NEW), "yogaställningar")
