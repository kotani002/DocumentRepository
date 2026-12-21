# 資料置き場

学習メモや資料を HTML でまとめ、GitHub Pages で公開するためのリポジトリです。
公開用のブランチは `release` です(GitHub Pages はこのブランチを表示します)。

## フォルダ構成

```
.
├─ index.html              資料トップ(資料の一覧)
├─ .nojekyll               GitHub Pages でそのまま HTML を表示する設定
├─ assets/
│  ├─ css/style.css        全資料で共通のスタイル(青・白・黄色)
│  └─ js/
│     ├─ tabs.js           資料トップのタブ切り替え
│     ├─ doc.js            資料ページ用(スマホでの表表示・「↑ 目次」ボタン)
│     └─ quiz.js           選択問題(:::quiz)
├─ templates/
│  └─ doc-template.html    新しい資料のひな形
├─ tools/
│  └─ md2html.py           Markdown を HTML に変換するスクリプト
└─ docs/
   ├─ git/                 「2.Git入門」(資料1つにつきフォルダ1つ)
   │  ├─ index.html        資料の本体
   │  ├─ git-study.md      元の Markdown(編集用)
   │  └─ images/           その資料で使う画像
   ├─ naze-nani-git/       「1.Gitの概念」(同じ構成)
   └─ unity-csharp/        「Unity用のC#基礎」(画像なし)
```

## 新しい資料を追加する手順

1. `docs/` の下に、資料名のフォルダを作る(例: `docs/unity-webgl/`)
2. `templates/doc-template.html` を、そのフォルダに `index.html` としてコピーする
3. 中身を書き換え、画像は同じフォルダの `images/` に置く
4. 資料トップ `index.html` の、該当する分類のタブ(例: Git)に `<li class="card">` を1つ追加する。新しい分類は、タブのボタンと `<section class="tab-panel">` を1組追加する
5. `git add .` → `git commit` → `git push` し、`release` ブランチに入ると公開される

## Markdown から HTML を作る

資料を Markdown で書いた場合は、変換スクリプトで共通スタイルの HTML にできます。
`:::note` 記法(補足・注意・警告などのボックス)と、`:::more` 記法(開閉できるボックス)にも対応しています。

```bash
pip install markdown
python tools/md2html.py docs/git/git-study.md docs/git/index.html
```

| 書き方 | 表示 | 使いどころ |
|---|---|---|
| `:::note info` | 青のボックス(補足) | 補足説明、豆知識 |
| `:::note warn` | 黄のボックス(注意) | 間違えやすい点、消える操作 |
| `:::note alert` | 赤のボックス(警告) | 情報漏えいなど重大なこと |
| `:::note point` | 黄色の太字ボックス(ひとことで) | 章の最初に置く、1行の結論 |
| `:::more 見出し` | 開閉できるボックス(最初は閉じている) | 初心者は読まなくてよい、くわしい説明 |

内容は、前後を `:::note`(または `:::more 見出し`)と `:::` の行で挟みます。`:::more` の中には `:::note` を書けます。

### アニメーション図(`:::anim`)

ボタンで1コマずつ進む図を入れられます。中には静止画を書いておきます(JavaScript が動かないときは、静止画がそのまま表示されます)。

```
:::anim commit-push
![commitとpushの違い](images/git_commit_push.svg)
:::
```

- 図の中身とコマの説明は `assets/js/anim-scenes.js` に書く(書き方は `assets/js/anim.js` の先頭)
- 動かす仕組みは `assets/js/anim.js`(すべての図で共通)
- `:::anim` があるページだけ、この2つの JavaScript が読み込まれる

### 用語つきのコード(`:::code`)

コードの中の用語に番号と色を付けて、下の説明と対応させられます。

```
:::code HP を覚えておく
int [[1:hp]] = 100;
Debug.Log(hp);
--- 結果
100
--- 用語
1 変数 | `hp` という名前の箱
:::
```

- `[[番号:コード]]` で囲んだ部分に、番号(1〜5)と色が付く。同じ番号を何度使ってもよい
- `--- 結果` は「Console の表示」の欄(なくてもよい)
- `--- 用語` は `番号 用語の名前 | 説明`。コードの番号と合っていないと、変換が止まって知らせる

### 選択問題(`:::quiz`)

選択肢を押すと、正解・不正解が分かる問題を作れます(正解すると解説が開きます)。

```
:::quiz
Console に表示されるのはどれですか？
--- コード
Debug.Log(9 / 2);
--- 選択肢
- [ ] 4.5
- [x] 4
- [ ] 5
--- 解説
整数どうしの割り算は、小数点以下が消えます。
:::
```

- 正解の選択肢に `[x]` を付ける(1つだけ)。`--- コード` はなくてもよい
- 問題の番号は、章ごとに自動で付く
- 動かす仕組みは `assets/js/quiz.js`(`:::quiz` があるページだけ読み込まれる)

### 章ごとの目次(`:::toc`)

`## 目次` の下に `:::toc` とだけ書くと、`##` の章と `### 1. 見出し` の項目から、目次を自動で作ります。`### まとめ問題` も目次に入ります。

### 画像の自動の設定

変換スクリプトは、画像に次の設定を自動で付けます。

| 画像 | 付く設定 |
|---|---|
| 写真(PNG・JPEG・WebP) | 表示する直前に読み込む(`loading="lazy"`)。幅と高さを書く(読み込んだときに本文がずれない)。スマホでは画面の幅に合わせる |
| SVG の図で、同じ名前の `○○_sp.svg` がある | 幅 640px 以下では `○○_sp.svg`(スマホ用の図)に切り替える |

## GitHub Pages の設定

1. リポジトリの Settings → Pages を開く
2. Branch に `release` を選び、フォルダは `/ (root)` にして保存する
3. 数分後に `https://ユーザー名.github.io/リポジトリ名/` で表示される

> 無料プランでは、リポジトリを public にすると Pages を使えます。
