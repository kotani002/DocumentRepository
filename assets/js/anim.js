/* 1コマずつ進めるアニメーション図(どの資料でも使い回す部分)
 *
 * 使い方:
 *   <div class="anim" data-anim="commit-push"> 静止画(JS が動かないとき用) </div>
 *   図の中身とコマの内容は anim-scenes.js の ANIM_SCENES に書く。
 *
 * コマ(steps)の書き方:
 *   { text: "図の下に出す説明", set: { 部品名: "クラス", ... } }
 *   - 部品名は、SVG の要素に付けた data-k の値
 *   - set は前のコマから引き継がれる(書いた部品だけ上書きされる)
 *   - { cls: "クラス", then: "クラス" } と書くと、then のクラスを少し遅れて足す
 *     (表示してから動かす、のように2段階で動かしたいとき)
 *   - SVG に書いた is-〇〇 のクラスが、その部品の最初の状態になる
 *   使えるクラス: is-hidden(隠す) is-dim(薄くする) is-glow(光らせる) と、
 *   図ごとに anim-scenes.js の css で決めたクラス
 *   ずっと付けておくクラス: anim-pop(出るときに大きくなる) anim-late(少し遅れて出る)
 *
 * 表と連動させる:
 *   図に linkTable: true を書き、コマに row: 0 のように行の番号(0 から)を書くと、
 *   図のすぐ後ろ(次の見出しまで)にある表の、その行が光る
 */
(function () {
  "use strict";
  var scenes = window.ANIM_SCENES || {};
  var AUTO_MS = 2800;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text) e.textContent = text;
    return e;
  }

  // 0 〜 k コマ目までの set を重ねて、k コマ目の状態を作る
  function stateAt(steps, k) {
    var s = {};
    for (var i = 0; i <= k; i++) {
      var set = steps[i].set || {};
      Object.keys(set).forEach(function (key) {
        var v = set[key];
        s[key] = typeof v === "string" ? { cls: v, then: "" } : { cls: v.cls || "", then: v.then || "" };
      });
    }
    return s;
  }

  function build(box, scene) {
    var title = box.getAttribute("data-title") || scene.title || "";
    box.innerHTML = "";
    box.classList.add("anim-ready");

    var stage = el("div", { "class": "anim-stage" });
    stage.innerHTML = scene.svg;
    var svg = stage.querySelector("svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", title);

    var caption = el("p", { "class": "anim-caption", "aria-live": "polite" });
    var bar = el("div", { "class": "anim-controls" });
    var prev = el("button", { type: "button", "class": "anim-btn" }, "◀ 戻る");
    var next = el("button", { type: "button", "class": "anim-btn anim-next" }, "次へ ▶");
    var reset = el("button", { type: "button", "class": "anim-btn" }, "↺ 最初");
    var auto = el("button", { type: "button", "class": "anim-btn", "aria-pressed": "false" }, "自動再生");
    var count = el("span", { "class": "anim-count" });
    var dots = el("span", { "class": "anim-dots", "aria-hidden": "true" });
    scene.steps.forEach(function () { dots.appendChild(el("span", { "class": "anim-dot" })); });
    bar.append(prev, next, reset, auto, count, dots);

    // 並び:説明 → 図 → ボタン
    box.append(caption, stage, bar);

    // SVG に書いたクラスのうち、状態のクラス(is-〇〇)は「最初の状態」として扱い、
    // コマの set で上書きできるようにする。それ以外(anim-pop など)はずっと残す。
    var parts = {};
    svg.querySelectorAll("[data-k]").forEach(function (p) {
      var cls = (p.getAttribute("class") || "").split(/\s+/).filter(Boolean);
      parts[p.getAttribute("data-k")] = {
        node: p,
        base: cls.filter(function (c) { return c.indexOf("is-") !== 0; }).join(" "),
        init: cls.filter(function (c) { return c.indexOf("is-") === 0; }).join(" ")
      };
    });

    // 図のすぐ後ろ(次の h2 まで)にある表を探す
    var rows = null;
    if (scene.linkTable) {
      for (var n = box.nextElementSibling; n && n.tagName !== "H2"; n = n.nextElementSibling) {
        if (n.tagName === "TABLE" && n.tBodies[0]) { rows = n.tBodies[0].rows; break; }
      }
    }

    var cur = -1, timer = null;

    function show(k, forward) {
      cur = k;
      var st = stateAt(scene.steps, k);
      Object.keys(parts).forEach(function (key) {
        var p = parts[key], v = st[key] || { cls: p.init, then: "" };
        var first = (p.base + " " + v.cls).trim();
        var last = (first + " " + v.then).trim();
        if (forward && v.then) {
          p.node.setAttribute("class", first);
          p.node.getBoundingClientRect(); // いったん描画させてから動かす
          setTimeout(function () { if (cur === k) p.node.setAttribute("class", last); }, 60);
        } else {
          p.node.setAttribute("class", last);
        }
      });
      caption.innerHTML = '<span class="anim-step">' + (k + 1) + "</span>" + scene.steps[k].text;
      count.textContent = (k + 1) + " / " + scene.steps.length;
      Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i <= k); });
      if (rows) {
        Array.prototype.forEach.call(rows, function (tr, i) { tr.classList.toggle("anim-row-on", i === scene.steps[k].row); });
      }
      prev.disabled = k === 0;
      next.disabled = k === scene.steps.length - 1;
      if (next.disabled) stopAuto();
    }

    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
      auto.setAttribute("aria-pressed", "false");
      auto.textContent = "自動再生";
    }

    prev.addEventListener("click", function () { stopAuto(); if (cur > 0) show(cur - 1, false); });
    next.addEventListener("click", function () { stopAuto(); if (cur < scene.steps.length - 1) show(cur + 1, true); });
    reset.addEventListener("click", function () { stopAuto(); show(0, false); });
    auto.addEventListener("click", function () {
      if (timer) { stopAuto(); return; }
      if (cur === scene.steps.length - 1) show(0, false);
      auto.setAttribute("aria-pressed", "true");
      auto.textContent = "停止";
      timer = setInterval(function () { show(cur + 1, true); }, AUTO_MS);
    });

    // 説明の欄の高さを、いちばん長い説明に合わせて固定する(コマを進めても図が上下に動かないように)
    function fitCaption() {
      var keep = caption.innerHTML, max = 0;
      caption.style.minHeight = "";
      scene.steps.forEach(function (s, i) {
        caption.innerHTML = '<span class="anim-step">' + (i + 1) + "</span>" + s.text;
        max = Math.max(max, caption.offsetHeight);
      });
      caption.innerHTML = keep;
      caption.style.minHeight = max + "px";
    }
    var lastW = 0;
    function onResize() {
      if (box.offsetWidth === lastW) return;
      lastW = box.offsetWidth;
      fitCaption();
    }

    show(0, false);
    onResize();
    window.addEventListener("resize", onResize);
  }

  // 図ごとの追加スタイルを1回だけ入れる
  var styled = {};
  document.querySelectorAll(".anim[data-anim]").forEach(function (box) {
    var name = box.getAttribute("data-anim");
    var scene = scenes[name];
    if (!scene) return; // 図が無ければ、静止画のまま
    if (scene.css && !styled[name]) {
      document.head.appendChild(el("style", {}, scene.css));
      styled[name] = true;
    }
    build(box, scene);
  });
})();
