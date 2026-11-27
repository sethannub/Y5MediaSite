"""Makes the 1200x630 share images (og:image) for every page and blog post.

    python scripts/make_og_images.py

Writes public/images/og/<name>.jpg plus public/images/brand/y5media-logo.png (the logo Google
shows from the Organization schema). Needs Python Playwright (`pip install playwright` and
`playwright install chromium`). Run it again after adding a blog post or changing a page title.
"""
import base64
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / 'public'
OUT = PUB / 'images' / 'og'
BLOG = ROOT / 'src' / 'content' / 'blog'

# name: (kicker, headline, photo under public/)
PAGES = {
    'home': ('WiFi ads · Email campaigns · Buyer leads', 'Get seen and get customers across the UAE.', 'images/venues/malls.webp'),
    'y5leads': ('Y5Leads · Every industry', 'Verified buyer leads, ready to call.', 'images/hero/y5leads.webp'),
    'y5campaigns': ('Y5Campaigns · Done for you', 'Email campaigns, built and sent for you.', 'images/people/ad-coffee.webp'),
    'y5ads': ('Y5Ads · WiFi advertising', 'Your ad on the WiFi login screen across the UAE.', 'images/hero/wifi.webp'),
    'about': ('About Y5Media · Dubai since 2020', 'Marketing that fits how your industry sells.', 'images/people/team.webp'),
    'industries': ('Industries', 'The right service for how your industry sells.', 'images/industries/real-estate.webp'),
    'contact': ('Contact · Al Garhoud, Dubai', 'Let’s talk about your next campaign.', 'images/industries/corporate.webp'),
    'blog': ('Y5Media blog', 'WiFi advertising and marketing insights.', 'images/venues/cafes.webp'),
    'default': ('Y5Media', 'WiFi advertising and lead generation in the UAE.', 'images/venues/malls.webp'),
}


def data_uri(path: Path) -> str:
    mime = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'}[path.suffix]
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()


def font_face() -> str:
    faces = ''
    for w in (600, 700):
        faces += f"@font-face{{font-family:GS;font-weight:{w};src:url({data_uri(PUB / 'fonts' / f'GeneralSans-{w}.woff2')})}}"
    return faces


def card(kicker: str, title: str, photo: Path) -> str:
    size = 64 if len(title) <= 48 else 54 if len(title) <= 70 else 46
    return f"""<!doctype html><html><head><style>{font_face()}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;overflow:hidden;background:#0B261B;font-family:GS,system-ui,sans-serif;color:#fff;position:relative}}
.ph{{position:absolute;inset:0 0 0 38%;background:url({data_uri(photo)}) center/cover}}
.ph:after{{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0B261B 0%,rgba(11,38,27,.86) 30%,rgba(11,38,27,.25) 70%,rgba(11,38,27,.1) 100%)}}
.glow{{position:absolute;inset:0;background:radial-gradient(700px 420px at 0% 0%,rgba(116,222,128,.22),transparent 65%)}}
.c{{position:absolute;left:72px;top:64px;bottom:64px;width:690px;display:flex;flex-direction:column}}
.logo{{display:flex;align-items:center;gap:4px}}
.logo img{{height:58px}}
.logo span{{writing-mode:vertical-rl;transform:rotate(180deg);height:58px;text-align:justify;text-align-last:justify;font-weight:700;font-size:16px;text-transform:uppercase;line-height:1}}
.k{{margin-top:auto;font-weight:600;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#C4F25A}}
h1{{margin-top:18px;font-weight:600;font-size:{size}px;line-height:1.06;letter-spacing:-.02em}}
.bar{{margin-top:34px;width:120px;height:6px;border-radius:3px;background:linear-gradient(90deg,#A6E72A,#2F9A3A)}}
.url{{position:absolute;right:56px;bottom:48px;font-weight:600;font-size:22px;color:#fff;background:rgba(11,38,27,.7);padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.18)}}
</style></head><body>
<div class="ph"></div><div class="glow"></div>
<div class="c"><div class="logo"><img src="{data_uri(PUB / 'images' / 'brand' / 'logomark.svg')}"><span>Media</span></div>
<div class="k">{kicker}</div><h1>{title}</h1><div class="bar"></div></div>
<div class="url">y5media.net</div></body></html>"""


def frontmatter(md: Path) -> dict:
    text = md.read_text(encoding='utf-8')
    fm = text.split('---', 2)[1]
    out = {}
    for line in fm.splitlines():
        m = re.match(r'(\w+):\s*"?(.*?)"?\s*$', line)
        if m:
            out[m.group(1)] = m.group(2)
    return out


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = {name: (k, t, PUB / p) for name, (k, t, p) in PAGES.items()}
    for md in sorted(BLOG.glob('*.md')) if BLOG.exists() else []:
        fm = frontmatter(md)
        img = PUB / fm['image'].lstrip('/') if fm.get('image') else PUB / PAGES['blog'][2]
        if not img.exists():
            img = PUB / PAGES['blog'][2]
        jobs[f'blog-{md.stem}'] = ('Y5Media blog', fm.get('title', md.stem), img)

    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1200, 'height': 630})
        for name, (k, t, photo) in jobs.items():
            pg.set_content(card(k, t, photo), wait_until='load')
            pg.wait_for_timeout(150)
            pg.screenshot(path=str(OUT / f'{name}.jpg'), type='jpeg', quality=86)
            print('og', name)
        # Square logo for the Organization schema (Google wants a raster logo, at least 112px).
        logo = PUB / 'images' / 'brand' / 'logomark.svg'
        pg.set_viewport_size({'width': 512, 'height': 512})
        pg.set_content(f"""<body style="margin:0;width:512px;height:512px;display:flex;align-items:center;justify-content:center;background:#0B261B">
<div style="display:flex;align-items:center;gap:6px"><img src="{data_uri(logo)}" style="height:150px">
<span style="writing-mode:vertical-rl;transform:rotate(180deg);height:150px;text-align:justify;text-align-last:justify;font:700 38px GS,sans-serif;color:#fff;text-transform:uppercase;line-height:1">Media</span></div>
<style>{font_face()}</style></body>""", wait_until='load')
        pg.wait_for_timeout(150)
        pg.screenshot(path=str(PUB / 'images' / 'brand' / 'y5media-logo.png'))
        b.close()


if __name__ == '__main__':
    main()
