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
