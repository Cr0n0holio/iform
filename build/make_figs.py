# Ritar enkla illustrationer (start- och slutläge) för egna övningar utan foto.
# Kör: python3 build/make_figs.py .   -> skriver img/<id>/0.svg och 1.svg
import os, sys, math

W, H = 560, 374
FLOOR = 336
NEAR, FAR, HI = "#3d4852", "#a3adb8", "#ec4899"

def seg(a, b, w, c):
    return f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'

def limb(pts, w, c):
    return "".join(seg(pts[i], pts[i + 1], w - i * 3, c) for i in range(len(pts) - 1))

def arrow(path, end, ang):
    a = math.radians(ang)
    p1 = (end[0] - 16 * math.cos(a - 0.5), end[1] - 16 * math.sin(a - 0.5))
    p2 = (end[0] - 16 * math.cos(a + 0.5), end[1] - 16 * math.sin(a + 0.5))
    return (f'<path d="{path}" fill="none" stroke="{HI}" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round" opacity=".85"/>'
            f'<path d="M{p1[0]:.0f} {p1[1]:.0f} L{end[0]} {end[1]} L{p2[0]:.0f} {p2[1]:.0f}" fill="none" stroke="{HI}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')

def fig(f):
    """f: dict med head, sh, hip, far_arm, far_leg, near_arm, near_leg, hi (namn på lemmar att färga)."""
    hi = f.get("hi", set())
    o = []
    col = lambda k, base: HI if k in hi else base
    if "far_leg" in f: o.append(limb([f["hip"]] + f["far_leg"], 30, col("far_leg", FAR)))
    if "far_arm" in f: o.append(limb([f["sh"]] + f["far_arm"], 22, col("far_arm", FAR)))
    o.append(seg(f["sh"], f["hip"], 40, col("torso", NEAR)))
    hx, hy = f["head"]
    o.append(f'<circle cx="{hx}" cy="{hy}" r="25" fill="{NEAR}"/>')
    if "near_leg" in f: o.append(limb([f["hip"]] + f["near_leg"], 30, col("near_leg", NEAR)))
    if "near_arm" in f: o.append(limb([f["sh"]] + f["near_arm"], 22, col("near_arm", NEAR)))
    return "".join(o)

def svg(body, extra="", wall=False):
    bg = ('<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf2f8"/>'
          '<stop offset="1" stop-color="#eef6fd"/></linearGradient></defs>'
          f'<rect width="{W}" height="{H}" fill="url(#g)"/>')
    w = f'<rect x="0" y="0" width="{W}" height="22" fill="#e2d6e4"/>' if wall == "top" else ""
    if wall == "left": w = f'<rect x="0" y="0" width="44" height="{FLOOR}" fill="#e2d6e4"/>'
    if wall == "back": w = f'<rect x="120" y="0" width="320" height="{FLOOR}" rx="6" fill="#efe6f0"/>'
    floor = f'<rect x="0" y="{FLOOR}" width="{W}" height="{H-FLOOR}" fill="#e4dfea"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">{bg}{w}{floor}{body}{extra}</svg>'

F = {}
# --- Musslan (clamshell): sidliggande, knän böjda, övre knät öppnas ---
base_clam = dict(head=(110, 256), sh=(172, 284), hip=(318, 292),
                 far_arm=[(126, 312), (96, 284)],            # under huvudet
                 far_leg=[(384, 326), (452, 300), (474, 304)],
                 near_arm=[(232, 308), (276, 316)])
F["x_clam"] = [
    svg(fig({**base_clam, "near_leg": [(386, 314), (452, 290), (474, 294)], "hi": {"near_leg"}})),
    svg(fig({**base_clam, "near_leg": [(380, 226), (452, 290), (474, 294)], "hi": {"near_leg"}}),
        arrow("M412 312 Q 420 262 396 232", (396, 232), 235)),
]
# --- Sidolyft liggande (side-lying leg raise) ---
base_side = dict(head=(104, 262), sh=(166, 292), hip=(312, 300),
                 far_arm=[(120, 318), (90, 290)],
                 far_leg=[(410, 314), (500, 322), (520, 312)],
                 near_arm=[(226, 316), (270, 322)])
