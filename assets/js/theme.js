/* ダークモード(すべてのページで共通)。
   画面がちらつかないように、<head> の中で読み込む。
   - はじめは端末の設定(ライト / ダーク)に合わせる
   - 右上のボタンで切り替えると、その選択をこのブラウザに覚えておく */
(function () {
  var KEY = "theme";
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  var button = null;

  function saved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) { return null; }
  }
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (button) {
      var dark = theme === "dark";
      button.textContent = dark ? "☀ ライト" : "🌙 ダーク";
      button.setAttribute("aria-label", dark ? "ライトモードに切り替える" : "ダークモードに切り替える");
    }
  }
  function refresh() { apply(saved() || (device.matches ? "dark" : "light")); }

  refresh();
  if (device.addEventListener) device.addEventListener("change", refresh);
  // 別のタブで切り替えたときや、「戻る」で前のページに戻ったときも合わせる
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);

  document.addEventListener("DOMContentLoaded", function () {
    var inner = document.querySelector("header .inner");
    if (!inner) return;
    button = document.createElement("button");
    button.type = "button";
    button.className = "theme-btn";
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    inner.appendChild(button);
    refresh();
  });
})();
