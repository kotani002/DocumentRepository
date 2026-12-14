/* 資料ページ共通:スマホ向けの補助機能(JS が動かなくても本文は読めます) */
(function () {
  // 1) 表:各セルに見出し名を付ける(スマホでカード表示にするため)
  document.querySelectorAll("main table").forEach(function (t) {
    var heads = Array.prototype.map.call(t.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
    t.querySelectorAll("tbody tr").forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) { if (heads[i]) td.setAttribute("data-label", heads[i]); });
    });
  });

  // 2) 「↑ 目次」ボタン:少しスクロールしたら右下に表示
  var toc = document.getElementById("toc");
  if (toc) {
    var a = document.createElement("a");
    a.href = "#toc"; a.className = "to-toc"; a.textContent = "↑ 目次";
    document.body.appendChild(a);
    function onScroll() { a.classList.toggle("show", window.scrollY > 600); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
})();
