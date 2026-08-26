let time = 15 * 60;
const timer = document.getElementById("timer");

const interval = setInterval(() => {
  let m = Math.floor(time / 60);
  let s = time % 60;
  timer.innerText = `Time: ${m}:${s < 10 ? "0" : ""}${s}`;
  time--;

  if (time < 0) {
    clearInterval(interval);
    window.location.href = "result.html";
  }
}, 1000);
