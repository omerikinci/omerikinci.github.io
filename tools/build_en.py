"""Sayfaları yayına hazırlar: sürüm etiketlerini ve <head> etiketlerini günceller, /en/ kopyalarını üretir.

Sitedeki asıl HTML Türkçe sayfalardır (index.html ve projects/*.html).
İngilizce metinler translations.js içinden tarayıcıda uygulanır; /en/ altındaki
sayfalar ise aynı HTML'in yolları düzeltilmiş kopyalarıdır.

styles.css, translations.js ve main.js bağlantılarına dosya içeriğinden üretilen
bir sürüm etiketi (?v=...) eklenir. Böylece bu dosyalar değişince ziyaretçilerin
tarayıcısı önbellekteki eski kopyayı değil yenisini indirir.

Her sayfanın <head> bölümündeki "head-meta" bloğu da buradan üretilir: sekme simgesi,
paylaşım önizlemesi (Open Graph), canonical/hreflang bağlantıları ve Google için
yapılandırılmış veri (JSON-LD). Başlık ve açıklamalar translations.js'den okunur;
paylaşım görseli OG_IMAGES'ten seçilir (yoksa ana sayfa kartı kullanılır).

Herhangi bir sayfayı ya da bu üç dosyayı değiştirdikten sonra çalıştırın:

    python3 tools/build_en.py
"""

import hashlib
import html as htmllib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHARED = r"(assets/|styles\.css|translations\.js|main\.js)"
VERSIONED = ("styles.css", "translations.js", "main.js")

SITE = "https://omerikinci.com"
SITE_NAME = "Ömer Salih İkinci"
SAME_AS = ["https://github.com/omerikinci", "https://www.youtube.com/@%C3%96merSalih%C4%B0kinci"]

# Sayfa anahtarı -> assets/images/og/ altındaki paylaşım görseli (1200x630).
OG_IMAGES = {
    "home": "home.png",
    "electronic-dummy-load": "electronic-dummy-load.jpg",
    "scoperec": "scoperec.png",
    "esc-20a": "esc-20a.jpg",
    "e-bike-battery": "e-bike-battery.jpg",
    "rc-car": "rc-car.jpg",
}

HEAD_META_RE = re.compile(r"[ \t]*<!-- head-meta:start -->.*?<!-- head-meta:end -->\n", re.S)

REDIRECT_RE = re.compile(r"[ \t]*<script>\s*/\* Varsayılan dil İngilizce.*?</script>\n", re.S)

# İngilizce sayfada Türkçe metnin bir an görünmesini engeller. translations.js çeviriyi
# uygulayınca sınıfı kaldırır; sayfa yüklendiğinde (DOMContentLoaded) her durumda kalkar.
PENDING = (
    "    <style>.i18n-pending body{visibility:hidden}</style>\n"
    "    <script>(function(){var r=document.documentElement;r.classList.add(\"i18n-pending\");"
    "function s(){r.classList.remove(\"i18n-pending\")}"
    "document.addEventListener(\"DOMContentLoaded\",s);setTimeout(s,1000)})();</script>\n"
)


def page_texts() -> dict:
    """translations.js içindeki her sayfanın title/description metinlerini okur."""
    source = (ROOT / "translations.js").read_text(encoding="utf-8")
    pattern = re.compile(
        r'^    "?([\w-]+)"?: \{\n'
        r'      title: \{ tr: "(.*?)", en: "(.*?)" \},\n'
        r'      description: \{\s*tr: "(.*?)",\s*en: "(.*?)"\s*\}',
        re.M | re.S,
    )
    return {
        m.group(1): {
            "tr": {"title": m.group(2), "description": m.group(4)},
            "en": {"title": m.group(3), "description": m.group(5)},
        }
        for m in pattern.finditer(source)
    }


def page_url(key: str, lang: str) -> str:
    base = SITE + ("/en" if lang == "en" else "")
    return base + "/" if key == "home" else f"{base}/projects/{key}"


