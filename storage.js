function getState() {
  return JSON.parse(localStorage.getItem("state")) || {
    answers: {},   // answered questions
    review: {},    // marked for review
    visited: {}    // visited questions
  };
}

function saveState(state) {
  localStorage.setItem("state", JSON.stringify(state));
}
