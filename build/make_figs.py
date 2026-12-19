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
# Egen ritstil för yogaställningarna: verkliga kroppsproportioner, varje arm och ben ritas som en
# sammanhängande linje (mjuka leder), formad överkropp. Figuren placeras automatiskt så att den
# står på golvet/mattan och hamnar mitt i bilden. Vinklar: 0 = höger, 90 = ner, -90 = upp.
YL = dict(torso=78, neck=14, head=19, thigh=68, shin=66, foot=22, ffoot=13, uarm=50, farm=50)
FARC, HI2 = "#a3adb8", "#f6a8cb"     # bortre arm/ben, och bortre arm/ben som är markerade
MAT_Y = 328                          # mattans ovansida

def pt(p, a, l):
    r = math.radians(a)
    return (p[0] + l * math.cos(r), p[1] + l * math.sin(r))

def pl(pts, w, c):
    return (f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in pts)}" fill="none" stroke="{c}" '
            f'stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')

def pg(pts, c, w=10):
    return (f'<polygon points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in pts)}" fill="{c}" stroke="{c}" '
            f'stroke-width="{w}" stroke-linejoin="round"/>')

def leg_pts(hip, a, foot=None):
    """a = (lår, smalben, fot[, hur långt smalbenet syns, 1 = helt])."""
    k = pt(hip, a[0], YL["thigh"]); an = pt(k, a[1], YL["shin"] * (a[3] if len(a) > 3 else 1))
    return [hip, k, an, pt(an, a[2], foot or YL["foot"])]

def arm_pts(sh, a):
    e = pt(sh, a[0], YL["uarm"]); return [sh, e, pt(e, a[1], YL["farm"])]

GAP = "#f8f6fb"   # smal ljus kant runt det som ligger närmast, så att delar som korsar varandra syns

def limb_svg(pts, kind, c, edge=False):
    e = 6 if edge else 0
    if kind == "leg":   # lår + smalben, sedan en smalare fot
        return ((pl(pts[:3], 24 + e, GAP) + pl(pts[2:], 13 + e, GAP)) if e else "") + pl(pts[:3], 24, c) + pl(pts[2:], 13, c)
    return (pl(pts, 16 + e, GAP) if e else "") + pl(pts, 16, c)

