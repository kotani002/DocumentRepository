/* アニメーション図の中身(絵コンテ)
 * 動かす仕組みは anim.js。書き方は anim.js の先頭を参照。
 * 色は静止画の図と同じ: 緑の枠 = 自分の PC(Local)、紫の枠 = GitHub(Remote)、黄 = 作業中
 */
window.ANIM_SCENES = window.ANIM_SCENES || {};

/* ---- 3. commit と push の違い ---- */
window.ANIM_SCENES["commit-push"] = {
  title: "commit と push の違い(アニメーション)",
  css: [
    /* C が自分の PC から GitHub へ飛んでいく */
    ".cp-fly { transform: translateY(0); }",
    ".cp-fly.cp-sent { transform: translateY(230px); }"
  ].join("\n"),
  svg: [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 430" font-family="\'Meiryo\',\'Hiragino Sans\',\'Noto Sans JP\',sans-serif">',
    '<defs>',
    '<marker id="cp-m" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto"><path d="M0,1 L14,7 L0,13 z" fill="#37474f"/></marker>',
    '<marker id="cp-o" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto"><path d="M0,1 L14,7 L0,13 z" fill="#f9a825"/></marker>',
    '</defs>',
    '<rect width="600" height="430" fill="#ffffff"/>',

    /* 自分の PC(Local) */
    '<rect x="8" y="20" width="584" height="184" rx="14" fill="#ffffff" stroke="#2e7d32" stroke-width="4"/>',
    '<rect x="194" y="3" width="212" height="34" rx="17" fill="#2e7d32"/><text x="300" y="27" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">自分の PC(Local)</text>',

    /* 編集するファイル */
    '<g data-k="file" class="is-dim">',
    '  <path d="M28,64 h100 l22,22 v84 h-122 z" fill="#ffffff" stroke="#90a4ae" stroke-width="3"/>',
    '  <path d="M128,64 v22 h22" fill="none" stroke="#90a4ae" stroke-width="3"/>',
    '  <text x="89" y="118" font-size="18" font-weight="bold" fill="#212121" text-anchor="middle">login.html</text>',
    '</g>',
    '<text data-k="fileTag" class="is-hidden" x="89" y="152" font-size="17" font-weight="bold" fill="#e65100" text-anchor="middle">✎ 編集中</text>',

    /* commit の矢印 */
    '<g data-k="commitArrow" class="is-hidden">',
    '  <path d="M152,92 Q300,20 400,88" fill="none" stroke="#f9a825" stroke-width="3" stroke-dasharray="7,6" marker-end="url(#cp-o)"/>',
    '  <rect x="236" y="46" width="112" height="32" rx="16" fill="#fff8e1" stroke="#f9a825" stroke-width="2"/>',
    '  <text x="292" y="68" font-size="18" font-weight="bold" fill="#8a5a00" text-anchor="middle" font-family="Consolas,\'Courier New\',monospace">commit</text>',
    '</g>',

    /* 自分の PC の履歴 */
    '<line x1="284" y1="110" x2="316" y2="110" stroke="#37474f" stroke-width="3" marker-end="url(#cp-m)"/>',
    '<circle cx="260" cy="110" r="24" fill="#ffffff" stroke="#607d8b" stroke-width="3"/>',
    '<text x="260" y="118" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">A</text>',
    '<circle cx="340" cy="110" r="24" fill="#ffffff" stroke="#607d8b" stroke-width="3"/>',
    '<text x="340" y="118" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">B</text>',
    '<line data-k="localLine" class="is-hidden" x1="364" y1="110" x2="396" y2="110" stroke="#37474f" stroke-width="3" marker-end="url(#cp-m)"/>',
    '<g data-k="localC" class="anim-pop is-hidden">',
    '  <circle cx="420" cy="110" r="24" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/>',
    '  <text x="420" y="118" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">C</text>',
    '</g>',
    '<text data-k="localNote" class="is-hidden" x="210" y="170" font-size="19" font-weight="bold" fill="#8a5a00">C を自分の PC にセーブした</text>',
    '<text data-k="localNote2" class="is-hidden" x="210" y="194" font-size="16" fill="#546e7a">(まだ自分の PC の中だけ)</text>',

    /* push の通り道 */
    '<g data-k="pushPath" class="is-dim">',
    '  <line x1="420" y1="206" x2="420" y2="312" stroke="#37474f" stroke-width="3" stroke-dasharray="6,5" marker-end="url(#cp-m)"/>',
    '  <rect x="366" y="221" width="108" height="32" rx="16" fill="#ffffff" stroke="#607d8b" stroke-width="2"/>',
    '  <text x="420" y="243" font-size="18" font-weight="bold" fill="#212121" text-anchor="middle" font-family="Consolas,\'Courier New\',monospace">push</text>',
    '</g>',
    '<text data-k="pushNote" class="is-hidden" x="352" y="243" font-size="18" font-weight="bold" fill="#37474f" text-anchor="end">GitHub へ送る →</text>',

    /* GitHub(Remote) */
    '<rect x="8" y="282" width="584" height="140" rx="14" fill="#ffffff" stroke="#6a1b9a" stroke-width="4"/>',
    '<rect x="200" y="265" width="200" height="34" rx="17" fill="#6a1b9a"/><text x="300" y="289" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">GitHub(Remote)</text>',
    '<line x1="284" y1="340" x2="316" y2="340" stroke="#37474f" stroke-width="3" marker-end="url(#cp-m)"/>',
    '<circle cx="260" cy="340" r="24" fill="#ffffff" stroke="#607d8b" stroke-width="3"/>',
    '<text x="260" y="348" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">A</text>',
    '<circle cx="340" cy="340" r="24" fill="#ffffff" stroke="#607d8b" stroke-width="3"/>',
    '<text x="340" y="348" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">B</text>',
    '<g data-k="ghostC" class="is-hidden">',
    '  <circle cx="420" cy="340" r="24" fill="#ffffff" stroke="#90a4ae" stroke-width="3" stroke-dasharray="6,5"/>',
    '  <text x="420" y="348" font-size="22" font-weight="bold" fill="#b0bec5" text-anchor="middle">?</text>',
    '</g>',
    '<text data-k="ghostNote" class="is-hidden" x="210" y="402" font-size="19" font-weight="bold" fill="#78909c">C はまだ届いていない</text>',
    '<line data-k="remoteLine" class="is-hidden" x1="364" y1="340" x2="396" y2="340" stroke="#37474f" stroke-width="3" marker-end="url(#cp-m)"/>',
    '<g data-k="remoteC" class="anim-pop is-hidden">',
    '  <circle cx="420" cy="340" r="24" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/>',
    '  <text x="420" y="348" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">C</text>',
    '</g>',
    '<text data-k="remoteNote" class="is-hidden" x="210" y="402" font-size="19" font-weight="bold" fill="#4a148c">C が届いた。ほかの人も見られる</text>',

    /* 飛んでいく C(push のときだけ見える) */
    '<g data-k="fly" class="cp-fly is-hidden">',
    '  <circle cx="420" cy="110" r="24" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/>',
    '  <text x="420" y="118" font-size="22" font-weight="bold" fill="#212121" text-anchor="middle">C</text>',
    '</g>',
    '</svg>'
  ].join("\n"),
  steps: [
    {
      text: "自分の PC にも GitHub にも、同じ記録 <b>A・B</b> があります。",
      set: {}
    },
    {
      text: "ファイルを編集しました。でも、<b>まだ記録はされていません</b>。",
      set: { file: "is-glow", fileTag: "" }
    },
    {
      text: "<b>commit</b> で、今の状態を <b>自分の PC にセーブ</b> します。履歴に <b>C</b> が増えました。",
      set: { file: "is-dim", fileTag: "is-hidden", commitArrow: "", localLine: "", localC: "is-glow", localNote: "", localNote2: "" }
    },
    {
      text: "でも、GitHub には <b>C がまだありません</b>。ほかの人からは見えない状態です。",
      set: { commitArrow: "is-hidden", localC: "", ghostC: "is-glow", ghostNote: "" }
    },
    {
      text: "<b>push</b> で、C を <b>GitHub に送り</b> ます。",
      set: { localNote: "is-hidden", localNote2: "is-hidden", ghostNote: "is-hidden", ghostC: "", pushPath: "is-glow", pushNote: "", fly: { cls: "", then: "cp-sent" } }
    },
    {
      text: "GitHub にも <b>C</b> が届きました。これで、<b>ほかの人も見られます</b>。",
      set: { pushPath: "is-dim", pushNote: "is-hidden", fly: "is-hidden cp-sent", ghostC: "is-hidden", remoteLine: "", remoteC: "is-glow", remoteNote: "" }
    }
  ]
};

