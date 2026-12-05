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

def main(root):
    for k, frames in F.items():
        d = os.path.join(root, "img", k); os.makedirs(d, exist_ok=True)
        for i, s in enumerate(frames):
            open(os.path.join(d, f"{i}.svg"), "w").write(s)
    print("figurer:", ", ".join(F))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
