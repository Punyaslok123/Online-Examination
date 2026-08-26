let currentQuestion = 0;

// Display username
document.getElementById("user").innerText =
  localStorage.getItem("username");

/* ================= LOAD QUESTION ================= */

function loadQuestion() {
  const state = getState();
  const q = questions[currentQuestion];

  // mark question as visited
  state.visited[currentQuestion] = true;
  saveState(state);

  let html = `<h3>${currentQuestion + 1}. ${q.question}</h3>`;

  q.options.forEach((opt, i) => {
    html += `
      <label>
        <input type="radio" name="option" value="${i}"
        ${state.answers[currentQuestion] == i ? "checked" : ""}>
        ${opt}
      </label>`;
  });

  document.getElementById("questionBox").innerHTML = html;

  // Save answer
  document.querySelectorAll("input[name='option']").forEach(input => {
    input.addEventListener("change", () => {
      state.answers[currentQuestion] = input.value;
      delete state.review[currentQuestion]; // answered ≠ review
      saveState(state);
      updateStatus();
      renderPalette();
    });
  });

  updateStatus();
  renderPalette();
}

/* ================= MARK FOR REVIEW ================= */

function markForReview() {
  const state = getState();
  state.review[currentQuestion] = true;
  saveState(state);
  updateStatus();
  renderPalette();
}

/* ================= STATUS COUNTS ================= */

function updateStatus() {
  const state = getState();

  const answered = Object.keys(state.answers).length;
  const visited = Object.keys(state.visited).length;
  const review = Object.keys(state.review).length;
  const notAnswered = questions.length - answered;

  document.getElementById("answeredCount").innerText = answered;
  document.getElementById("reviewCount").innerText = review;
  document.getElementById("notAnsweredCount").innerText = notAnswered;
}

/* ================= QUESTION PALETTE ================= */

function renderPalette() {
  const palette = document.getElementById("palette");
  const state = getState();

  palette.innerHTML = "";

  questions.forEach((_, index) => {
    const btn = document.createElement("button");
    btn.innerText = index + 1;

    if (state.answers[index] !== undefined) {
      btn.className = "answered";          // 🟢
    } else if (state.review[index]) {
      btn.className = "review";            // 🟠
    } else if (state.visited[index]) {
      btn.className = "review";            // 🟠 visited but unanswered
    } else {
      btn.className = "not-visited";       // ⚪
    }

    btn.onclick = () => {
      currentQuestion = index;
      loadQuestion();
    };

    palette.appendChild(btn);
  });
}

/* ================= INIT ================= */

loadQuestion();
