# Generates Oeuvre app-icon concepts as SVG (1024×1024, macOS icon grid).
# The shipped icon is concept C ("Staff monogram"): build/icon.svg.
# To rebuild the app icon: python3 build/icon-concepts.py, then
#   rsvg-convert -w 1024 -h 1024 C-staff.svg -o build/icon.png
#   python3 -c "from PIL import Image; Image.open('build/icon.png').save('build/icon.icns')"
import math, random

CX = CY = 512
BODY = 412  # half-size of the 824px icon body


def squircle(cx=CX, cy=CY, r=BODY, n=5.0, steps=720):
    pts = []
    for i in range(steps):
        t = 2 * math.pi * i / steps
        c, s = math.cos(t), math.sin(t)
        x = cx + r * math.copysign(abs(c) ** (2 / n), c)
        y = cy + r * math.copysign(abs(s) ** (2 / n), s)
        pts.append(f"{x:.2f},{y:.2f}")
    return "M" + " L".join(pts) + " Z"


SQ = squircle()

SHELL_DEFS = f"""
    <clipPath id="body"><path d="{SQ}"/></clipPath>
    <filter id="dropshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="14"/>
      <feOffset dy="12" result="b"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>"""

RIM = f"""
  <path d="{SQ}" fill="none" stroke="#ffffff" stroke-opacity="0.10" stroke-width="3"/>"""


def wrap(defs, body, bg):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>{SHELL_DEFS}{defs}
  </defs>
  <g filter="url(#dropshadow)">
    <path d="{SQ}" fill="{bg}"/>
  </g>
  <g clip-path="url(#body)">{body}
  </g>{RIM}
</svg>
"""


def monogram(x, y, h, fill, extra=""):
    """A drawn Œ ligature (no fonts): round O whose right side is the E's stem. (x, y) is the top-left; h is the cap height."""
    s = h / 140.0
    R, r = 70 * s, 41 * s
    cx, cy = x + 70 * s, y + 70 * s
    stem_x0, stem_x1 = x + 111 * s, x + 140 * s
    bar = 25 * s
    arm = x + 212 * s
    mid = x + 196 * s
    # O ring as an even-odd path, E as rectangles; all one fill.
    o = (f"M{cx - R:.2f},{cy:.2f} a{R:.2f},{R:.2f} 0 1,0 {2 * R:.2f},0 a{R:.2f},{R:.2f} 0 1,0 {-2 * R:.2f},0 Z "
         f"M{cx - r:.2f},{cy:.2f} a{r:.2f},{r:.2f} 0 1,1 {2 * r:.2f},0 a{r:.2f},{r:.2f} 0 1,1 {-2 * r:.2f},0 Z")
    e = (f"M{stem_x0:.2f},{y:.2f} H{arm:.2f} V{y + bar:.2f} H{stem_x1:.2f} V{cy - bar / 2:.2f} H{mid:.2f} V{cy + bar / 2:.2f} "
         f"H{stem_x1:.2f} V{y + h - bar:.2f} H{arm:.2f} V{y + h:.2f} H{stem_x0:.2f} Z")
    return f'<g fill="{fill}" {extra}><path fill-rule="evenodd" d="{o}"/><path d="{e}"/></g>'


MONO_W = 212  # width of the monogram at h=140


# ---------------------------------------------------------------- A: Waveform O
def concept_waveform():
    random.seed(7)
    n = 84
    r0 = 196
    bars = []
    for i in range(n):
        a = 2 * math.pi * i / n - math.pi / 2
        # a musical-looking envelope: a few slow waves plus a little grain
        v = (0.52 + 0.2 * math.sin(5 * a + 0.4) + 0.16 * math.sin(11 * a + 1.3) + 0.07 * math.sin(23 * a)
             + random.uniform(-0.07, 0.07))
        L = 30 + max(0.08, min(1.0, v)) * 132
        x1, y1 = CX + r0 * math.cos(a), CY + r0 * math.sin(a)
        x2, y2 = CX + (r0 + L) * math.cos(a), CY + (r0 + L) * math.sin(a)
        bars.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
    defs = """
    <linearGradient id="bgA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10291c"/><stop offset="1" stop-color="#020604"/>
    </linearGradient>
    <radialGradient id="glowA" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#34e089" stop-opacity="0.32"/><stop offset="0.6" stop-color="#34e089" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#34e089" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="barsA" gradientUnits="userSpaceOnUse" x1="250" y1="190" x2="780" y2="840">
      <stop offset="0" stop-color="#a6ffd2"/><stop offset="0.45" stop-color="#3ee891"/><stop offset="1" stop-color="#119e58"/>
    </linearGradient>
    <radialGradient id="coreA" cx="42%" cy="35%" r="70%">
      <stop offset="0" stop-color="#1b3326"/><stop offset="1" stop-color="#060c09"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>"""
    body = f"""
    <rect x="0" y="0" width="1024" height="1024" fill="url(#bgA)"/>
    <circle cx="512" cy="512" r="400" fill="url(#glowA)"/>
    <g stroke="url(#barsA)" stroke-width="10.5" stroke-linecap="round" opacity="0.55" filter="url(#soft)">{''.join(bars)}</g>
    <g stroke="url(#barsA)" stroke-width="10.5" stroke-linecap="round">{''.join(bars)}</g>
    <circle cx="512" cy="512" r="176" fill="url(#coreA)"/>
    <circle cx="512" cy="512" r="176" fill="none" stroke="#3ee891" stroke-opacity="0.35" stroke-width="3"/>
    <g fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="2">
      <circle cx="512" cy="512" r="150"/><circle cx="512" cy="512" r="128"/><circle cx="512" cy="512" r="106"/><circle cx="512" cy="512" r="84"/>
    </g>
    {monogram(512 - MONO_W * 0.62 / 2, 512 - 140 * 0.62 / 2, 140 * 0.62, '#3ee891')}"""
    return wrap(defs, body, "url(#bgA)")