F["x_sideraise"] = [
    svg(fig({**base_side, "near_leg": [(410, 302), (500, 310), (520, 300)], "hi": {"near_leg"}})),
    svg(fig({**base_side, "near_leg": [(396, 246), (472, 196), (490, 180)], "hi": {"near_leg"}}),
        arrow("M500 290 Q 520 240 484 200", (484, 200), 230)),
]
# --- Curtsy-utfall (framifrån) ---
def front(dy, legs_l, legs_r, arms, hi, far_r=False):
    o = []
    hipL, hipR = (262, 214 + dy), (298, 214 + dy)
    shL, shR = (246, 118 + dy), (314, 118 + dy)
    # ben
    rl = limb([hipR] + legs_r, 30, HI if "r" in hi else (FAR if far_r else NEAR))
    ll = limb([hipL] + legs_l, 30, HI if "l" in hi else NEAR)
    o.append(rl if far_r else "")
    o.append(f'<path d="M{shL[0]-6} {shL[1]-8} L{shR[0]+6} {shR[1]-8} L{hipR[0]+8} {hipR[1]+10} L{hipL[0]-8} {hipL[1]+10} Z" fill="{NEAR}" stroke="{NEAR}" stroke-width="16" stroke-linejoin="round"/>')
    o.append(f'<circle cx="280" cy="{70+dy}" r="27" fill="{NEAR}"/>')
    o.append(ll)
    if not far_r: o.append(rl)
    ac = HI if "a" in hi else NEAR
    o.append(limb([shL] + arms[0], 22, ac)); o.append(limb([shR] + arms[1], 22, ac))
    return "".join(o)
hands_hips = [[(214, 168), (250, 206)], [(346, 168), (310, 206)]]
F["x_curtsy"] = [
    svg(front(0, [(256, 278), (254, 330), (240, 336)], [(304, 278), (306, 330), (320, 336)], hands_hips, {"l"})),
    svg(front(40, [(244, 296), (250, 330), (234, 336)], [(262, 300), (206, 318), (190, 334)],
              [[(214, 208), (250, 246)], [(346, 208), (310, 246)]], {"l"}, far_r=True),
        arrow("M352 300 Q 300 352 226 326", (226, 326), 200)),
]
# --- Väggänglar (wall angels), framifrån med vägg bakom ---
legs_st = ([(258, 278), (256, 330), (242, 336)], [(302, 278), (304, 330), (318, 336)])
F["x_wallangel"] = [
    svg(front(0, *legs_st, [[(186, 124), (184, 62)], [(374, 124), (376, 62)]], {"a"}), wall="back"),
    svg(front(0, *legs_st, [[(214, 64), (196, 8)], [(346, 64), (364, 8)]], {"a"}),
        arrow("M150 96 Q 150 40 182 20", (182, 20), -40), wall="back"),
]
# --- Fågelhunden (bird dog), från sidan på alla fyra ---
bd = dict(head=(146, 168), sh=(196, 200), hip=(340, 206))
F["x_birddog"] = [
    svg(fig({**bd, "far_arm": [(204, 254), (206, 318)], "far_leg": [(334, 300), (420, 312), (432, 330)],
             "near_arm": [(196, 254), (196, 318)], "near_leg": [(342, 304), (426, 316), (440, 334)], "hi": set()})),
    svg(fig({**bd, "far_arm": [(140, 188), (82, 172)], "far_leg": [(334, 300), (420, 312), (432, 330)],
             "near_arm": [(196, 254), (196, 318)], "near_leg": [(424, 196), (508, 188), (528, 200)], "hi": {"far_arm", "near_leg"}}),
        arrow("M470 250 Q 500 226 506 210", (506, 210), -70)),
]
# --- Väggsittning (wall sit), från sidan ---
F["x_wallsit"] = [
    svg(fig(dict(head=(92, 66), sh=(76, 118), hip=(72, 222), near_leg=[(78, 280), (80, 330), (110, 334)],
                 near_arm=[(80, 170), (86, 214)], hi={"near_leg"})), wall="left"),
    svg(fig(dict(head=(92, 126), sh=(76, 178), hip=(72, 274), near_leg=[(168, 274), (172, 330), (202, 334)],
                 near_arm=[(110, 218), (150, 240)], hi={"near_leg"})),
        arrow("M240 120 L240 200", (240, 200), 90), wall="left"),
]

