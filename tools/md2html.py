#!/usr/bin/env python3
"""Markdown(:::note / :::more / :::anim / :::code / :::shot / :::quiz / :::problem / :::toc 記法つき)を、共通スタイルのHTMLに変換する。

使い方(リポジトリのルートで実行):
    python tools/md2html.py docs/git/git-study.md docs/git/index.html

必要なもの: pip install markdown
"""
import html as html_lib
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


def convert_problems(src: str) -> str:
    """:::problem 番号 見出し ... ::: を、番号ごとに色が違うボックスに置き換える。

    「--- 名前」の行で区切ると、名前の付いた枠に分かれる(例: 分ける前 / 分けたあと)。最後の枠だけに色が付く。
    """
    pattern = re.compile(r"^:::problem[ \t]+([1-3])[ \t]+(.+?)[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)

    def repl(m):
        parts = re.split(r"^--- (.+?)[ \t]*$", m.group(3), flags=re.M)
        out = [f'<div class="problem problem-{m.group(1)}" markdown="1">\n'
               f'<p class="problem-title"><span>問題{m.group(1)}</span>{html_lib.escape(m.group(2))}</p>\n']
        if parts[0].strip():
            out.append(parts[0].strip("\n") + "\n")
        for i in range(1, len(parts), 2):
            last = " is-last" if i + 2 >= len(parts) else ""
            out.append(f'<div class="problem-part{last}" markdown="1">\n'
                       f'<p class="problem-label">{html_lib.escape(parts[i])}</p>\n\n'
                       + parts[i + 1].strip("\n") + "\n\n</div>\n")
        return "\n".join(out) + "\n</div>"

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


# コードの中の用語の印: [[1:int]] (]] の直後が ] のときは、その ] までを中身に含める)
CODE_MARK = re.compile(r"\[\[(\d):(.+?)\]\](?!\])")


def inline_md(text: str) -> str:
    """1行の Markdown を HTML にする(外側の <p> は外す)。"""
    return re.sub(r"^<p>(.*)</p>$", r"\1", markdown.markdown(text.strip()), flags=re.S)


def split_code_block(inner: str):
    """:::code の中身を、コード / 結果 / 用語 に分ける。"""
    parts = re.split(r"^--- (結果|用語)[ \t]*$", inner, flags=re.M)
    sections = {parts[i]: parts[i + 1].strip("\n") for i in range(1, len(parts), 2)}
    return parts[0].strip("\n"), sections.get("結果", ""), sections.get("用語", "")


def render_code(title: str, inner: str) -> str:
    """用語に番号と色を付けたコードと、その説明の一覧を作る。"""
    code, result, terms = split_code_block(inner)
    first = {}
    for m in CODE_MARK.finditer(code):
        first.setdefault(m.group(1), m.group(2))

    body = html_lib.escape(CODE_MARK.sub("\x01\\1\x02\\2\x03", code), quote=False)
    body = re.sub(r"//[^\n]*", lambda m: f'<span class="ct-comment">{m.group(0)}</span>', body)
    body = re.sub("\x01(\\d)\x02(.*?)\x03", r'<mark class="ct-mark ct-\1" data-n="\1">\2</mark>', body)

    out = [f'<div class="code-term">\n<p class="ct-title">{html_lib.escape(title or "コード")}</p>',
           f'<pre tabindex="0"><code>{body}\n</code></pre>']
    if result:
        out.append('<div class="ct-result"><p>Console の表示</p>'
                   f'<pre><code>{html_lib.escape(result, quote=False)}\n</code></pre></div>')
    defined = []
    if terms:
        out.append('<ul class="ct-terms">')
        for row in terms.splitlines():
            m = re.match(r"(\d) (.+?) \| (.+)$", row)
            if not m:
                sys.exit(f"用語の行の書き方が違います: {row}")
            n, name, desc = m.groups()
            if n not in first:
                sys.exit(f"用語 {n}({name})の印が、コード「{title}」にありません")
            defined.append(n)
            out.append(f'<li><span class="ct-num ct-{n}">{n}</span><div><b>{inline_md(name)}</b>'
                       f'<code>{html_lib.escape(first[n], quote=False)}</code>'
                       f'<span class="ct-desc">{inline_md(desc)}</span></div></li>')
        out.append("</ul>")
    if set(first) != set(defined):
        sys.exit(f"コード「{title}」の印と、用語の番号が合っていません")
    out.append("</div>")
    return "\n".join(out)


def convert_code(src: str, store: list) -> str:
    """:::code 題名 ... ::: を目印に置き換える(中身は store に入れ、最後に戻す)。"""
    pattern = re.compile(r"^:::code(?:[ \t]+(.+?))?[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)

    def repl(m):
        store.append(render_code(m.group(1) or "", m.group(2)))
        return f'<div data-code-block="{len(store) - 1}"></div>'

    return pattern.sub(repl, src)


def convert_shot(src: str, store: list, base_dir: str) -> str:
    """:::shot 画像 説明 ... ::: を、番号と枠を重ねた画面写真と、番号の説明に置き換える。

    1行に1つ「番号 名前 @ 左,上,幅,高さ | 説明」と書く(位置は画像のピクセル)。
    最後に ,L か ,R を付けると、番号の丸を枠の左の外側 / 右端に置く(文字に重なるとき用)。
    """
    pattern = re.compile(r"^:::shot[ \t]+(\S+)[ \t]+(.+?)[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)

    def repl(m):
        path, alt, rows = m.groups()
        size = image_size(os.path.join(base_dir, path))
        if not size:
            sys.exit(f"画面写真が読めません: {path}")
        marks, terms = [], []
        for row in rows.splitlines():
            r = re.match(r"(\d) (.+?) @ ([\d.]+),([\d.]+),([\d.]+),([\d.]+)(?:,([LR]))? \| (.+)$", row)
            if not r:
                sys.exit(f"画面写真の説明の書き方が違います: {row}")
            n, name, x, y, w, h, side, desc = r.groups()
            x, y, w, h = float(x), float(y), float(w), float(h)
            if x + w > size[0] or y + h > size[1]:
                sys.exit(f"枠が画像からはみ出しています: {row}")
            marks.append(f'<span class="shot-box ct-{n}{" shot-" + side.lower() if side else ""}" style="left:{x / size[0]:.2%};top:{y / size[1]:.2%};'
                         f'width:{w / size[0]:.2%};height:{h / size[1]:.2%}"><i>{n}</i></span>')
            terms.append(f'<li><span class="ct-num ct-{n}">{n}</span><div><b>{inline_md(name)}</b>'
                         f'<span class="ct-desc">{inline_md(desc)}</span></div></li>')
        store.append(f'<div class="shot">\n<div class="shot-view"><div class="shot-image" style="max-width:{size[0]}px">'
                     f'<img src="{path}" alt="{html_lib.escape(alt)}" loading="lazy" decoding="async" '
                     f'width="{size[0]}" height="{size[1]}">'
                     + "".join(marks) + '</div></div>\n<ul class="ct-terms">\n' + "\n".join(terms) + "\n</ul>\n</div>")
        return f'<div data-code-block="{len(store) - 1}"></div>'

    return pattern.sub(repl, src)


def render_quiz(no: int, inner: str) -> str:
    """選択問題を作る。正解の選択肢には [x] を付けておく。"""
    parts = re.split(r"^--- (コード|選択肢|解説)[ \t]*$", inner, flags=re.M)
    sec = {parts[i]: parts[i + 1].strip("\n") for i in range(1, len(parts), 2)}
    choices = re.findall(r"^- \[([ x])\] (.+)$", sec.get("選択肢", ""), re.M)
    right = [i for i, (mark, _) in enumerate(choices) if mark == "x"]
    if len(right) != 1 or not sec.get("解説"):
        sys.exit(f"問題の書き方が違います(正解は1つ、解説は必須): {parts[0].strip()}")
    out = [f'<div class="quiz" data-answer="{right[0] + 1}">',
           f'<p class="quiz-q"><span class="quiz-no">問{no}</span>{inline_md(parts[0])}</p>']
    if sec.get("コード"):
        out.append(f'<pre tabindex="0"><code>{html_lib.escape(sec["コード"], quote=False)}\n</code></pre>')
    out.append('<ol class="quiz-choices">')
    out += [f"<li><span>{inline_md(text)}</span></li>" for _, text in choices]
    out.append(f'</ol>\n<details class="more quiz-answer"><summary>答えを見る</summary>'
               f'<p><b>正解:{chr(65 + right[0])}</b></p><p>{inline_md(sec["解説"])}</p></details>\n</div>')
    return "\n".join(out)


def convert_quiz(src: str, store: list) -> str:
    """:::quiz ... ::: を目印に置き換える。問題の番号は、章(##)ごとに 1 から付ける。"""
    pattern = re.compile(r"^:::quiz[ \t]*\n(.*?)\n:::[ \t]*$", re.M | re.S)

    def repl(m):
        chapter = src[:m.start()].rpartition("\n## ")[2]
        store.append(render_quiz(len(re.findall(r"^:::quiz", chapter, re.M)) + 1, m.group(1)))
        return f'<div data-code-block="{len(store) - 1}"></div>'

    return pattern.sub(repl, src)


def build_toc(body: str) -> str:
    """:::toc を、章(h2)だけを並べた目次に置き換える。

    章の中の「### 1. 見出し」と「### まとめ問題」は目次に出さないが、
    直接リンクできるように id(item1、quiz1 など)を付けておく。
    """
    body = re.sub(r"<h3>(\d+)\. ", r'<h3 id="item\1">\1. ', body)
    n = iter(range(1, 1000))
    body = re.sub(r"<h3>まとめ問題</h3>", lambda m: f'<h3 id="quiz{next(n)}">まとめ問題</h3>', body)
    items = "\n".join(f'<li><a href="#{sid}">{head}</a></li>'
                      for sid, head in re.findall(r'<h2 id="(sec\d+)">(.*?)</h2>', body))
    return body.replace("<p>:::toc</p>", f'<ul class="toc-steps">\n{items}\n</ul>')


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

    codes = []
    body = markdown.markdown(
        convert_more(convert_anim(convert_problems(convert_notes(convert_quiz(convert_shot(convert_code(src, codes), codes, os.path.dirname(os.path.abspath(out_path))), codes))))),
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

    if "<p>:::toc</p>" in body:
        body = build_toc(body)
    body = re.sub(r'<div data-code-block="(\d+)"></div>', lambda m: codes[int(m.group(1))], body)

    out_dir = os.path.dirname(os.path.abspath(out_path))
    css = os.path.relpath(os.path.join(ROOT, "assets", "css", "style.css"), out_dir).replace(os.sep, "/")
    js = os.path.relpath(os.path.join(ROOT, "assets", "js", "doc.js"), out_dir).replace(os.sep, "/")
    theme = os.path.relpath(os.path.join(ROOT, "assets", "js", "theme.js"), out_dir).replace(os.sep, "/")
    phrase = theme.replace("theme.js", "phrase.js")
    anim = ""
    if 'class="anim"' in body:
        js_dir = os.path.relpath(os.path.join(ROOT, "assets", "js"), out_dir).replace(os.sep, "/")
        anim = (f'<script src="{js_dir}/anim-scenes.js"></script>\n'
                f'<script src="{js_dir}/anim.js"></script>\n')
    if 'class="quiz"' in body:
        quiz_js = os.path.relpath(os.path.join(ROOT, "assets", "js", "quiz.js"), out_dir).replace(os.sep, "/")
        anim += f'<script src="{quiz_js}"></script>\n'
    top = os.path.relpath(ROOT, out_dir).replace(os.sep, "/") + "/"

    html = f"""<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="{css}">
<script src="{theme}"></script>
<script src="{phrase}"></script>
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
