document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const subject = document.getElementById("subject").value;

  if (!username || !subject) {
    alert("Please enter name and select exam");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("subject", subject);
  localStorage.removeItem("state");

  window.location.href = "instructions.html";
});