/* ---- 図を描くための小さな部品 ---- */
(function () {
  var FONT = "font-family=\"'Meiryo','Hiragino Sans','Noto Sans JP',sans-serif\"";
  var MONO = "font-family=\"Consolas,'Courier New',monospace\"";

  // commit の丸。kind: "work"(黄) "plain"(白) "ghost"(点線)
  function node(cx, cy, label, kind, attrs, r) {
    r = r || 22;
    var fill = kind === "work" ? "#ffd54f" : "#ffffff";
    var stroke = kind === "work" ? "#f9a825" : kind === "ghost" ? "#90a4ae" : "#607d8b";
    var dash = kind === "ghost" ? ' stroke-dasharray="6,5"' : "";
    var tc = kind === "ghost" ? "#b0bec5" : "#212121";
    return '<g' + (attrs ? " " + attrs : "") + '>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + dash + '/>' +
      '<text x="' + cx + '" y="' + (cy + 7) + '" font-size="20" font-weight="bold" fill="' + tc + '" text-anchor="middle">' + label + '</text></g>';
  }
  // 矢印つきの線
  function line(x1, y1, x2, y2, attrs, marker) {
    return '<line' + (attrs ? " " + attrs : "") + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="#37474f" stroke-width="3" marker-end="url(#' + (marker || "an-m") + ')"/>';
  }
  // ファイルのカード
  function file(x, y, w, name, attrs) {
    return '<g' + (attrs ? " " + attrs : "") + '>' +
      '<path d="M' + x + ',' + y + ' h' + (w - 16) + ' l16,16 v30 h-' + w + ' z" fill="#ffffff" stroke="#90a4ae" stroke-width="3"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 31) + '" font-size="17" font-weight="bold" fill="#212121" text-anchor="middle">' + name + '</text></g>';
  }
  // 操作の名前(丸い札)
  function pill(cx, cy, w, label, attrs, color) {
    color = color || "#607d8b";
    return '<g' + (attrs ? " " + attrs : "") + '>' +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 16) + '" width="' + w + '" height="32" rx="16" fill="#ffffff" stroke="' + color + '" stroke-width="2"/>' +
      '<text x="' + cx + '" y="' + (cy + 6) + '" font-size="17" font-weight="bold" fill="#212121" text-anchor="middle" ' + MONO + '>' + label + '</text></g>';
  }
  function text(x, y, s, attrs, size, color, anchor) {
    return '<text' + (attrs ? " " + attrs : "") + ' x="' + x + '" y="' + y + '" font-size="' + (size || 17) +
      '" font-weight="bold" fill="' + (color || "#37474f") + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + '>' + s + '</text>';
  }
  // 枠(自分の PC = 緑、GitHub = 紫)
  // 名前は枠の上の線に乗せる(ーー[自分の PC(Local)]ーー)
  function frame(x, y, w, h, kind, label) {
    var c = kind === "pc" ? "#2e7d32" : kind === "gh" ? "#6a1b9a" : "#546e7a";
    var ty = y + 16, cx = x + w / 2, lw = 32;
    for (var i = 0; i < label.length; i++) lw += label.charCodeAt(i) > 255 ? 20 : 12;
    return '<rect x="' + x + '" y="' + ty + '" width="' + w + '" height="' + (h - 16) + '" rx="14" fill="#ffffff" stroke="' + c + '" stroke-width="4"/>' +
      '<rect x="' + (cx - lw / 2) + '" y="' + (ty - 17) + '" width="' + lw + '" height="34" rx="17" fill="' + c + '"/>' +
      text(cx, ty + 7, label, "", 20, "#ffffff", "middle");
  }
  function svg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" ' + FONT + '>' +
      '<defs><marker id="an-m" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto"><path d="M0,1 L14,7 L0,13 z" fill="#37474f"/></marker></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="#ffffff"/>' + body.join("") + '</svg>';
  }

  // ほかの資料の図からも使えるように公開する
  window.ANIM_PARTS = { node: node, line: line, file: file, pill: pill, text: text, frame: frame, svg: svg };

  var S = window.ANIM_SCENES;

  /* ---- 4. stage の役割 ---- */
  S["stage"] = {
    title: "stage の役割(アニメーション)",
    css: ".sg-file { transform: translateX(0); } .sg-file.sg-staged { transform: translateX(215px); }",
    svg: svg(600, 400, [
      frame(4, 4, 592, 392, "pc", "自分の PC(Local)"),
      /* 3つの場所 */
      '<rect x="16" y="50" width="164" height="230" rx="10" fill="#f5faff" stroke="#90caf9" stroke-width="2"/>',
      text(98, 76, "作業中のフォルダ", "", 16, "#0d47a1", "middle"),
      text(98, 96, "working directory", "", 12, "#546e7a", "middle"),
      '<rect x="231" y="50" width="164" height="230" rx="10" fill="#fff8e1" stroke="#f9a825" stroke-width="2"/>',
      text(313, 76, "かご(stage)", "", 16, "#8a5a00", "middle"),
      text(313, 96, "次の commit に入るもの", "", 12, "#546e7a", "middle"),
      '<rect x="420" y="50" width="164" height="230" rx="10" fill="#f1f8e9" stroke="#81c784" stroke-width="2"/>',
      text(502, 76, "記録", "", 16, "#1b5e20", "middle"),
      text(502, 96, "local repository", "", 12, "#546e7a", "middle"),
      /* 記録にある A・B */
      line(468, 160, 484, 160), node(450, 160, "A", "plain", "", 17), node(502, 160, "B", "plain", "", 17),
      line(520, 160, 536, 160, 'data-k="sgLine" class="is-hidden"'),
      node(554, 160, "C", "work", 'data-k="sgC" class="anim-pop anim-late is-hidden"', 17),
      text(502, 212, "a.txt だけ記録", 'data-k="sgCNote" class="anim-late is-hidden"', 15, "#8a5a00", "middle"),
      /* ファイル */
      file(38, 120, 120, "a.txt", 'data-k="sgA" class="sg-file"'),
      file(38, 196, 120, "b.txt", 'data-k="sgB"'),
      text(98, 268, "変更あり", 'data-k="sgChanged" class="is-hidden"', 14, "#e65100", "middle"),
      /* 操作 */
      line(184, 165, 226, 165, 'data-k="sgAddArrow" class="is-dim"'),
      line(399, 165, 415, 165, 'data-k="sgCommitArrow" class="is-dim"'),
      pill(205, 312, 80, "add", 'data-k="sgAdd" class="is-dim"'),
      pill(407, 312, 110, "commit", 'data-k="sgCommit" class="is-dim"'),
      text(300, 372, "かごに入れたものだけが、セーブされる", 'data-k="sgSum" class="is-hidden"', 19, "#0d47a1", "middle")
    ]),
    steps: [
      { text: "<b>a.txt</b> と <b>b.txt</b> の2つのファイルを変えました。", set: { sgA: "is-glow", sgB: "is-glow", sgChanged: "" } },
      { text: "<b>add</b> で、記録したい <b>a.txt だけ</b>をかご(stage)に入れます。",
        set: { sgA: { cls: "is-glow", then: "sg-staged" }, sgB: "", sgChanged: "is-hidden", sgAdd: "is-glow", sgAddArrow: "" } },
      { text: "<b>commit</b> すると、かごの中身だけが記録されます。履歴に <b>C</b> が増えました。",
        set: { sgA: "is-hidden sg-staged", sgAdd: "is-dim", sgAddArrow: "is-dim", sgCommit: "is-glow", sgCommitArrow: "", sgLine: "", sgC: "is-glow", sgCNote: "" } },
      { text: "<b>b.txt</b> は記録されずに、作業中のフォルダにそのまま残っています。",
        set: { sgCommit: "is-dim", sgCommitArrow: "is-dim", sgC: "", sgB: "is-glow" } },
      { text: "まとめ:<b>かごに入れたものだけが、セーブされる</b>。関係ない変更が混ざりません。",
        set: { sgB: "", sgSum: "" } }
    ]
  };

  /* ---- 5. branch の仕組み ---- */
  S["branch"] = {
    title: "branch の仕組み(アニメーション)",
    svg: svg(600, 440, [
      frame(4, 4, 592, 222, "pc", "記録(履歴)"),
      /* branch の名札 */
      '<g data-k="brMainTag" class="is-glow"><rect x="20" y="70" width="110" height="34" rx="17" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/>' +
        text(75, 93, "main", "", 17, "#212121", "middle") + '</g>',
      '<g data-k="brFeatTag" class="is-hidden"><rect x="20" y="150" width="150" height="34" rx="17" fill="#ffffff" stroke="#607d8b" stroke-width="2"/>' +
        text(95, 173, "feature/login", "", 16, "#212121", "middle") + '</g>',
      /* 履歴 */
      line(242, 87, 274, 87), node(220, 87, "A", "plain"), node(296, 87, "B", "plain"),
      '<path data-k="brFeatLine" class="is-hidden" d="M312,103 Q330,167 368,167" fill="none" stroke="#37474f" stroke-width="3" marker-end="url(#an-m)"/>',
      node(390, 167, "C", "work", 'data-k="brC" class="anim-pop is-hidden"'),
      line(318, 87, 492, 87, 'data-k="brMergeLine1" class="is-hidden"'),
      line(408, 152, 496, 101, 'data-k="brMergeLine2" class="is-hidden"'),
      node(514, 87, "M", "work", 'data-k="brM" class="anim-pop anim-late is-hidden"'),
      text(514, 132, "合流", 'data-k="brMNote" class="anim-late is-hidden"', 15, "#8a5a00", "middle"),
      /* フォルダの中身 */
      '<rect x="4" y="246" width="592" height="190" rx="14" fill="#f5faff" stroke="#90caf9" stroke-width="3"/>',
      text(20, 278, "フォルダの中身", "", 19, "#0d47a1"),
      text(180, 278, "(今いる branch:main)", 'data-k="brNowMain"', 16, "#546e7a"),
      text(180, 278, "(今いる branch:feature/login)", 'data-k="brNowFeat" class="is-hidden"', 16, "#546e7a"),
      file(40, 310, 160, "index.html", ""),
      file(230, 310, 160, "login.html", 'data-k="brLogin" class="anim-pop is-hidden"'),
      text(310, 400, "見えなくなった(消えてはいない)", 'data-k="brGone" class="is-hidden"', 15, "#78909c", "middle")
    ]),
    steps: [
      { text: "<b>main</b> に記録 A・B があります。フォルダには <b>index.html</b> だけです。", set: {} },
      { text: "作業用の branch <b>feature/login</b> を作って、そこに移ります。(セーブ枠を分ける)",
        set: { brMainTag: "is-dim", brFeatTag: "is-glow", brFeatLine: "", brNowMain: "is-hidden", brNowFeat: "" } },
      { text: "<b>login.html</b> を作って commit。<b>feature/login</b> にだけ <b>C</b> が増えました。",
        set: { brC: "is-glow", brLogin: "is-glow" } },
      { text: "<b>main</b> に切り替えると、<b>login.html</b> がフォルダから見えなくなります。",
        set: { brMainTag: "is-glow", brFeatTag: "", brC: "", brLogin: "is-hidden", brGone: "", brNowMain: "", brNowFeat: "is-hidden" } },
      { text: "<b>feature/login</b> に戻ると、<b>login.html</b> がまた出てきます。記録に残っているからです。",
        set: { brMainTag: "is-dim", brFeatTag: "is-glow", brLogin: "is-glow", brGone: "is-hidden", brNowMain: "is-hidden", brNowFeat: "" } },
      { text: "完成したら <b>merge</b> で main に合流。main にも <b>login.html</b> が入りました。",
        set: { brMainTag: "is-glow", brFeatTag: "", brLogin: "", brNowMain: "", brNowFeat: "is-hidden", brMergeLine1: "", brMergeLine2: "", brM: "is-glow", brMNote: "" } }
    ]
  };

  /* ---- 6. 開発の始めから終わりまでの流れ ---- */
  S["dev-flow"] = {
    title: "開発の始めから終わりまでの流れ(アニメーション)",
    linkTable: true,
    css: ".fw-fly { transform: translateY(0); } .fw-fly.fw-down { transform: translateY(264px); } .fw-fly.fw-up { transform: translateY(-264px); }",
    svg: svg(600, 480, [
      frame(4, 4, 592, 204, "gh", "GitHub(Remote)"),
      frame(4, 268, 592, 208, "pc", "自分の PC(Local)"),
      /* GitHub */
      text(20, 92, "main", "", 16, "#546e7a"),
      line(152, 86, 178, 86), node(130, 86, "A", "plain"), node(200, 86, "B", "plain"),
      text(20, 162, "feature", 'data-k="ghFeatLabel" class="anim-late is-hidden"', 16, "#546e7a"),
      line(214, 101, 282, 145, 'data-k="ghFeatLine" class="anim-late is-hidden"'),
      node(300, 156, "C", "work", 'data-k="ghC" class="anim-pop anim-late is-hidden"'),
      '<g data-k="ghPR" class="anim-pop is-hidden"><rect x="350" y="122" width="232" height="70" rx="10" fill="#e3f2fd" stroke="#1565c0" stroke-width="2.5"/>' +
        text(466, 150, "Pull Request", "", 18, "#0d47a1", "middle") + text(466, 176, "main に合流させてください", "", 14, "#37474f", "middle") + '</g>',
      '<g data-k="ghReview" class="anim-pop is-hidden"><rect x="470" y="40" width="112" height="34" rx="17" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2.5"/>' +
        text(526, 63, "✔ 確認OK", "", 16, "#1b5e20", "middle") + '</g>',
      line(222, 86, 358, 86, 'data-k="ghMLine1" class="is-hidden"'),
      line(316, 140, 362, 101, 'data-k="ghMLine2" class="is-hidden"'),
      node(380, 86, "M", "work", 'data-k="ghM" class="anim-pop anim-late is-hidden"'),
      /* あいだの矢印 */
      '<g data-k="midClone" class="is-hidden">' + line(150, 212, 150, 264) + text(138, 244, "clone", "", 16, "#37474f", "end") + '</g>',
      '<g data-k="midPush" class="is-hidden">' + line(300, 264, 300, 212) + text(312, 244, "push", "", 16, "#37474f") + '</g>',
      '<g data-k="midPull" class="is-hidden">' + line(450, 212, 450, 264) + text(462, 244, "pull", "", 16, "#37474f") + '</g>',
      /* 自分の PC */
      text(300, 380, "まだ何もない", 'data-k="pcEmpty"', 17, "#90a4ae", "middle"),
      text(20, 356, "main", 'data-k="pcMainLabel" class="anim-late is-hidden"', 16, "#546e7a"),
      '<g data-k="pcAB" class="anim-late is-hidden">' + line(152, 350, 178, 350) + node(130, 350, "A", "plain") + node(200, 350, "B", "plain") + '</g>',
      text(20, 426, "feature", 'data-k="pcFeatLabel" class="is-hidden"', 16, "#546e7a"),
      line(214, 365, 282, 409, 'data-k="pcFeatLine" class="is-hidden"'),
      node(300, 420, "C", "work", 'data-k="pcC" class="anim-pop is-hidden"'),
      line(222, 350, 358, 350, 'data-k="pcMLine" class="anim-late is-hidden"'),
      node(380, 350, "M", "work", 'data-k="pcM" class="anim-pop anim-late is-hidden"'),
      /* 飛んでいくもの */
      '<g data-k="flyAB" class="fw-fly is-hidden">' + line(152, 86, 178, 86) + node(130, 86, "A", "plain") + node(200, 86, "B", "plain") + '</g>',
      node(300, 420, "C", "work", 'data-k="flyC" class="fw-fly is-hidden"'),
      node(380, 86, "M", "work", 'data-k="flyM" class="fw-fly is-hidden"')
    ]),
    steps: [
      { text: "GitHub に、みんなで使う repository(記録 A・B)があります。", set: {} },
      { text: "① <b>clone</b>:GitHub の repository を、自分の PC に丸ごとコピーします(最初の1回だけ)。", row: 0,
        set: { midClone: "is-glow", flyAB: { cls: "", then: "fw-down" }, pcEmpty: "is-hidden", pcAB: "", pcMainLabel: "" } },
      { text: "② 作業用の <b>branch</b>(feature)を作って、そこに移ります。", row: 1,
        set: { midClone: "is-dim", flyAB: "is-hidden fw-down", pcFeatLabel: "", pcFeatLine: "" } },
      { text: "③ ファイルを編集して <b>add → commit</b>。自分の PC に <b>C</b> が増えました。", row: 2,
        set: { pcC: "is-glow" } },
      { text: "④ <b>push</b> で、作った branch を GitHub に送ります。", row: 3,
        set: { pcC: "", midPush: "is-glow", flyC: { cls: "", then: "fw-up" }, ghFeatLabel: "", ghFeatLine: "", ghC: "" } },
      { text: "⑤ <b>Pull Request</b> で「main に合流させてください」と頼みます。", row: 4,
        set: { midPush: "is-dim", flyC: "is-hidden fw-up", ghPR: "is-glow" } },
      { text: "⑥ ほかの人に、変更した内容を<b>確認</b>してもらいます(review)。", row: 5,
        set: { ghPR: "", ghReview: "is-glow" } },
      { text: "⑦ 問題なければ <b>merge</b>。GitHub の main に合流しました(<b>M</b>)。", row: 6,
        set: { ghPR: "is-hidden", ghReview: "is-hidden", ghMLine1: "", ghMLine2: "", ghM: "is-glow" } },
      { text: "⑧ <b>pull</b> で自分の PC の main も最新にして、使い終わった branch を消します。次の作業は ② から。", row: 7,
        set: { ghM: "", ghMLine2: "is-hidden", ghC: "is-hidden", ghFeatLine: "is-hidden", ghFeatLabel: "is-hidden",
               midPull: "is-glow", flyM: { cls: "", then: "fw-down" }, pcMLine: "", pcM: "is-glow",
               pcC: "is-hidden", pcFeatLine: "is-hidden", pcFeatLabel: "is-hidden" } }
    ]
  };
})();