# ---------------------------------------------------------------- B: Record with monogram label
def concept_record():
    grooves = "".join(f'<circle cx="512" cy="512" r="{r}"/>' for r in range(150, 352, 5))
    defs = """
    <linearGradient id="bgB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#173d2a"/><stop offset="1" stop-color="#04120b"/>
    </linearGradient>
    <radialGradient id="vinyl" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#191c1b"/><stop offset="1" stop-color="#050606"/>
    </radialGradient>
    <linearGradient id="label" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7ef7b9"/><stop offset="0.5" stop-color="#34e089"/><stop offset="1" stop-color="#16a862"/>
    </linearGradient>
    <filter id="blurB"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="shadowB" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="16"/><feOffset dy="14"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.6"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <clipPath id="disc"><circle cx="512" cy="512" r="352"/></clipPath>"""
    body = f"""
    <rect x="0" y="0" width="1024" height="1024" fill="url(#bgB)"/>
    <g filter="url(#shadowB)"><circle cx="512" cy="512" r="352" fill="url(#vinyl)"/></g>
    <g clip-path="url(#disc)">
      <g fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1.6">{grooves}</g>
      <path d="M512,512 L210,160 L330,120 Z" fill="#ffffff" opacity="0.10" filter="url(#blurB)"/>
      <path d="M512,512 L820,880 L700,920 Z" fill="#ffffff" opacity="0.08" filter="url(#blurB)"/>
      <path d="M512,512 L880,330 L900,440 Z" fill="#34e089" opacity="0.08" filter="url(#blurB)"/>
    </g>
    <circle cx="512" cy="512" r="352" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
    <circle cx="512" cy="512" r="138" fill="url(#label)"/>
    <circle cx="512" cy="512" r="138" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="3"/>
    {monogram(512 - MONO_W * 0.74 / 2, 512 - 140 * 0.74 / 2, 140 * 0.74, '#05140c')}
"""
    return wrap(defs, body, "url(#bgB)")


# ---------------------------------------------------------------- C: Monogram on staff
def concept_staff():
    staff = "".join(f'<line x1="100" y1="{y}" x2="924" y2="{y}"/>' for y in (404, 458, 512, 566, 620))
    defs = """
    <linearGradient id="bgC" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0f1f17"/><stop offset="1" stop-color="#030705"/>
    </linearGradient>
    <linearGradient id="monoC" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#9dffcb"/><stop offset="0.5" stop-color="#3ee891"/><stop offset="1" stop-color="#139c58"/>
    </linearGradient>
    <filter id="glowC" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
    <linearGradient id="staffFade" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="924" y2="0">
      <stop offset="0" stop-color="#34e089" stop-opacity="0"/><stop offset="0.22" stop-color="#34e089" stop-opacity="0.28"/>
      <stop offset="0.78" stop-color="#34e089" stop-opacity="0.28"/><stop offset="1" stop-color="#34e089" stop-opacity="0"/>
    </linearGradient>"""
    h = 300
    x = 512 - MONO_W * h / 140 / 2
    y = 512 - h / 2
    body = f"""
    <rect x="0" y="0" width="1024" height="1024" fill="url(#bgC)"/>
    <g stroke="url(#staffFade)" stroke-width="5">{staff}</g>
    <g opacity="0.55" filter="url(#glowC)">{monogram(x, y, h, '#34e089')}</g>
    {monogram(x, y, h, 'url(#monoC)')}"""
    return wrap(defs, body, "url(#bgC)")


# ---------------------------------------------------------------- D: Green tile, black monogram + groove arcs
def concept_tile():
    arcs = "".join(f'<circle cx="512" cy="512" r="{r}"/>' for r in range(230, 420, 22))
    defs = """
    <linearGradient id="bgD" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6ff3ae"/><stop offset="0.55" stop-color="#2fd682"/><stop offset="1" stop-color="#109652"/>
    </linearGradient>
    <radialGradient id="shineD" cx="30%" cy="18%" r="70%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadowD" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="10"/><feOffset dy="10"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>"""
    h = 290
    x = 512 - MONO_W * h / 140 / 2
    y = 512 - h / 2
    body = f"""
    <rect x="0" y="0" width="1024" height="1024" fill="url(#bgD)"/>
    <rect x="0" y="0" width="1024" height="1024" fill="url(#shineD)"/>
    <g fill="none" stroke="#04120b" stroke-opacity="0.08" stroke-width="6">{arcs}</g>
    <g filter="url(#shadowD)">{monogram(x, y, h, '#04120b')}</g>"""
    return wrap(defs, body, "url(#bgD)")


for name, fn in [("A-waveform", concept_waveform), ("B-record", concept_record), ("C-staff", concept_staff), ("D-tile", concept_tile)]:
    with open(f"{name}.svg", "w") as f:
        f.write(fn())
print("ok")
