let isSignup = false;

function toggleForm() {
  const forms = document.getElementById("forms");
  isSignup = !isSignup;
  forms.style.transform = isSignup ? "translateX(-50%)" : "translateX(0)";
}

// Validation
function validate(type) {
  let error = document.getElementById(type + "Error");
  error.innerText = "";

  let inputs = document.querySelectorAll("." + (type === "login" ? "form:nth-child(1)" : "form:nth-child(2)") + " input");

  for (let input of inputs) {
    if (!input.value.trim()) {
      error.innerText = "All fields are required!";
      return;
    }
  }

  alert(type === "login" ? "Login Successful 🎉" : "Account Created 🚀");
}

// Password toggle
function togglePass(id) {
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Ripple effect
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function(e) {
    let circle = document.createElement("span");
    circle.style.left = e.offsetX + "px";
    circle.style.top = e.offsetY + "px";
    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
  });
});