def head_meta(key: str, lang: str, texts: dict) -> str:
    t = texts[lang]
    esc = lambda v: htmllib.escape(v, quote=True)
    image = f"{SITE}/assets/images/og/{OG_IMAGES.get(key, OG_IMAGES['home'])}"
    url = page_url(key, lang)
    person = {
        "@type": "Person",
        "@id": f"{SITE}/#person",
        "name": SITE_NAME,
        "url": f"{SITE}/",
        "jobTitle": "Electronics Technician" if lang == "en" else "Elektronik Teknisyeni",
        "sameAs": SAME_AS,
    }
    if key == "home":
        graph = [
            person,
            {
                "@type": "WebSite",
                "@id": f"{SITE}/#website",
                "url": f"{SITE}/",
                "name": SITE_NAME,
                "inLanguage": ["en", "tr"],
                "publisher": {"@id": f"{SITE}/#person"},
            },
        ]
    else:
        graph = [
            {
                "@type": "CreativeWork",
                "name": t["title"].split(" | ")[0],
                "description": t["description"],
                "url": url,
                "image": image,
                "inLanguage": lang,
                "author": person,
            }
        ]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    ld = ld.replace("</", "<\\/")
    lines = [
        "<!-- head-meta:start -->",
        '<meta name="color-scheme" content="light dark">',
        '<meta name="theme-color" content="#f7f7f4" media="(prefers-color-scheme: light)">',
        '<meta name="theme-color" content="#121211" media="(prefers-color-scheme: dark)">',
        # Ziyaretçinin seçtiği temayı sayfa çizilmeden önce uygular (beyaz/siyah yanıp sönmeyi önler).
        '<script>try{var t=localStorage.getItem("site-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>',
        '<link rel="icon" href="/favicon.ico" sizes="32x32">',
        '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
        '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
        f'<link rel="canonical" href="{url}">',
        f'<link rel="alternate" hreflang="tr" href="{page_url(key, "tr")}">',
        f'<link rel="alternate" hreflang="en" href="{page_url(key, "en")}">',
        f'<link rel="alternate" hreflang="x-default" href="{page_url(key, "en")}">',
        f'<meta property="og:type" content="{"website" if key == "home" else "article"}">',
        f'<meta property="og:site_name" content="{SITE_NAME}">',
        f'<meta property="og:locale" content="{"en_US" if lang == "en" else "tr_TR"}">',
        f'<meta property="og:locale:alternate" content="{"tr_TR" if lang == "en" else "en_US"}">',
        f'<meta property="og:title" content="{esc(t["title"])}">',
        f'<meta property="og:description" content="{esc(t["description"])}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{image}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<script type="application/ld+json">{ld}</script>',
        "<!-- head-meta:end -->",
    ]
    return "".join(f"    {line}\n" for line in lines)


def set_head_meta(html: str, block: str) -> str:
    if HEAD_META_RE.search(html):
        return HEAD_META_RE.sub(lambda m: block, html, count=1)
    return html.replace("  </head>", block + "  </head>", 1)


def set_title_description(html: str, texts: dict) -> str:
    esc = lambda v: htmllib.escape(v, quote=False)
    html = re.sub(r"<title>.*?</title>", lambda m: f"<title>{esc(texts['title'])}</title>", html, count=1)
    return re.sub(
        r'<meta name="description" content="[^"]*">',
        lambda m: f'<meta name="description" content="{htmllib.escape(texts["description"], quote=True)}">',
        html,
        count=1,
    )


def asset_versions() -> dict:
    return {
        name: hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:10]
        for name in VERSIONED
    }


def stamp_versions(html: str, versions: dict) -> str:
    for name, version in versions.items():
        html = re.sub(
            r'((?:src|href)="(?:/|(?:\.\./)*)' + re.escape(name) + r')(\?v=[0-9a-f]+)?"',
            lambda m: f'{m.group(1)}?v={version}"',
            html,
        )
    return html


def convert(html: str, depth_prefix: str) -> str:
    html = html.lstrip("﻿").replace("\r\n", "\n")
    html = html.replace('<html lang="tr">', '<html lang="en">', 1)
    html = REDIRECT_RE.sub("", html, count=1)
    if '<meta charset="utf-8">\n' in html:
        html = html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + PENDING, 1)
    else:
        html = html.replace("<head>\n", "<head>\n" + PENDING, 1)
    html = re.sub(
        r'((?:src|href|data-full)=")(' + re.escape(depth_prefix) + ")" + SHARED,
        lambda m: m.group(1) + "../" + m.group(2) + m.group(3),
        html,
    )
    return html


def write(path: pathlib.Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


def main() -> None:
    versions = asset_versions()
    texts = page_texts()
    jobs = [(ROOT / "index.html", ROOT / "en" / "index.html", "", "home")]
    for page in sorted((ROOT / "projects").glob("*.html")):
        jobs.append((page, ROOT / "en" / "projects" / page.name, "../", page.stem))
    for src, dst, prefix, key in jobs:
        if key not in texts:
            raise SystemExit(f"translations.js içinde '{key}' sayfasının title/description metni yok.")
        source = src.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
        stamped = set_head_meta(stamp_versions(source, versions), head_meta(key, "tr", texts[key]))
        if stamped != source:
            write(src, stamped)
        english = set_head_meta(stamped, head_meta(key, "en", texts[key]))
        english = set_title_description(english, texts[key]["en"])
        write(dst, convert(english, prefix))
        print(f"{src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")
    not_found = ROOT / "404.html"
    if not_found.exists():
        source = not_found.read_text(encoding="utf-8")
        stamped = stamp_versions(source, versions)
        if stamped != source:
            write(not_found, stamped)
    print("sürümler:", ", ".join(f"{k}?v={v}" for k, v in versions.items()))


if __name__ == "__main__":
    main()
