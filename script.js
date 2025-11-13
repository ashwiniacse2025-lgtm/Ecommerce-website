
function validateRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  if (name === "" || email === "" || pass === "") {
    alert("Please fill in all fields!");
    return false;
  } else if (pass.length < 6) {
    alert("Password must be at least 6 characters long.");
    return false;
  } else {
    alert("Registration successful!");
    return true;
  }
}


function validateLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  if (email === "" || pass === "") {
    alert("Please fill in both email and password!");
    return false;
  } else {
    alert("Login successful!");
    return false; 
  }
}


function validateContactForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields.");
    return false;
  } else {
    alert("Thank you for contacting EliteCart!");
    return true;
  }
}