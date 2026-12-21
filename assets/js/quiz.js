/* 3択問題(:::quiz)。選択肢を押せるボタンにして、正解・不正解を表示する。
   JS が動かない場合は、選択肢の一覧と「答えを見る」がそのまま表示されます。 */
(function () {
  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var answer = Number(quiz.getAttribute("data-answer"));
    var details = quiz.querySelector(".quiz-answer");
    var message = document.createElement("p");
    message.className = "quiz-message";
    message.setAttribute("role", "status");
    details.parentNode.insertBefore(message, details);

    quiz.querySelectorAll(".quiz-choices li").forEach(function (li, i) {
      var button = document.createElement("button");
      button.type = "button";
      while (li.firstChild) button.appendChild(li.firstChild);
      li.appendChild(button);
      button.addEventListener("click", function () {
        var ok = i + 1 === answer;
        quiz.querySelectorAll(".quiz-choices li").forEach(function (other) {
          other.classList.remove("is-ok", "is-ng");
        });
        li.classList.add(ok ? "is-ok" : "is-ng");
        message.className = "quiz-message " + (ok ? "is-ok" : "is-ng");
        message.textContent = ok ? "○ 正解です!" : "✕ ちがいます。もう一度選んでみましょう。";
        if (ok) details.open = true;
      });
    });
  });
})();
