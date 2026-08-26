function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();   // keep palette in sync
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();   // keep palette in sync
  }
}

function submitExam() {
  const state = getState();

  const answered = Object.keys(state.answers).length;
  const review = Object.keys(state.review).length;
  const notAnswered = questions.length - answered;

  const msg =
    `Exam Summary:\n\n` +
    `Answered: ${answered}\n` +
    `Marked for Review: ${review}\n` +
    `Not Answered: ${notAnswered}\n\n` +
    `Do you want to submit the exam?`;

  if (confirm(msg)) {
    window.location.href = "result.html";
  }
}
