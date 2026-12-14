#!/usr/bin/env python3
"""Markdown(:::note / :::more / :::anim 記法つき)を、共通スタイルのHTMLに変換する。

使い方(リポジトリのルートで実行):
    python tools/md2html.py docs/git/git-study.md docs/git/index.html

必要なもの: pip install markdown
"""
import os
import re
import sys

import markdown

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTE_LABELS = {"info": "補足", "warn": "注意", "alert": "警告", "point": "ひとことで"}


def convert_notes(src: str) -> str:
    """:::note [info|warn|alert|point] ... ::: を <div class="note ..."> に置き換える。"""
    pattern = re.compile(r"^:::note(?:[ \t]+(info|warn|alert|point))?[ \t]*\n(.*?)\n:::[ \t]*$",
                         re.M | re.S)

    def repl(m):
        kind = m.group(1) or "info"
        return (f'<div class="note note-{kind}" markdown="1">\n'
                f'<p class="note-title">{NOTE_LABELS[kind]}</p>\n\n'
                f'{m.group(2)}\n\n</div>')

    return pattern.sub(repl, src)


def convert_more(src: str) -> str:
    """:::more 見出し ... ::: を、開閉できる <details class="more"> に置き換える。

    中に :::note を書いてもよい(先に convert_notes で変換しておくため)。
    """
    pattern = re.compile(r"^:::more[ \t]+(.+?)[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)

    def repl(m):
        return (f'<details class="more" markdown="1">\n'
                f'<summary>{m.group(1)}</summary>\n\n'
                f'{m.group(2)}\n\n</details>')

    return pattern.sub(repl, src)


def convert_anim(src: str) -> str:
    """:::anim 名前 ... ::: を、アニメーション図の入れ物 <div class="anim"> に置き換える。

    中には静止画を書いておく(JS が動かないときは、そのまま表示される)。
    図の中身は assets/js/anim-scenes.js の ANIM_SCENES["名前"] に書く。
    """
    pattern = re.compile(r"^:::anim[ \t]+([\w-]+)[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)
    return pattern.sub(lambda m: (f'<div class="anim" data-anim="{m.group(1)}" markdown="1">\n\n'
                                  f'{m.group(2)}\n\n</div>'), src)


def image_size(path: str):
    """PNG / JPEG / WebP の幅と高さを返す(読めないときは None)。標準ライブラリだけで読む。"""
    try:
        with open(path, "rb") as f:
            head = f.read(64)
            if head[:8] == b"\x89PNG\r\n\x1a\n":
                return int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big")
            if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
                kind = head[12:16]
                if kind == b"VP8X":
                    return 1 + int.from_bytes(head[24:27], "little"), 1 + int.from_bytes(head[27:30], "little")
                if kind == b"VP8 ":
                    return (int.from_bytes(head[26:28], "little") & 0x3FFF,
                            int.from_bytes(head[28:30], "little") & 0x3FFF)
                if kind == b"VP8L":
                    b = int.from_bytes(head[21:25], "little")
                    return (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1
            if head[:2] == b"\xff\xd8":
                f.seek(2)
                while True:
                    marker = f.read(2)
                    if len(marker) < 2 or marker[0] != 0xFF:
                        return None
                    length = int.from_bytes(f.read(2), "big")
                    if marker[1] in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                        data = f.read(5)
                        return int.from_bytes(data[3:5], "big"), int.from_bytes(data[1:3], "big")
                    f.seek(length - 2, 1)
    except OSError:
        return None
    return None


def main(md_path: str, out_path: str) -> None:
    src = open(md_path, encoding="utf-8").read()
    title = re.search(r"^# (.+)$", src, re.M).group(1).strip()
    src = re.sub(r"^# .+\n", "", src, count=1, flags=re.M)

    body = markdown.markdown(
        convert_more(convert_anim(convert_notes(src))),
        extensions=["tables", "fenced_code", "sane_lists", "md_in_html"],
    )

    body = re.sub(r"<p>(<img [^>]*>)</p>", r'<div class="figure">\1</div>', body)

    # スマホ用の図(○○_sp.svg)があれば、幅 640px 以下ではそちらに切り替える
    out_dir_abs = os.path.dirname(os.path.abspath(out_path))

    def use_sp(m):
        src = m.group(2)
        sp = re.sub(r"\.svg$", "_sp.svg", src)
        if sp == src or not os.path.exists(os.path.join(out_dir_abs, sp)):
            return m.group(0)
        return (f'<div class="figure figure-fit"><picture>'
                f'<source media="(max-width: 640px)" srcset="{sp}">{m.group(1)}</picture></div>')

    body = re.sub(r'<div class="figure">(<img [^>]*src="([^"]+)"[^>]*>)</div>', use_sp, body)

    # 写真(PNG / JPEG / WebP)は、表示する直前に読み込み、スマホでは画面の幅に合わせる。
    # 幅と高さを書いておくと、読み込んだときに本文がずれない。
    def photo(m):
        img, src = m.group(1), m.group(2)
        if not re.search(r"\.(png|jpe?g|webp)$", src, re.I) or src.startswith(("http:", "https:")):
            return m.group(0)
        extra = ' loading="lazy" decoding="async"'
        size = image_size(os.path.join(out_dir_abs, src))
        if size:
            extra += f' width="{size[0]}" height="{size[1]}"'
        img = re.sub(r"\s*/?>$", extra + " />", img)
        return f'<div class="figure figure-photo">{img}</div>'

    body = re.sub(r'<div class="figure">(<img [^>]*src="([^"]+)"[^>]*>)</div>', photo, body)
    body = body.replace("<p>※", '<p class="footnote">※')

    # h2 に id を付け、目次(最初の h2 直後の番号付きリスト)をリンクにする
    n = {"i": -1}

    def h2(m):
        n["i"] += 1
        sid = "toc" if n["i"] == 0 else f"sec{n['i']}"
        return f'<h2 id="{sid}">{m.group(1)}</h2>'

    body = re.sub(r"<h2>(.*?)</h2>", h2, body)

    def link_toc(m):
        items = re.findall(r"<li>(.*?)</li>", m.group(0), flags=re.S)
        lis = "\n".join(f'<li><a href="#sec{i + 1}">{t}</a></li>' for i, t in enumerate(items))
        return f"<ol>\n{lis}\n</ol>"

    body = re.sub(r'(?<=<h2 id="toc">目次</h2>\n)<ol>.*?</ol>', link_toc, body, count=1, flags=re.S)

    out_dir = os.path.dirname(os.path.abspath(out_path))
    css = os.path.relpath(os.path.join(ROOT, "assets", "css", "style.css"), out_dir).replace(os.sep, "/")
    js = os.path.relpath(os.path.join(ROOT, "assets", "js", "doc.js"), out_dir).replace(os.sep, "/")
    anim = ""
    if 'class="anim"' in body:
        js_dir = os.path.relpath(os.path.join(ROOT, "assets", "js"), out_dir).replace(os.sep, "/")
        anim = (f'<script src="{js_dir}/anim-scenes.js"></script>\n'
                f'<script src="{js_dir}/anim.js"></script>\n')
    top = os.path.relpath(ROOT, out_dir).replace(os.sep, "/") + "/"

    html = f"""<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="{css}">
</head>
<body>
<header><div class="inner"><h1>{title}</h1></div></header>
<nav class="breadcrumb"><a href="{top}">資料トップ</a> / {title}</nav>
<main>
{body}
</main>
<footer>資料置き場</footer>
<script src="{js}"></script>
{anim}</body>
</html>
"""
    open(out_path, "w", encoding="utf-8").write(html)
    print("wrote", out_path)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
