"""Türkçe sayfalardan /en/ kopyalarını üretir.

Sitedeki asıl HTML Türkçe sayfalardır (index.html ve projects/*.html).
İngilizce metinler translations.js içinden tarayıcıda uygulanır; /en/ altındaki
sayfalar ise aynı HTML'in yolları düzeltilmiş kopyalarıdır.

Bir Türkçe sayfayı değiştirdikten sonra çalıştırın:

    python3 tools/build_en.py
"""

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHARED = r"(assets/|styles\.css|translations\.js|main\.js)"

REDIRECT_RE = re.compile(r"[ \t]*<script>\s*/\* Varsayılan dil İngilizce.*?</script>\n", re.S)

# İngilizce sayfada Türkçe metnin bir an görünmesini engeller (translations.js kaldırır).
PENDING = (
    "    <style>.i18n-pending body{visibility:hidden}</style>\n"
    "    <script>document.documentElement.classList.add(\"i18n-pending\");"
    "setTimeout(function(){document.documentElement.classList.remove(\"i18n-pending\")},2000);</script>\n"
)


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


def main() -> None:
    jobs = [(ROOT / "index.html", ROOT / "en" / "index.html", "")]
    for page in sorted((ROOT / "projects").glob("*.html")):
        jobs.append((page, ROOT / "en" / "projects" / page.name, "../"))
    for src, dst, prefix in jobs:
        dst.parent.mkdir(parents=True, exist_ok=True)
        out = convert(src.read_text(encoding="utf-8-sig"), prefix)
        with open(dst, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(out)
        print(f"{src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
