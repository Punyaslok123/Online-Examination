const state = JSON.parse(localStorage.getItem("state")) || { answers: {} };
let score = 0;

questions.forEach((q, i) => {
  if (state.answers[i] == q.answer) score++;
});

document.getElementById("score").innerText =
  `Score: ${score} / ${questions.length}`;

document.getElementById("progressBar").style.width =
  (score / questions.length) * 100 + "%";

const names = {
  js: "JavaScript",
  python: "Python",
  java: "Java",
  oops: "OOPS",
  aiml: "AI & ML"
};

document.getElementById("examName").innerText =
  "Exam: " + names[localStorage.getItem("subject")];

function restart() {
  localStorage.clear();
  window.location.href = "index.html";
}