# ======================= Yoga =======================
# Figurer byggs med vinklar (0 = höger, 90 = ner, -90 = upp) och samma längder överallt.
LEN = dict(torso=86, neck=44, thigh=74, shin=70, foot=24, uarm=48, farm=42)

def pt(p, a, l):
    r = math.radians(a)
    return (round(p[0] + l * math.cos(r)), round(p[1] + l * math.sin(r)))

def kin(hip, torso, head=None, nl=None, fl=None, na=None, fa=None, hi=()):
    """Sidovy. nl/fl = (lår, smalben, fot), na/fa = (överarm, underarm) som vinklar."""
    sh = pt(hip, torso, LEN["torso"])
    f = dict(hip=hip, sh=sh, head=pt(sh, torso if head is None else head, LEN["neck"]), hi=set(hi))
    def leg(a):
        k = pt(hip, a[0], LEN["thigh"]); an = pt(k, a[1], LEN["shin"])
        return [k, an] + ([pt(an, a[2], LEN["foot"])] if len(a) > 2 else [])
    def arm(a):
        e = pt(sh, a[0], LEN["uarm"]); return [e, pt(e, a[1], LEN["farm"])]
    if nl: f["near_leg"] = leg(nl)
    if fl: f["far_leg"] = leg(fl)
    if na: f["near_arm"] = arm(na)
    if fa: f["far_arm"] = arm(fa)
    return f

def ov(f, **k):
    """Kopia av en figur med några delar utbytta."""
    f = dict(f); f.update(k); return f

def stand(x, hi=(), arms=(88, 88)):
    """Står rakt i sidovy, vänd åt höger."""
    hip = (x, 328 - LEN["thigh"] - LEN["shin"])
    return kin(hip, -90, nl=(90, 90, 0), fl=(91, 89, 0), na=arms, fa=(arms[0] - 4, arms[1] - 4), hi=hi)

def front2(dy, legs_l, legs_r, arms, hi, rot=0, far_r=False, headx=0):
    """Framifrån (eller ovanifrån när man ligger). rot vrider överkroppen runt höften."""
    o = []
    hipL, hipR = (262, 214 + dy), (298, 214 + dy)
    shL, shR = (246, 118 + dy), (314, 118 + dy)
    rl = limb([hipR] + legs_r, 30, HI if "r" in hi else (FAR if far_r else NEAR))
    ll = limb([hipL] + legs_l, 30, HI if "l" in hi else NEAR)
    if far_r: o.append(rl)
    up = []
    ac = HI if "a" in hi else NEAR
    up.append(limb([shL] + arms[0], 22, ac)); up.append(limb([shR] + arms[1], 22, ac))
    tc = HI if "t" in hi else NEAR
    up.append(f'<path d="M{shL[0]-6} {shL[1]-8} L{shR[0]+6} {shR[1]-8} L{hipR[0]+8} {hipR[1]+10} L{hipL[0]-8} {hipL[1]+10} Z" fill="{tc}" stroke="{tc}" stroke-width="16" stroke-linejoin="round"/>')
    up.append(f'<circle cx="{280+headx}" cy="{70+dy}" r="27" fill="{NEAR}"/>')
    o.append(f'<g transform="rotate({rot} 280 {214+dy})">' + "".join(up) + "</g>" if rot else "".join(up))
    o.append(ll)
    if not far_r: o.append(rl)
    return "".join(o)