def head_svg(p, edge=True):
    return ((f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{YL["head"] + 3}" fill="{GAP}"/>' if edge else "") +
            f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{YL["head"]}" fill="{NEAR}"/>')

def side(torso, head=None, nl=None, fl=None, na=None, fa=None, hi=(), head_top=True, arm_first=False):
    """Sidovy med höften i (0,0). Returnerar delar och punkter för placering."""
    hip = (0.0, 0.0); sh = pt(hip, torso, YL["torso"])
    ha = torso if head is None else head
    hd = pt(sh, ha, YL["neck"] + YL["head"] - 4)
    P = dict(view="side", hip=hip, sh=sh, head=hd, neck=pt(sh, ha, YL["neck"]), hi=set(hi), head_top=head_top, torso=torso, arm_first=arm_first)
    if nl: P["nl"] = leg_pts(hip, nl)
    if fl: P["fl"] = leg_pts(hip, fl)
    if na: P["na"] = arm_pts(sh, na)
    if fa: P["fa"] = arm_pts(sh, fa)
    return P

def rot(p, a, c=(0, 0)):
    r = math.radians(a); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(r) - y * math.sin(r), c[1] + x * math.sin(r) + y * math.cos(r))

def front(lL, lR, aL, aR, hi=(), tilt=0, headx=0):
    """Framifrån (eller ovanifrån när man ligger). tilt lutar överkroppen åt sidan runt höften."""
    R = lambda p: rot(p, tilt)
    shL, shR = R((-31, -75)), R((31, -75))
    P = dict(view="front", hi=set(hi), tilt=tilt, head=R((headx, -109)), neck=R((0, -80)), shL=shL, shR=shR,
             body=[R(q) for q in [(-30, -77), (30, -77), (23, -40), (23, -4), (-23, -4), (-23, -40)]])
    P["lL"] = leg_pts((-18, 0), lL, YL["ffoot"]); P["lR"] = leg_pts((18, 0), lR, YL["ffoot"])
    P["aL"] = arm_pts(shL, aL); P["aR"] = arm_pts(shR, aR)
    return P

LIMBS = ("nl", "fl", "na", "fa", "lL", "lR", "aL", "aR")

def points(P):
    """Alla punkter med radie, för att räkna ut var figuren hamnar."""
    out = [(P["head"], YL["head"])]
    for k in LIMBS:
        if k in P: out += [(q, 12 if k in ("nl", "fl", "lL", "lR") else 8) for q in P[k]]
    if P["view"] == "side": out += [(P["hip"], 19), (P["sh"], 16)]
    else: out += [(q, 5) for q in P["body"]]
    return out

def moved(P, dx, dy):
    m = lambda q: (q[0] + dx, q[1] + dy)
    Q = dict(P)
    for k, v in P.items():
        if k in LIMBS or k == "body": Q[k] = [m(q) for q in v]
        elif k in ("hip", "sh", "head", "neck", "shL", "shR"): Q[k] = m(v)
    return Q

def draw(P):
    hi = P["hi"]; o = []
    def col(k, far=False):
        if k in hi: return HI2 if far else HI
        return FARC if far else NEAR
    if P["view"] == "side":
        if "fl" in P: o.append(limb_svg(P["fl"], "leg", col("fl", True)))
        if "fa" in P: o.append(limb_svg(P["fa"], "arm", col("fa", True)))
        hip, sh = P["hip"], P["sh"]
        ux, uy = (sh[0] - hip[0]) / YL["torso"], (sh[1] - hip[1]) / YL["torso"]; nx, ny = -uy, ux
        at = lambda t, w: (hip[0] + ux * YL["torso"] * t + nx * w, hip[1] + uy * YL["torso"] * t + ny * w)
        body = [at(-.04, 15), at(.45, 13), at(.76, 16), at(1, 11), at(1, -11), at(.76, -16), at(.45, -13), at(-.04, -15)]
        tc = col("torso")
        o.append(pl([sh, P["neck"]], 14, NEAR))
        if not P["head_top"]: o.append(head_svg(P["head"], False))
        o.append(pg(body, GAP, 16) + pg(body, tc))
        parts = [("nl", "leg"), ("na", "arm")]
        for k, kind in (parts[::-1] if P["arm_first"] else parts):
            if k in P: o.append(limb_svg(P[k], kind, col(k), True))
        if P["head_top"]: o.append(head_svg(P["head"]))
    else:
        o.append(limb_svg(P["lL"], "leg", col("lL"), True)); o.append(limb_svg(P["lR"], "leg", col("lR"), True))
        o.append(pl([P["neck"], P["head"]], 14, NEAR))
        o.append(pg(P["body"], GAP, 18) + pg(P["body"], col("t"), 12))
        o.append(limb_svg(P["aL"], "arm", col("aL"), True)); o.append(limb_svg(P["aR"], "arm", col("aR"), True))
        o.append(head_svg(P["head"]))
    return "".join(o)

def bbox(P):
    pts = points(P)
    return (min(q[0] - r for q, r in pts), min(q[1] - r for q, r in pts),
            max(q[0] + r for q, r in pts), max(q[1] + r for q, r in pts))

def joint(P, name):
    k, i = name.split(".") if "." in name else (name, None)
    return P[k][int(i)] if i is not None else P[k]

def curve_arrow(a, b, bend=0.3, cut=22):
    """Streckad pil i en båge från a till b (bend > 0 böjer åt vänster sett i pilens riktning)."""
    dx, dy = b[0] - a[0], b[1] - a[1]; d = math.hypot(dx, dy) or 1
    ux, uy = dx / d, dy / d
    a2 = (a[0] + ux * cut, a[1] + uy * cut); b2 = (b[0] - ux * cut, b[1] - uy * cut)
    c = ((a2[0] + b2[0]) / 2 + uy * d * bend, (a2[1] + b2[1]) / 2 - ux * d * bend)
    ang = math.degrees(math.atan2(b2[1] - c[1], b2[0] - c[0]))
    return arrow(f"M{a2[0]:.0f} {a2[1]:.0f} Q {c[0]:.0f} {c[1]:.0f} {b2[0]:.0f} {b2[1]:.0f}", (round(b2[0]), round(b2[1])), ang)

def yoga(start, pose, mat=True, move=None, bend=0.3, top=False):
    """Två bilder: startläge och ställning. move = led vars väg visas med en pil, t.ex. 'na.2' (handen)."""
    if top:
        x0, y0, x1, y1 = bbox(pose); dx, dy = 280 - (x0 + x1) / 2, 187 - (y0 + y1) / 2
        f = [moved(P, dx, dy) for P in (start, pose)]
    else:
        surf = MAT_Y if mat else FLOOR
        x0, _, x1, _ = bbox(pose); dx = 280 - (x0 + x1) / 2
        f = [moved(P, dx, surf - bbox(P)[3] + 1) for P in (start, pose)]
    extra = curve_arrow(joint(f[0], move), joint(f[1], move), bend) if move else ""
    if top: return [svg_top(draw(f[0])), svg_top(draw(f[1]), extra)]
    m = '<rect x="60" y="328" width="440" height="9" rx="4.5" fill="#c9bce3"/>' if mat else ""
    return [svg(m + draw(f[0])), svg(m + draw(f[1]), extra)]

def svg_top(body, extra=""):
    """Ovanifrån: personen ligger på en matta."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">'
            '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf2f8"/>'
            '<stop offset="1" stop-color="#eef6fd"/></linearGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
            '<rect x="160" y="10" width="240" height="354" rx="16" fill="#dcd2ee"/>'
            f'{body}{extra}</svg>')

# Utgångslägen
STAND = side(-90, nl=(90, 90, 0), fl=(91, 89, 0), na=(88, 90), fa=(93, 91))
STAND_UP = side(-90, nl=(90, 90, 0), fl=(91, 89, 0), na=(-93, -91), fa=(-88, -90))
TABLE = side(-18, head=-30, nl=(90, 180, 180), fl=(91, 180, 180), na=(95, 90), fa=(93, 88))
F_STAND = front((92, 90, 180), (88, 90, 0), (98, 92), (82, 88))

F["x_downdog"] = yoga(TABLE, side(45, head=105, nl=(116, 116, 15), fl=(117, 117, 15), na=(45, 45), fa=(46, 46),
                                  hi={"nl", "fl"}, head_top=False), move="hip", bend=-.25)
F["x_cobra"] = yoga(side(-3, head=-12, nl=(178, 178, 172), fl=(179, 179, 172), na=(-135, 60), fa=(-138, 62)),
                    side(-40, head=-70, nl=(178, 178, 172), fl=(179, 179, 172), na=(160, 62), fa=(162, 64), hi={"torso"}),
                    move="head", bend=-.3)
F["x_warrior1"] = yoga(STAND, side(-90, nl=(14, 90, 0), fl=(141, 141, 172), na=(-96, -92), fa=(-86, -88), hi={"nl"}),
                       mat=False, move="na.2", bend=-.35)
F["x_warrior2"] = yoga(front((112, 112, 180), (68, 68, 0), (100, 96), (80, 84)),
                       front((160, 90, 180), (40, 40, 0), (180, 180), (0, 0), hi={"lL"}, headx=-6),
                       mat=False, move="aR.2", bend=.3)
F["x_tree"] = yoga(F_STAND, front((150, 15, 0), (88, 90, 0), (-110, -30), (-70, -150), hi={"lL"}),
                   mat=False, move="lL.3", bend=-.3)
F["x_triangle"] = yoga(front((116, 116, 180), (64, 64, 0), (180, 180), (0, 0)),
                       front((116, 116, 180), (64, 64, 0), (92, 92), (-88, -88), hi={"t", "lL"}, tilt=-62),
                       mat=False, move="aR.2", bend=.35)
F["x_chair"] = yoga(STAND, side(-55, head=-52, nl=(40, 112, 0), fl=(41, 113, 0), na=(-62, -64), fa=(-58, -60), hi={"nl", "fl"}),
                    mat=False, move="hip", bend=.3)
F["x_pigeon"] = yoga(TABLE, side(-86, head=-88, nl=(12, 172, 175, .55), fl=(170, 178, 176), na=(66, 96), fa=(80, 92), hi={"nl"}),
                     move="nl.1", bend=.3)
F["x_boat"] = yoga(side(-100, head=-95, nl=(-40, 64, 0), fl=(-38, 66, 0), na=(22, -2), fa=(24, 0)),
                   side(-125, head=-112, nl=(-45, -45, -40), fl=(-43, -43, -38), na=(4, 0), fa=(6, 2), hi={"torso", "nl", "fl"}),
                   move="nl.2", bend=.3)
F["x_lowlunge"] = yoga(side(-90, nl=(112, 178, 178), fl=(0, 92, 0), na=(45, 25), fa=(47, 27), hi={"nl"}),
                       side(-100, head=-102, nl=(118, 178, 178), fl=(6, 96, 0), na=(-102, -98), fa=(-96, -94), hi={"nl"}),
                       move="na.2", bend=-.35)
F["x_butterfly"] = yoga(front((-145, 58, 0), (-35, 122, 180), (112, 70), (68, 110)),
                        front((168, 25, 0), (12, 155, 180), (100, 72), (80, 108), hi={"lL", "lR"}),
                        move="lL.1", bend=.3)
F["x_fold"] = yoga(STAND_UP, side(60, head=75, nl=(90, 90, 0), fl=(91, 91, 0), na=(95, 150), fa=(97, 152), hi={"nl", "fl"}),
                   mat=False, move="head", bend=-.25)
F["x_happybaby"] = yoga(side(180, nl=(-50, 60, 0), fl=(-48, 62, 0), na=(2, 0), fa=(4, 2)),
                        side(180, nl=(-135, -90, 0), fl=(-131, -88, 0), na=(-72, -70), fa=(-75, -73), hi={"nl", "fl"}, arm_first=True),
                        move="nl.2", bend=.3)
F["x_twist"] = yoga(front((90, 90, 90), (90, 90, 90), (180, 180), (0, 0)),
                    front((28, 122, 120), (18, 116, 116), (180, 180), (0, 0), hi={"lL", "lR"}, headx=-10),
                    move="lR.1", bend=-.3, top=True)

def main(root):
    for k, frames in F.items():
        d = os.path.join(root, "img", k); os.makedirs(d, exist_ok=True)
        for i, s in enumerate(frames):
            open(os.path.join(d, f"{i}.svg"), "w").write(s)
    print("figurer:", ", ".join(F))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
