"""Sayfaları yayına hazırlar: sürüm etiketlerini günceller ve /en/ kopyalarını üretir.

Sitedeki asıl HTML Türkçe sayfalardır (index.html ve projects/*.html).
İngilizce metinler translations.js içinden tarayıcıda uygulanır; /en/ altındaki
sayfalar ise aynı HTML'in yolları düzeltilmiş kopyalarıdır.

styles.css, translations.js ve main.js bağlantılarına dosya içeriğinden üretilen
bir sürüm etiketi (?v=...) eklenir. Böylece bu dosyalar değişince ziyaretçilerin
tarayıcısı önbellekteki eski kopyayı değil yenisini indirir.

Herhangi bir sayfayı ya da bu üç dosyayı değiştirdikten sonra çalıştırın:

    python3 tools/build_en.py
"""

import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHARED = r"(assets/|styles\.css|translations\.js|main\.js)"
VERSIONED = ("styles.css", "translations.js", "main.js")

REDIRECT_RE = re.compile(r"[ \t]*<script>\s*/\* Varsayılan dil İngilizce.*?</script>\n", re.S)

# İngilizce sayfada Türkçe metnin bir an görünmesini engeller. translations.js çeviriyi
# uygulayınca sınıfı kaldırır; sayfa yüklendiğinde (DOMContentLoaded) her durumda kalkar.
PENDING = (
    "    <style>.i18n-pending body{visibility:hidden}</style>\n"
    "    <script>(function(){var r=document.documentElement;r.classList.add(\"i18n-pending\");"
    "function s(){r.classList.remove(\"i18n-pending\")}"
    "document.addEventListener(\"DOMContentLoaded\",s);setTimeout(s,1000)})();</script>\n"
)


def asset_versions() -> dict:
    return {
        name: hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:10]
        for name in VERSIONED
    }


def stamp_versions(html: str, versions: dict) -> str:
    for name, version in versions.items():
        html = re.sub(
            r'((?:src|href)="(?:\.\./)*' + re.escape(name) + r')(\?v=[0-9a-f]+)?"',
            lambda m: f'{m.group(1)}?v={version}"',
            html,
        )
    return html


def convert(html: str, depth_prefix: str) -> str:
    html = html.lstrip("﻿").replace("\r\n", "\n")
    html = html.replace('<html lang="tr">', '<html lang="en">', 1)
    html = REDIRECT_RE.sub("", html, count=1)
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
    jobs = [(ROOT / "index.html", ROOT / "en" / "index.html", "")]
    for page in sorted((ROOT / "projects").glob("*.html")):
        jobs.append((page, ROOT / "en" / "projects" / page.name, "../"))
    for src, dst, prefix in jobs:
        source = src.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
        stamped = stamp_versions(source, versions)
        if stamped != source:
            write(src, stamped)
        write(dst, convert(stamped, prefix))
        print(f"{src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")
    print("sürümler:", ", ".join(f"{k}?v={v}" for k, v in versions.items()))


if __name__ == "__main__":
    main()