/* ======== 2.Git入門 の図 ======== */
(function () {
  var P = window.ANIM_PARTS, S = window.ANIM_SCENES;
  var node = P.node, line = P.line, file = P.file, pill = P.pill, text = P.text, frame = P.frame, svg = P.svg;
  // 名札(branch の名前や「今ここ」)
  function tag(cx, cy, w, label, attrs, kind) {
    var c = kind === "work" ? ["#ffd54f", "#f9a825"] : kind === "remote" ? ["#e3f2fd", "#1565c0"] : ["#ffffff", "#607d8b"];
    return '<g' + (attrs ? " " + attrs : "") + '><rect x="' + (cx - w / 2) + '" y="' + (cy - 14) + '" width="' + w + '" height="28" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/>' +
      text(cx, cy + 6, label, "", 15, "#212121", "middle") + '</g>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }

  /* ---- 2. commit とは:変更が通る4つの場所 ---- */
  S["commit-flow"] = {
    title: "変更が通る4つの場所(アニメーション)",
    css: ".cf-a { transform: translate(0,0); } .cf-a.cf-staged { transform: translateX(196px); } .cf-fly { transform: translateY(0); } .cf-fly.cf-sent { transform: translateY(190px); }",
    svg: svg(600, 420, [
      frame(4, 4, 592, 228, "pc", "自分の PC(Local)"),
      box(16, 48, 176, 140, "#f5faff", "#90caf9"), text(104, 72, "作業中のフォルダ", "", 17, "#0d47a1", "middle"),
      box(212, 48, 176, 140, "#fff8e1", "#f9a825"), text(300, 72, "stage(かご)", "", 17, "#8a5a00", "middle"),
      box(408, 48, 176, 140, "#f1f8e9", "#81c784"), text(496, 72, "自分の PC の記録", "", 17, "#1b5e20", "middle"),
      line(456, 140, 478, 140), node(440, 140, "A", "plain", "", 16), node(496, 140, "B", "plain", "", 16),
      line(512, 140, 534, 140, 'data-k="cfLine" class="is-hidden"'),
      node(552, 140, "C", "work", 'data-k="cfC" class="anim-pop anim-late is-hidden"', 16),
      file(44, 108, 120, "a.txt", 'data-k="cfA" class="cf-a"'),
      line(194, 210, 210, 210, 'data-k="cfAddLine" class="is-dim"'), pill(202, 210, 64, "add", 'data-k="cfAdd" class="is-dim"'),
      line(390, 210, 406, 210, 'data-k="cfComLine" class="is-dim"'), pill(398, 210, 92, "commit", 'data-k="cfCom" class="is-dim"'),
      frame(4, 272, 592, 144, "gh", "GitHub(Remote)"),
      line(456, 330, 478, 330), node(440, 330, "A", "plain", "", 16), node(496, 330, "B", "plain", "", 16),
      line(512, 330, 534, 330, 'data-k="cfRLine" class="anim-late is-hidden"'),
      node(552, 330, "C", "work", 'data-k="cfRC" class="anim-pop anim-late is-hidden"', 16),
      '<g data-k="cfPush" class="is-dim">' + line(552, 236, 552, 310) + pill(486, 252, 76, "push", "") + '</g>',
      text(300, 392, "作業中 → stage → 自分の PC の記録 → GitHub", 'data-k="cfSum" class="is-hidden"', 17, "#0d47a1", "middle"),
      node(552, 140, "C", "work", 'data-k="cfFly" class="cf-fly is-hidden"', 16)
    ]),
    steps: [
      { text: "<b>作業中のフォルダ</b>で、a.txt を編集しました。", set: { cfA: "is-glow" } },
      { text: "<b>add</b> で、a.txt を <b>stage(かご)</b>に入れます。", set: { cfA: { cls: "is-glow", then: "cf-staged" }, cfAdd: "is-glow", cfAddLine: "" } },
      { text: "<b>commit</b> で、かごの中身を<b>自分の PC の記録</b>にセーブします。C が増えました。",
        set: { cfA: "is-hidden cf-staged", cfAdd: "is-dim", cfAddLine: "is-dim", cfCom: "is-glow", cfComLine: "", cfLine: "", cfC: "is-glow" } },
      { text: "<b>push</b> で、C を <b>GitHub</b> に送ります。",
        set: { cfCom: "is-dim", cfComLine: "is-dim", cfC: "", cfPush: "is-glow", cfFly: { cls: "", then: "cf-sent" }, cfRLine: "", cfRC: "is-glow" } },
      { text: "まとめ:変更は <b>作業中 → stage → 自分の PC の記録 → GitHub</b> の順に進みます。",
        set: { cfPush: "is-dim", cfFly: "is-hidden cf-sent", cfRC: "", cfSum: "" } }
    ]
  };

  /* ---- 4. push とは(送れないときも) ---- */
  S["push"] = {
    title: "push(アニメーション)",
    css: ".ps-fly { transform: translateY(0); } .ps-fly.ps-sent { transform: translateY(230px); } .ps-fly.ps-half { transform: translateY(105px); } .ps-up { transform: translateY(0); } .ps-up.ps-got { transform: translate(0,-170px); }",
    svg: svg(600, 450, [
      frame(4, 4, 592, 206, "pc", "自分の PC(Local)"),
      line(132, 100, 158, 100), line(202, 100, 228, 100), line(272, 100, 298, 100),
      node(110, 100, "A", "plain"), node(180, 100, "B", "plain"), node(250, 100, "C", "plain"), node(320, 100, "D", "work"),
      line(342, 100, 368, 100, 'data-k="psFLine" class="is-hidden"'),
      node(390, 100, "F", "work", 'data-k="psF" class="anim-pop is-hidden"'),
      text(390, 146, "自分の F", 'data-k="psFNote" class="is-hidden"', 16, "#8a5a00", "middle"),
      node(390, 172, "E", "plain", 'data-k="psPE" class="anim-pop anim-late is-hidden"'),
      line(410, 162, 444, 116, 'data-k="psML1" class="anim-late is-hidden"'), line(412, 100, 438, 100, 'data-k="psML2" class="anim-late is-hidden"'),
      node(460, 100, "M", "work", 'data-k="psM" class="anim-pop anim-late is-hidden"'),
      frame(4, 260, 592, 186, "gh", "GitHub(Remote)"),
      line(132, 330, 158, 330), line(202, 330, 228, 330), line(272, 330, 298, 330),
      node(110, 330, "A", "plain"), node(180, 330, "B", "plain"), node(250, 330, "C", "plain"),
      node(320, 330, "D", "ghost", 'data-k="psGhost"'),
      node(320, 330, "D", "work", 'data-k="psRD" class="anim-pop anim-late is-hidden"'),
      text(300, 410, "up to date(手元と同じ)", 'data-k="psSame" class="is-hidden"', 16, "#4a148c", "middle"),
      line(342, 330, 368, 330, 'data-k="psELine" class="is-hidden"'),
      node(390, 330, "E", "plain", 'data-k="psE" class="anim-pop is-hidden"'),
      text(390, 376, "ほかの人の E", 'data-k="psENote" class="is-hidden"', 16, "#546e7a", "middle"),
      line(412, 330, 438, 330, 'data-k="psRMLine" class="anim-late is-hidden"'),
      node(460, 330, "M", "work", 'data-k="psRM" class="anim-pop anim-late is-hidden"'),
      text(520, 336, "✔ 送れた", 'data-k="psOK" class="anim-late is-hidden"', 16, "#2e7d32"),
      '<g data-k="psArrow" class="is-dim">' + line(530, 214, 530, 256) + text(518, 242, "push", "", 17, "#37474f", "end") + '</g>',
      '<g data-k="psRej" class="anim-pop anim-late is-hidden"><rect x="250" y="216" width="220" height="38" rx="19" fill="#ffebee" stroke="#c62828" stroke-width="2.5"/>' +
        text(360, 241, "✖ rejected(拒否)", "", 17, "#b71c1c", "middle") + '</g>',
      node(320, 100, "D", "work", 'data-k="psFlyD" class="ps-fly is-hidden"'),
      node(390, 100, "F", "work", 'data-k="psFlyF" class="ps-fly is-hidden"'),
      node(390, 342, "E", "plain", 'data-k="psFlyE" class="ps-up is-hidden"')
    ]),
    steps: [
      { text: "自分の PC には <b>D</b> がありますが、GitHub にはまだありません。", set: { psGhost: "is-glow" } },
      { text: "<b>push</b> で、D を GitHub に送ります。", set: { psGhost: "", psArrow: "is-glow", psFlyD: { cls: "", then: "ps-sent" }, psRD: "" } },
      { text: "手元と GitHub が同じになりました(<b>up to date</b>)。", set: { psArrow: "is-dim", psFlyD: "is-hidden ps-sent", psGhost: "is-hidden", psSame: "" } },
      { text: "別の日:<b>ほかの人が E</b> を push しました。あなたは手元で <b>F</b> を作りました。",
        set: { psSame: "is-hidden", psELine: "", psE: "is-glow", psENote: "", psFLine: "", psF: "is-glow", psFNote: "" } },
      { text: "このまま push すると <b>rejected(拒否)</b>。GitHub のほうが先に進んでいるからです。",
        set: { psE: "", psArrow: "is-glow", psFlyF: { cls: "", then: "ps-half" }, psRej: "is-glow" } },
      { text: "先に <b>pull</b> で E を取り込みます。手元で F と E が合流しました(M)。",
        set: { psArrow: "is-dim", psFlyF: "is-hidden ps-half", psRej: "is-hidden", psFNote: "is-hidden", psFlyE: { cls: "", then: "ps-got" }, psPE: "", psML1: "", psML2: "", psM: "is-glow" } },
      { text: "もう一度 <b>push</b> すると、今度は送れます。<b>force push(強制上書き)はしない</b>でください。",
        set: { psFlyE: "is-hidden ps-got", psM: "", psArrow: "is-glow", psRMLine: "", psRM: "is-glow", psOK: "" } }
    ]
  };

  /* ---- 5. merge とは(2つの場面) ---- */
  S["merge"] = {
    title: "merge(アニメーション)",
    css: ".mg-t1 { transform: translate(0,0); } .mg-t1.mg-ff { transform: translate(80px,60px); } .mg-t2 { transform: translate(0,0); } .mg-t2.mg-go { transform: translateX(90px); }",
    svg: svg(600, 450, [
      frame(4, 4, 592, 442, "pc", "自分の PC(Local)"),
      '<g data-k="mgCase1">',
      text(20, 66, "場面1:main に新しい commit がない", "", 16, "#0d47a1"),
      line(162, 120, 188, 120), node(140, 120, "A", "plain"), node(210, 120, "B", "plain"),
      '<path d="M224,136 Q240,180 268,180" fill="none" stroke="#37474f" stroke-width="3" marker-end="url(#an-m)"/>',
      node(290, 180, "C", "work"), tag(380, 180, 96, "feature", ""),
      text(370, 130, "fast-forward(進めるだけ)", 'data-k="mgFF" class="anim-late is-hidden"', 17, "#8a5a00"),
      '</g>',
      tag(210, 86, 76, "main", 'data-k="mgMain1" class="mg-t1"', "work"),
      '<g data-k="mgCase2" class="is-hidden">',
      text(20, 262, "場面2:main にも新しい commit がある", "", 16, "#0d47a1"),
      line(162, 316, 188, 316), line(232, 316, 268, 316),
      node(140, 316, "A", "plain"), node(210, 316, "B", "plain"), node(290, 316, "D", "plain"),
      '<path d="M224,332 Q240,390 268,390" fill="none" stroke="#37474f" stroke-width="3" marker-end="url(#an-m)"/>',
      node(290, 390, "C", "work"), tag(380, 404, 96, "feature", 'data-k="mgFeat2"'),
      '</g>',
      line(312, 316, 358, 316, 'data-k="mgL1" class="is-hidden"'), line(308, 378, 362, 330, 'data-k="mgL2" class="is-hidden"'),
      node(380, 316, "M", "work", 'data-k="mgM" class="anim-pop anim-late is-hidden"'),
      '<g data-k="mgMNote" class="anim-late is-hidden">' + text(414, 314, "merge commit", "", 17, "#8a5a00") + text(414, 336, "が増える", "", 17, "#8a5a00") + '</g>',
      tag(290, 282, 76, "main", 'data-k="mgMain2" class="mg-t2 is-hidden"', "work")
    ]),
    steps: [
      { text: "場面1:feature で <b>C</b> を作りました。main には新しい commit がありません。", set: {} },
      { text: "main に切り替えて feature を merge すると、main の名札が C まで<b>進むだけ</b>です(<b>fast-forward</b>)。",
        set: { mgMain1: { cls: "is-glow", then: "mg-ff" }, mgFF: "" } },
      { text: "場面2:今度は、main にも <b>D</b> が増えています。",
        set: { mgCase1: "is-dim", mgMain1: "is-dim mg-ff", mgFF: "is-hidden", mgCase2: "", mgMain2: "" } },
      { text: "merge すると、2本の流れをつなぐ <b>merge commit(M)</b>が増え、main の名札が M に進みます。",
        set: { mgL1: "", mgL2: "", mgM: "is-glow", mgMNote: "", mgMain2: { cls: "is-glow", then: "mg-go" } } },
      { text: "merge で変わるのは<b>今いる branch(main)だけ</b>。feature は変わりません。",
        set: { mgM: "", mgMain2: "mg-go", mgFeat2: "is-glow" } }
    ]
  };

  /* ---- 6. fetch と pull ---- */
  S["fetch-pull"] = {
    title: "fetch と pull(アニメーション)",
    css: ".fp-f { transform: translateY(0); } .fp-f.fp-down { transform: translateY(200px); } .fp-p { transform: translateY(0); } .fp-p.fp-down2 { transform: translateY(90px); }",
    svg: svg(600, 460, [
      frame(4, 4, 592, 156, "gh", "GitHub(Remote)"),
      text(24, 96, "main", "", 16, "#546e7a"),
      line(202, 90, 218, 90), line(262, 90, 278, 90), line(322, 90, 338, 90),
      node(180, 90, "A", "plain", "", 20), node(240, 90, "B", "plain", "", 20), node(300, 90, "C", "plain", "", 20),
      node(360, 90, "D", "work", 'data-k="fpD"', 20),
      text(392, 96, "← ほかの人が push", 'data-k="fpDNote"', 17, "#8a5a00"),
      frame(4, 210, 592, 246, "pc", "自分の PC(Local)"),
      text(24, 284, "origin/main", "", 16, "#1565c0"), text(24, 304, "(GitHub の控え)", "", 14, "#546e7a"),
      line(202, 290, 218, 290), line(262, 290, 278, 290),
      node(180, 290, "A", "plain", "", 20), node(240, 290, "B", "plain", "", 20), node(300, 290, "C", "plain", "", 20),
      line(322, 290, 338, 290, 'data-k="fpL1" class="anim-late is-hidden"'),
      node(360, 290, "D", "work", 'data-k="fpD1" class="anim-pop anim-late is-hidden"', 20),
      text(24, 374, "main", "", 16, "#1b5e20"), text(24, 394, "(作業中)", "", 14, "#546e7a"),
      line(202, 380, 218, 380), line(262, 380, 278, 380),
      node(180, 380, "A", "plain", "", 20), node(240, 380, "B", "plain", "", 20), node(300, 380, "C", "plain", "", 20),
      line(322, 380, 338, 380, 'data-k="fpL2" class="anim-late is-hidden"'),
      node(360, 380, "D", "work", 'data-k="fpD2" class="anim-pop anim-late is-hidden"', 20),
      text(392, 386, "C のまま", 'data-k="fpStay" class="is-hidden"', 17, "#78909c"),
      text(392, 386, "D まで進んだ", 'data-k="fpGo" class="anim-late is-hidden"', 17, "#1b5e20"),
      '<g data-k="fpFetch" class="is-dim">' + line(470, 164, 470, 270) + pill(530, 192, 80, "fetch", "") + '</g>',
      '<g data-k="fpPull" class="is-dim">' + line(470, 306, 470, 362) + pill(530, 334, 70, "pull", "") + '</g>',
      node(360, 90, "D", "work", 'data-k="fpFly" class="fp-f is-hidden"', 20),
      node(360, 290, "D", "work", 'data-k="fpFly2" class="fp-p is-hidden"', 20)
    ]),
    steps: [
      { text: "ほかの人が <b>D</b> を push しました。GitHub の main が、手元より先に進んでいます。", set: { fpD: "is-glow" } },
      { text: "<b>fetch</b> で、GitHub の最新を見に行きます。", set: { fpD: "", fpFetch: "is-glow", fpFly: { cls: "", then: "fp-down" }, fpL1: "", fpD1: "is-glow" } },
      { text: "fetch で変わるのは<b>控え(origin/main)だけ</b>。作業中の main は <b>C のまま</b>です。",
        set: { fpFetch: "is-dim", fpFly: "is-hidden fp-down", fpD1: "", fpStay: "" } },
      { text: "<b>pull</b> は、fetch に加えて、作業中の main にも取り込みます(<b>pull = fetch + merge</b>)。",
        set: { fpStay: "is-hidden", fpPull: "is-glow", fpFly2: { cls: "", then: "fp-down2" }, fpL2: "", fpD2: "is-glow", fpGo: "" } },
      { text: "これで作業中の main も D まで進みました。迷ったら、まず <b>fetch</b> で確かめてから取り込むのが安全です。",
        set: { fpPull: "is-dim", fpFly2: "is-hidden fp-down2", fpD2: "" } }
    ]
  };

  /* ---- 7. 逆 merge ---- */
  S["reverse-merge"] = {
    title: "逆 merge(アニメーション)",
    svg: svg(600, 400, [
      frame(4, 4, 592, 392, "pc", "自分の PC(Local)"),
      tag(70, 100, 92, "main", 'data-k="rmMainTag"'),
      tag(84, 210, 120, "feature", 'data-k="rmFeatTag" class="is-glow"', "work"),
      text(84, 248, "今いる branch", 'data-k="rmHere"', 15, "#8a5a00", "middle"),
      line(222, 100, 248, 100), node(200, 100, "A", "plain"), node(270, 100, "B", "plain"),
      '<path d="M284,116 Q300,210 328,210" fill="none" stroke="#37474f" stroke-width="3" marker-end="url(#an-m)"/>',
      node(350, 210, "C", "work", 'data-k="rmC"'),
      line(292, 100, 328, 100, 'data-k="rmDLine" class="is-hidden"'),
      node(350, 100, "D", "plain", 'data-k="rmD" class="anim-pop is-hidden"'),
      text(380, 80, "ほかの人が main に追加", 'data-k="rmDNote" class="is-hidden"', 16, "#546e7a"),
      line(368, 114, 432, 196, 'data-k="rmL1" class="is-hidden"'), line(372, 210, 428, 210, 'data-k="rmL2" class="is-hidden"'),
      node(450, 210, "M", "work", 'data-k="rmM" class="anim-pop anim-late is-hidden"'),
      text(450, 256, "main の最新が入った", 'data-k="rmMNote" class="anim-late is-hidden"', 16, "#8a5a00", "middle"),
      text(300, 330, "conflict があれば、ここ(自分の branch)で直せる", 'data-k="rmSum" class="is-hidden"', 17, "#0d47a1", "middle"),
      text(300, 360, "そのあと Pull Request で main へ", 'data-k="rmSum2" class="is-hidden"', 17, "#546e7a", "middle")
    ]),
    steps: [
      { text: "feature で <b>C</b> を作業中です。", set: { rmC: "is-glow" } },
      { text: "その間に、ほかの人が main に <b>D</b> を追加しました。", set: { rmC: "", rmDLine: "", rmD: "is-glow", rmDNote: "" } },
      { text: "<b>feature にいるまま</b>、main を merge します(<b>逆 merge</b>)。",
        set: { rmD: "", rmL1: "", rmL2: "", rmM: "is-glow", rmMNote: "" } },
      { text: "feature に最新の main(D)が入りました。<b>main は変わりません</b>。", set: { rmM: "", rmMainTag: "is-dim" } },
      { text: "conflict があれば、ここで<b>自分の branch の上で</b>直せます。そのあと Pull Request で main に合流します。",
        set: { rmMainTag: "", rmSum: "", rmSum2: "" } }
    ]
  };

  /* ---- 11. reset と revert ---- */
  S["reset-revert"] = {
    title: "reset と revert(アニメーション)",
    css: ".rr-head { transform: translateX(0); } .rr-head.rr-b { transform: translateX(-80px); } .rr-head.rr-c2 { transform: translateX(80px); }",
    svg: svg(600, 430, [
      frame(4, 4, 592, 220, "pc", "記録(履歴)"),
      text(30, 76, "reset(Hard)", 'data-k="rrResetLabel" class="is-hidden"', 17, "#c62828"),
      text(30, 76, "revert", 'data-k="rrRevertLabel" class="is-hidden"', 17, "#1565c0"),
      line(192, 130, 218, 130), line(272, 130, 298, 130, 'data-k="rrBC"'),
      node(170, 130, "A", "plain"), node(250, 130, "B", "plain"),
      '<g data-k="rrC">' + '<circle cx="330" cy="130" r="22" fill="#ffebee" stroke="#c62828" stroke-width="3"/>' + text(330, 137, "C", "", 20, "#b71c1c", "middle") + '</g>',
      text(330, 176, "C(間違い)", 'data-k="rrCNote"', 16, "#b71c1c", "middle"),
      text(330, 200, "履歴から外れる", 'data-k="rrGone" class="anim-late is-hidden"', 16, "#78909c", "middle"),
      line(352, 130, 388, 130, 'data-k="rrC2Line" class="is-hidden"'),
      node(410, 130, "C'", "work", 'data-k="rrC2" class="anim-pop is-hidden"'),
      text(410, 200, "C を打ち消す", 'data-k="rrC2Note" class="is-hidden"', 16, "#8a5a00", "middle"),
      tag(330, 84, 84, "今ここ", 'data-k="rrHead" class="rr-head"', "work"),
      '<rect x="4" y="244" width="592" height="182" rx="14" fill="#f5faff" stroke="#90caf9" stroke-width="3"/>',
      text(20, 276, "フォルダの中身", "", 18, "#0d47a1"),
      file(30, 300, 150, "a.txt", ""), file(220, 300, 150, "b.txt", ""),
      file(410, 300, 150, "c.txt", 'data-k="rrCtxt"'),
      text(300, 400, "reset は履歴ごと戻す / revert は履歴を残して打ち消す", 'data-k="rrSum" class="is-hidden"', 16, "#0d47a1", "middle")
    ]),
    steps: [
      { text: "A・B・<b>C(間違い)</b>の3つの commit があります。C を取り消したい場面です。", set: { rrC: "is-glow" } },
      { text: "<b>reset(Hard)</b>で B に戻すと、「今ここ」が B に戻り、C は<b>履歴から外れます</b>。",
        set: { rrC: "is-dim", rrBC: "is-dim", rrCNote: "is-dim", rrResetLabel: "", rrHead: { cls: "is-glow", then: "rr-b" }, rrGone: "", rrCtxt: "is-hidden" } },
      { text: "reset は履歴を書き換えるので、<b>まだ push していないとき</b>に使います。", set: { rrHead: "rr-b" } },
      { text: "(元に戻して)今度は <b>revert</b>。C を打ち消す <b>C'</b> を、新しく追加します。",
        set: { rrC: "", rrBC: "", rrCNote: "", rrResetLabel: "is-hidden", rrRevertLabel: "", rrGone: "is-hidden", rrCtxt: "", rrHead: { cls: "is-glow", then: "rr-c2" }, rrC2Line: "", rrC2: "is-glow", rrC2Note: "" } },
      { text: "C は<b>履歴に残ったまま</b>、c.txt は消えました。<b>push 済みでも安全</b>に取り消せます。",
        set: { rrHead: "rr-c2", rrC2: "", rrCtxt: "is-hidden" } },
      { text: "まとめ:<b>reset は履歴ごと戻す</b>、<b>revert は履歴を残して打ち消す</b>。",
        set: { rrSum: "" } }
    ]
  };
})();
