let isLogin = true;
const title = document.getElementById("title");
const nameField = document.getElementById("nameField");
const toggleBtn = document.getElementById("toggleBtn");
const submitBtn = document.getElementById("submitBtn");

const message = document.getElementById("message");

toggleBtn.addEventListener("click", () => {
    isLogin = !isLogin;
    if (isLogin) {
        title.innerText = "Login";
        nameField.style.display = "none";
        submitBtn.innerText = "Login";
        toggleBtn.innerText = "Register";
    } else {
        title.innerText = "Register";
        nameField.style.display = "block";
        submitBtn.innerText = "Register";
        toggleBtn.innerText = "Login";
    }
});
document.getElementById("authForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  if (isLogin) {
    message.innerText = "✅ Login successful!";
  } else {
    message.innerText = "✅ Registration successful!";
  }
  this.reset();
});
