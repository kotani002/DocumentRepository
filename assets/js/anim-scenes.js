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
    '<rect x="8" y="8" width="584" height="196" rx="14" fill="#ffffff" stroke="#2e7d32" stroke-width="4"/>',
    '<text x="24" y="40" font-size="20" font-weight="bold" fill="#1b5e20">自分の PC(Local)</text>',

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
    '<rect x="8" y="270" width="584" height="152" rx="14" fill="#ffffff" stroke="#6a1b9a" stroke-width="4"/>',
    '<text x="24" y="302" font-size="20" font-weight="bold" fill="#4a148c">GitHub(Remote)</text>',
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
  function frame(x, y, w, h, kind, label) {
    var c = kind === "pc" ? ["#2e7d32", "#1b5e20"] : ["#6a1b9a", "#4a148c"];
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#ffffff" stroke="' + c[0] + '" stroke-width="4"/>' +
      text(x + 16, y + 30, label, "", 19, c[1]);
  }
  function svg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" ' + FONT + '>' +
      '<defs><marker id="an-m" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto"><path d="M0,1 L14,7 L0,13 z" fill="#37474f"/></marker></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="#ffffff"/>' + body.join("") + '</svg>';
  }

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