MAT = '<rect x="0" y="0" width="560" height="374" fill="#eef6fd"/>'
def svg_top(body, extra=""):
    """Ovanifrån: personen ligger på en matta."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">'
            '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf2f8"/>'
            '<stop offset="1" stop-color="#eef6fd"/></linearGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
            '<rect x="150" y="8" width="260" height="358" rx="18" fill="#ddd3ec"/>'
            f'{body}{extra}</svg>')

def mat_side():
    return '<rect x="40" y="330" width="480" height="8" rx="4" fill="#c9bde0"/>'

table = kin((222, 246), -4, head=-20, nl=(90, 180, 178), fl=(91, 180, 178), na=(90, 90), fa=(91, 89))
# --- Nedåtgående hund ---
F["x_downdog"] = [
    svg(fig(table) + mat_side()),
    svg(mat_side() + fig(kin((288, 200), 44, head=108, nl=(115, 115, 0), fl=(117, 117, 2), na=(44, 44), fa=(45, 45), hi={"near_leg", "far_leg"})),
        arrow("M250 260 Q 252 214 280 182", (280, 182), -60)),
]
# --- Kobran ---
prone = dict(nl=(178, 178, 168), fl=(179, 179, 170))
F["x_cobra"] = [
    svg(mat_side() + fig(kin((250, 314), 0, head=-12, na=(-125, 75), fa=(-128, 72), **prone))),
    svg(mat_side() + fig(kin((250, 314), -38, head=-62, na=(112, 62), fa=(110, 60), hi={"torso"}, **prone)),
        arrow("M390 290 Q 400 240 360 214", (360, 214), 210)),
]
# --- Krigaren 1 ---
w1 = kin((262, 236), -90, head=-88, nl=(20, 90, 0), fl=(146, 146, 170), na=(-74, -76), fa=(-88, -90), hi={"near_leg"})
F["x_warrior1"] = [svg(fig(stand(262))), svg(fig(w1), arrow("M390 250 Q 380 300 354 300", (354, 300), 180))]
# --- Krigaren 2 (framifrån) ---
T_ARMS = [[(186, 118), (110, 118)], [(374, 118), (450, 118)]]
def arms_dy(arms, dy): return [[(x, y + dy) for x, y in a] for a in arms]
DOWN = [[(232, 172), (226, 222)], [(328, 172), (334, 222)]]
wide = ([(214, 278), (176, 330), (156, 336)], [(346, 278), (384, 330), (404, 336)])
F["x_warrior2"] = [
    svg(front2(0, *wide, DOWN, set())),
    svg(front2(34, [(178, 272), (178, 330), (156, 336)], [(352, 290), (398, 330), (418, 336)], arms_dy(T_ARMS, 34), {"l", "a"}, headx=-6),
        arrow("M150 230 Q 150 270 170 272", (170, 272), 60)),
]
# --- Trädet (framifrån) ---
feet = ([(256, 278), (254, 330), (240, 336)], [(304, 278), (306, 330), (320, 336)])
F["x_tree"] = [
    svg(front2(0, *feet, DOWN, set())),
    svg(front2(0, [(198, 262), (288, 290)], [(302, 278), (304, 330), (320, 336)], [[(232, 64), (270, 20)], [(328, 64), (290, 20)]], {"l", "a"}),
        arrow("M150 240 Q 170 280 210 280", (210, 280), 20)),
]
# --- Triangeln (framifrån) ---
F["x_triangle"] = [
    svg(front2(0, *wide, T_ARMS, set())),
    svg(front2(0, *wide, [[(186, 118), (110, 118)], [(374, 118), (450, 118)]], {"a", "t"}, rot=-62),
        arrow("M380 90 Q 330 40 270 50", (270, 50), 180)),
]
# --- Stolen ---
F["x_chair"] = [
    svg(fig(stand(268))),
    svg(fig(kin((250, 222), -58, head=-56, nl=(34, 110, 0), fl=(36, 112, 2), na=(-64, -66), fa=(-67, -69), hi={"near_leg", "far_leg"})),
        arrow("M200 150 L210 220", (210, 220), 80)),
]
# --- Duvan ---
F["x_pigeon"] = [
    svg(mat_side() + fig(table)),
    svg(mat_side() + fig(ov(kin((246, 296), -86, head=-84, na=(72, 60), fa=(75, 62)),
            near_leg=[(318, 312), (262, 322), (240, 324)], far_leg=[(174, 310), (104, 318), (80, 324)], hi={"near_leg"}))),
]
# --- Båten ---
F["x_boat"] = [
    svg(mat_side() + fig(kin((262, 310), -96, head=-94, nl=(-42, 62, 0), fl=(-40, 64, 2), na=(-6, 10), fa=(-4, 12)))),
    svg(mat_side() + fig(kin((262, 312), -122, head=-114, nl=(-46, -42, -20), fl=(-44, -40, -18), na=(0, 0), fa=(2, 2), hi={"torso", "near_leg"})),
        arrow("M420 260 Q 430 200 400 170", (400, 170), 230)),
]
# --- Lågt utfall ---
F["x_lowlunge"] = [
    svg(mat_side() + fig(ov(kin((276, 258), -90, head=-88, na=(42, 30), fa=(44, 32)),
            far_leg=[(350, 262), (352, 328), (376, 330)], near_leg=[(234, 318), (164, 320), (140, 324)], hi={"near_leg"}))),
    svg(mat_side() + fig(ov(kin((292, 270), -98, head=-104, na=(-98, -100), fa=(-100, -102)),
            far_leg=[(356, 262), (352, 328), (376, 330)], near_leg=[(236, 318), (166, 320), (142, 324)], hi={"near_leg", "torso"})),
        arrow("M300 300 L336 300", (336, 300), 0)),
]
# --- Fjärilen (framifrån, sittande) ---
F["x_butterfly"] = [
    svg(mat_side() + front2(96, [(232, 236), (252, 328)], [(328, 236), (308, 328)], [[(214, 254), (196, 318)], [(346, 254), (364, 318)]], set())),
    svg(mat_side() + front2(96, [(170, 296), (266, 326)], [(390, 296), (294, 326)], [[(226, 266), (262, 318)], [(334, 266), (298, 318)]], {"l", "r"}),
        arrow("M150 230 Q 140 270 160 300", (160, 300), 80)),
]
# --- Framåtfällning ---
F["x_fold"] = [
    svg(fig(stand(262, arms=(-88, -90)))),
    svg(fig(kin((236, 186), 52, head=76, nl=(82, 80, 0), fl=(83, 81, 2), na=(110, 68), fa=(112, 70), hi={"near_leg", "far_leg"})),
        arrow("M350 140 Q 380 200 340 250", (340, 250), 120)),
]
# --- Glad bebis (sidovy, ligger på rygg) ---
back = dict(hip=(320, 314), sh=(234, 314), head=(188, 308))
F["x_happybaby"] = [
    svg(mat_side() + fig(dict(**back, near_leg=[(376, 262), (420, 320), (444, 324)], far_leg=[(378, 264), (422, 322), (446, 326)],
                               near_arm=[(282, 318), (322, 320)], far_arm=[(280, 320), (320, 322)]))),
    svg(mat_side() + fig(dict(**back, near_leg=[(256, 276), (258, 206), (282, 204)], far_leg=[(262, 278), (264, 208), (288, 206)],
                               near_arm=[(244, 268), (258, 222)], far_arm=[(248, 270), (264, 224)], hi={"near_leg", "far_leg"})),
        arrow("M400 260 Q 380 200 320 200", (320, 200), 180)),
]
# --- Liggande vridning (ovanifrån) ---
lie_arms = [[(196, 120), (152, 120)], [(364, 120), (408, 120)]]
F["x_twist"] = [
    svg_top(front2(0, [(256, 278), (254, 340)], [(304, 278), (306, 340)], lie_arms, set())),
    svg_top(front2(0, [(340, 258), (322, 320)], [(366, 240), (362, 302)], lie_arms, {"l", "r"}, headx=-10),
        arrow("M300 300 Q 360 340 400 300", (400, 300), -40)),
]

def main(root):
    for k, frames in F.items():
        d = os.path.join(root, "img", k); os.makedirs(d, exist_ok=True)
        for i, s in enumerate(frames):
            open(os.path.join(d, f"{i}.svg"), "w").write(s)
    print("figurer:", ", ".join(F))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
