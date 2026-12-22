/* 日本語を、言葉の切れ目で改行する(すべてのページで共通。<head> の中で読み込む)。
   - 言葉の切れ目に「改行してよい印」<wbr> を入れ、ほかの場所では改行しない(style.css の .phrase-js)
   - 「commit と」「」を」のような助詞は、前の言葉から離さない(行の先頭が「と」「を」にならない)
   JS が動かないときや古いブラウザでは、ブラウザの機能(word-break: auto-phrase)か、ふつうの改行で表示される */
(function () {
  if (!window.Intl || !Intl.Segmenter) return;
  var segmenter = new Intl.Segmenter("ja", { granularity: "word" });
  var CONTENT = /^[一-龠々〆ヵヶァ-ヴーｦ-ﾟA-Za-z0-9０-９Ａ-Ｚａ-ｚ]/;
  var OPEN = /[「『(（【\[［〈《“]$/;
  // ひらがなだけでも、前で改行してよい言葉(「こと」「ほう」「ため」などは、前の言葉とつなげて読むので入れない)
  var HEADS = /^(これ|それ|どれ|ここ|そこ|どこ|この|その|どの|もう|まだ|まず|すぐ|よく|また|ほか|できる|たくさん|そのまま|すべて)/;

  // 後ろの漢字とつながって1つの言葉になる形(切り+取る、直し+方、まとめ+問題 など)
  var STEM = /^([一-龠]{1,2}[きしちみりぎじびえけせねめれげぜべ]|まとめ|ほめ)$/;
  function joins(prev, w) {
    return /^[一-龠]/.test(w) && (STEM.test(prev) && prev !== "同じ" || prev === "か" && /^[所月国]/.test(w));
  }

  // 文章の中の、改行してよい位置を返す
  function breaks(text) {
    var out = [], prev = "";
    Array.from(segmenter.segment(text)).forEach(function (s) {
      var w = s.segment, ok = false;
      if (prev && !/\s$/.test(prev) && !OPEN.test(prev) && !/^[おご]$/.test(prev) && !joins(prev, w)) {
        if (/^[「『(（【［〈《“]/.test(w)) ok = true;
        else if (/[、。!?！？)）」』】］〉》”:：・→]$/.test(prev)) ok = CONTENT.test(w) || /^[ぁ-ん]/.test(w) && /[、。!?！？:：]$/.test(prev);
        else if (/[ぁ-ん]$/.test(prev)) ok = CONTENT.test(w) || HEADS.test(w) || prev === "を" && /^[ぁ-ん]/.test(w);
        else ok = HEADS.test(w) && !/^できる/.test(w);
      }
      if (ok) out.push(s.index);
      prev = w;
    });
    return out;
  }

  // 1つの段落の中の文字(太字やコードで分かれていてもよい)を、つなげて調べる
  function flush(run) {
    // 改行を禁止する、見えない文字を入れる:「」です」「C#基礎」「3.クッキー」
    run.forEach(function (n) {
      if (n.parentNode.closest("code")) return;
      var data = n.data.replace(/([」』)）】])([ぁ-ん]+)/g, function (all, close, next) {
        return HEADS.test(next) ? all : close + "\u2060" + next;
      }).replace(/(#|^\d\.)(?=[ァ-ヴ一-龠])/g, "$1\u2060");
      if (data !== n.data) n.data = data;
    });
    var text = run.map(function (n) { return n.data; }).join("");
    if (!/[ぁ-んァ-ヴ一-龠]/.test(text)) return;
    var end = 0;
    run.forEach(function (node) {
      var start = end;
      end += node.data.length;
      if (node.parentNode.closest("code")) return;
      var data = node.data.replace(/ /g, function (c, i) {
        var next = text.slice(start + i + 1);
        return start + i > 0 && (/^[ぁ-ん]/.test(next) && !HEADS.test(next) || /^[)）」]/.test(next)) ? "\u00a0" : c;
      });
      if (data !== node.data) node.data = data;
    });
    var points = breaks(text);
    for (var i = run.length - 1; i >= 0; i--) {
      var node = run[i], start = end - node.data.length;
      while (points.length && points[points.length - 1] >= start) {
        var at = points.pop() - start;
        if (at > 0 && node.parentNode.closest("code")) continue;
        var after = at > 0 ? node.splitText(at) : node;
        var place = after;
        if (at === 0) while (place.parentNode.firstChild === place && place.parentNode.tagName === "CODE") place = place.parentNode;
        place.parentNode.insertBefore(document.createElement("wbr"), place);
      }
      end = start;
    }
  }

  function walk(el, run) {
    Array.from(el.childNodes).forEach(function (n) {
      if (n.nodeType === 3) { if (n.data) run.push(n); return; }
      if (n.nodeType !== 1) return;
      if (/^(PRE|SCRIPT|STYLE|svg|WBR)$/.test(n.tagName)) return;
      if (n.tagName !== "BR" && getComputedStyle(n).display === "inline") { walk(n, run); return; }
      flush(run.splice(0));
      if (n.tagName !== "BR") { var inner = []; walk(n, inner); flush(inner); }
    });
  }
  function apply(el) { var run = []; walk(el, run); flush(run); }

  document.documentElement.classList.add("phrase-js");
  document.addEventListener("DOMContentLoaded", function () {
    var areas = document.querySelectorAll("header h1, main");
    var observer = new MutationObserver(function (list) {
      // 図の説明や問題の答えなど、あとから書き換わった文章
      var changed = new Set();
      list.forEach(function (m) {
        if (m.target.isConnected && !m.target.closest("pre, svg")) changed.add(m.target);
      });
      changed.forEach(function (el) { if (!el.querySelector("wbr")) apply(el); });
      observer.takeRecords();
    });
    areas.forEach(apply);
    areas.forEach(function (el) { observer.observe(el, { childList: true, subtree: true }); });
  });
})();
