// LOGIN validation
const loginForm = document.querySelector(".login-container form");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = loginForm.querySelector("input[type='email']").value;
    const password = loginForm.querySelector("input[type='password']").value;

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    alert("Login successful (demo)!");
  });
}

// SIGNUP validation
const signupForm = document.querySelector(".signup-container form");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = signupForm.querySelector("input[placeholder='Full Name']").value;
    const email = signupForm.querySelector("input[type='email']").value;
    const pass = signupForm.querySelector("input[placeholder='Password']").value;
    const confirm = signupForm.querySelector("input[placeholder='Confirm Password']").value;

    if (name.trim() === "") {
      alert("Please enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    if (pass.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    if (pass !== confirm) {
      alert("Passwords do not match!");
      return;
    }
    alert("Account created successfully (demo)!");
  });
}

// GOOGLE SIGN-IN (OAuth demo)
function handleCredentialResponse(response) {
  console.log("Encoded JWT ID token: " + response.credential);
  alert("Google sign-in successful!");
}

window.onload = function () {
  if (typeof google !== "undefined") {
    google.accounts.id.initialize({
      client_id: "161699603694-svhn8e6mntn3tb0fsq2g5csiktuc1c9s.apps.googleusercontent.com",
      callback: handleCredentialResponse
    });
    const googleBtn = document.querySelector(".google-btn");
    if (googleBtn) {
      google.accounts.id.renderButton(googleBtn, { theme: "filled", size: "large" });
    }
  }
};