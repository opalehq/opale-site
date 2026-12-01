# Builds the Opale wordmark variants: "pale" from Geist 500 outlines (SIL OFL), a drawn O.
# Usage: python logotype.py <glyphs.json> <out_dir>
import json, math, sys
G = json.load(open(sys.argv[1]))['500']; OUT = sys.argv[2]
gl = G['glyphs']
TRACK = -38            # tight, like the display titles
TOP, BOT = 726, -16    # the O keeps Geist's overshoot
H = TOP - BOT; CY = (TOP + BOT) / 2
SV, SH = 112, 99       # Geist O strokes at 500: sides, top and bottom

def ring(cx, rx, ry, sv, sh):
    # Outer ellipse clockwise, inner counter-clockwise: the even-odd rule leaves a ring.
    o = f"M{cx-rx},{CY} A{rx},{ry} 0 1,0 {cx+rx},{CY} A{rx},{ry} 0 1,0 {cx-rx},{CY} Z"
    i = f"M{cx-rx+sv},{CY} A{rx-sv},{ry-sh} 0 1,1 {cx+rx-sv},{CY} A{rx-sv},{ry-sh} 0 1,1 {cx-rx+sv},{CY} Z"
    return o + " " + i

def capsule(cx, cy, length, thick, angle):
    # The streak of light on a polished stone: a rounded bar.
    a = math.radians(angle); dx, dy = math.cos(a) * (length - thick) / 2, math.sin(a) * (length - thick) / 2
    r = thick / 2; nx, ny = -math.sin(a) * r, math.cos(a) * r
    x1, y1, x2, y2 = cx - dx, cy - dy, cx + dx, cy + dy
    return (f"M{x1+nx:.1f},{y1+ny:.1f} L{x2+nx:.1f},{y2+ny:.1f} A{r},{r} 0 0,0 {x2-nx:.1f},{y2-ny:.1f} "
            f"L{x1-nx:.1f},{y1-ny:.1f} A{r},{r} 0 0,0 {x1+nx:.1f},{y1+ny:.1f} Z")

def word(o_paths, o_width):
    # o_paths are drawn in font units (y up); the rest of the word follows Geist's advances.
    x = o_width + TRACK; parts = []
    for ch in "pale":
        parts.append(f'<path transform="translate({x:.1f},0)" d="{gl[ch]["d"]}"/>')
        x += gl[ch]['adv'] + TRACK
    return o_paths, parts, x - TRACK

def svg(name, o_d, o_width, extra='', fill_rule='evenodd', o_only=False):
    o_paths = f'<path fill-rule="{fill_rule}" d="{o_d}"/>' + extra
    o_paths, parts, width = word(o_paths, o_width)
    if o_only:
        w = o_width; body = o_paths
    else:
        w = width; body = o_paths + ''.join(parts)
    pad = 20
    vb = f"{-pad} {-TOP - pad - 30} {w + 2 * pad:.0f} {H + 2 * pad + 60 + (230 if not o_only else 0)}"
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="currentColor" role="img" aria-label="Opale">'
         f'<g transform="scale(1,-1)">{body}</g></svg>')
    open(f"{OUT}/{name}.svg", 'w').write(s)

LSB = 46
# A · Cabochon: the O seen from above, as wide as the stone (1.3 : 1).
rx, ry = H * 1.30 / 2, H / 2; cx = LSB + rx
a = ring(cx, rx, ry, SV, SH)
svg('a-cabochon', a, cx + rx + LSB)
svg('a-cabochon-o', a, cx + rx + LSB, o_only=True)
# B · Reflet: the same O, with the streak of light the renders show, inside the counter.
streak = capsule(cx - rx * 0.30, CY + ry * 0.40, rx * 0.62, SH * 0.62, 12)
svg('b-reflet', a, cx + rx + LSB, extra=f'<path d="{streak}"/>')
svg('b-reflet-o', a, cx + rx + LSB, extra=f'<path d="{streak}"/>', o_only=True)
# C · Pierre: a solid stone, the streak cut out of it.
solid = f"M{cx-rx},{CY} A{rx},{ry} 0 1,0 {cx+rx},{CY} A{rx},{ry} 0 1,0 {cx-rx},{CY} Z"
cut = capsule(cx - rx * 0.30, CY + ry * 0.42, rx * 0.70, SH * 0.70, 12)
svg('c-pierre', solid + ' ' + cut, cx + rx + LSB)
svg('c-pierre-o', solid + ' ' + cut, cx + rx + LSB, o_only=True)
# B, reworked: the light as it really sits on a polished dome. Shapes are sampled, so they taper.
def tapered(points_fn, width, n=64, power=1.0):
    # A stroke that is thickest in its middle and comes to a point at both ends.
    left, right = [], []
    for k in range(n + 1):
        u = k / n
        x, y, nx, ny = points_fn(u)
        w = width / 2 * math.sin(math.pi * u) ** power
        left.append((x + nx * w, y + ny * w)); right.append((x - nx * w, y - ny * w))
    pts = left + right[::-1]
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"

def along_ellipse(cx0, cy0, ax, ay, t0, t1):
    def f(u):
        t = math.radians(t0 + (t1 - t0) * u)
        x, y = cx0 + ax * math.cos(t), cy0 + ay * math.sin(t)
        nx, ny = -ay * math.cos(t), -ax * math.sin(t)   # inward normal
        l = math.hypot(nx, ny); return x, y, nx / l, ny / l
    return f

def straight(x0, y0, length, angle):
    a = math.radians(angle)
    def f(u):
        return x0 + math.cos(a) * length * u, y0 + math.sin(a) * length * u, -math.sin(a), math.cos(a)
    return f

irx, iry = rx - SV, ry - SH  # the counter
# B1 · Croissant: a thin crescent hugging the inside of the ring, upper left, like light on a dome.
b1 = tapered(along_ellipse(cx, CY, irx * 0.80, iry * 0.74, 118, 168), SH * 0.62, power=0.9)
# B2 · Trait: one fine streak, pointed at both ends, at the angle of the light in the renders.
b2 = tapered(straight(cx - irx * 0.62, CY + iry * 0.40, irx * 0.78, 9), SH * 0.46, power=0.7)
# B3 · Éclat: the same streak, shorter, with the glint where the light is strongest.
b3 = tapered(straight(cx - irx * 0.60, CY + iry * 0.38, irx * 0.50, 9), SH * 0.48, power=0.7)
gx, gy, gr = cx - irx * 0.02, CY + iry * 0.47, SH * 0.20
b3 += f" M{gx-gr:.1f},{gy:.1f} A{gr:.1f},{gr:.1f} 0 1,0 {gx+gr:.1f},{gy:.1f} A{gr:.1f},{gr:.1f} 0 1,0 {gx-gr:.1f},{gy:.1f} Z"
for k, d in (('b1-croissant', b1), ('b2-trait', b2), ('b3-eclat', b3)):
    svg(k, a, cx + rx + LSB, extra=f'<path d="{d}"/>')
    svg(k + '-o', a, cx + rx + LSB, extra=f'<path d="{d}"/>', o_only=True)

# Reference: the word set in plain Geist 500, for comparison.
og = gl['O']
svg('ref-geist', og['d'], og['adv'], fill_rule='nonzero')
print('ok')
