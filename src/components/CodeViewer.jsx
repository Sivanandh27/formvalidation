import { useState } from "react";


function CodeViewer({ type }) {
  const [copied, setCopied] = useState(false);

  const codes = {
    login: `<!DOCTYPE html>
<html>
<head>
  <title>Login Form</title>
</head>
<body>

<div class="login-box">
  <h2>Login</h2>

  <form id="loginForm">
    <label>Email</label>
    <input type="email" id="email" placeholder="Enter your email">

    <label>Password</label>
    <input type="password" id="password" placeholder="Enter your password">

    <button type="submit">Login</button>
    <p id="message"></p>
  </form>
</div>

<script>
  // userStore is shared from Register page
  // const userStore = []; // already filled by Register

  document.getElementById("loginForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const email    = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const msg      = document.getElementById("message");

      // Validate inputs
      if (!email.includes("@")) {
        msg.style.color = "red";
        msg.textContent = "Enter a valid email.";
        return;
      }
      if (password.length < 8) {
        msg.style.color = "red";
        msg.textContent = "Password must be at least 8 characters.";
        return;
      }

      // ✅ Check against userStore array
      const user = userStore.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        msg.style.color = "green";
        msg.textContent = "Welcome back, " + user.username + "!";
      } else {
        msg.style.color = "red";
        msg.textContent = "Invalid credentials. Please register first.";
      }
    });
</script>

</body>
</html>`,

    register: `<!DOCTYPE html>
<html>
<head>
  <title>Register Form</title>
</head>
<body>

<div class="register-box">
  <h2>Register</h2>

  <form id="registerForm">
    <label>Username</label>
    <input type="text" id="username" placeholder="Enter username">

    <label>Email</label>
    <input type="email" id="email" placeholder="Enter email">

    <label>Password</label>
    <input type="password" id="password" placeholder="Min. 8 characters">

    <button type="submit">Register</button>
    <p id="message"></p>
  </form>
</div>

<script>
  // ✅ Empty array — stores all registered users
  const userStore = [];

  document.getElementById("registerForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value.trim();
      const email    = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const msg      = document.getElementById("message");

      // Validation
      if (!username) {
        msg.style.color = "red";
        msg.textContent = "Username is required.";
        return;
      }
      if (!email.includes("@")) {
        msg.style.color = "red";
        msg.textContent = "Enter a valid email.";
        return;
      }
      if (password.length < 8) {
        msg.style.color = "red";
        msg.textContent = "Password must be at least 8 characters.";
        return;
      }

      // Check duplicate
      const exists = userStore.find((u) => u.email === email);
      if (exists) {
        msg.style.color = "red";
        msg.textContent = "Email already registered.";
        return;
      }

      // ✅ Push user into array
      userStore.push({ username, email, password });

      msg.style.color = "green";
      msg.textContent = username + " registered! You can now login.";

      console.log("userStore:", userStore);
    });
</script>

</body>
</html>`,

    forms: `<!DOCTYPE html>
<html>
<head>
  <title>General Form</title>
</head>
<body>

<div class="form-box">
  <h2>User Information Form</h2>

  <form id="userForm">

    <label>Name</label>
    <input type="text" id="name" placeholder="Enter Name">
    <div class="error" id="nameError"></div>

    <label>Age</label>
    <input type="number" id="age" placeholder="Enter Age">
    <div class="error" id="ageError"></div>

    <label>Phone Number</label>
    <input type="text" id="phone" placeholder="Enter 10-digit Phone">
    <div class="error" id="phoneError"></div>

    <label>Gender</label>
    <label><input type="radio" name="gender" value="Male"> Male</label>
    <label><input type="radio" name="gender" value="Female"> Female</label>
    <div class="error" id="genderError"></div>

    <button type="submit">Submit</button>
    <div class="success" id="successMessage"></div>

  </form>
</div>

<script>
  document.getElementById("userForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const name   = document.getElementById("name").value.trim();
      const age    = document.getElementById("age").value;
      const phone  = document.getElementById("phone").value.trim();
      const gender = document.querySelector('input[name="gender"]:checked');

      let valid = true;

      // Name
      if (!name) {
        document.getElementById("nameError").textContent = "Name is required.";
        valid = false;
      } else {
        document.getElementById("nameError").textContent = "";
      }

      // Age
      if (!age || age < 1 || age > 120) {
        document.getElementById("ageError").textContent = "Enter a valid age.";
        valid = false;
      } else {
        document.getElementById("ageError").textContent = "";
      }

      // Phone — must be exactly 10 digits
      if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").textContent = "Enter valid 10-digit phone.";
        valid = false;
      } else {
        document.getElementById("phoneError").textContent = "";
      }

      // Gender
      if (!gender) {
        document.getElementById("genderError").textContent = "Select a gender.";
        valid = false;
      } else {
        document.getElementById("genderError").textContent = "";
      }

      if (valid) {
        document.getElementById("successMessage").textContent =
          "Form submitted successfully! ✅";
      }
    });
</script>

</body>
</html>`,

    validation: `<!DOCTYPE html>
<html>
<head>
  <title>Validation Form</title>
</head>
<body>

<div class="form-container">
  <h2>Registration Form</h2>

  <form id="validationForm">

    <label>First Name</label>
    <input type="text" id="firstName" placeholder="First Name">

    <label>Last Name</label>
    <input type="text" id="lastName" placeholder="Last Name">

    <label>Email</label>
    <input type="email" id="email" placeholder="Email">

    <label>City</label>
    <input type="text" id="city" placeholder="City">

    <label>Country</label>
    <input type="text" id="country" placeholder="Country">

    <label>State</label>
    <input type="text" id="state" placeholder="State">

    <label>Age</label>
    <input type="number" id="age" placeholder="Age">

    <label>Gender</label>
    <input type="radio" name="gender" value="Male"> Male
    <input type="radio" name="gender" value="Female"> Female
    <input type="radio" name="gender" value="Other"> Other

    <br><br>
    <button type="submit">Submit</button>
    <p id="message"></p>

  </form>
</div>

<script>
  document.getElementById("validationForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName  = document.getElementById("lastName").value.trim();
      const email     = document.getElementById("email").value.trim();
      const age       = document.getElementById("age").value;
      const gender    = document.querySelector('input[name="gender"]:checked');
      const msg       = document.getElementById("message");

      // Required field checks
      if (!firstName || !lastName) {
        msg.style.color = "red";
        msg.textContent = "First and Last name are required.";
        return;
      }

      // Email check
      if (!/\\S+@\\S+\\.\\S+/.test(email)) {
        msg.style.color = "red";
        msg.textContent = "Enter a valid email address.";
        return;
      }

      // Age check
      if (!age || age < 1 || age > 120) {
        msg.style.color = "red";
        msg.textContent = "Enter a valid age between 1-120.";
        return;
      }

      // Gender check
      if (!gender) {
        msg.style.color = "red";
        msg.textContent = "Please select a gender.";
        return;
      }

      msg.style.color = "green";
      msg.textContent = "Form submitted successfully! ✅";
    });
</script>

</body>
</html>`,
     textarea :`<!DOCTYPE html>
<html>
<head>
<title>Textarea Example</title>
</head>
<body>

<h2>Textarea Example</h2>

<form>
  <label>Enter your message:</label><br><br>
  
  <textarea rows="5" cols="40" placeholder="Type something here..."></textarea>
  
  <br><br>
  <button type="submit">Submit</button>
</form>

</body>
</html>`,
      table: `<!DOCTYPE html>
<html>
<head>
<title>Student Table</title>

<style>
table{
  border-collapse: collapse;
  margin: 30px auto;
}

th, td{
  border: 1px solid black;
  padding: 10px 20px;
  text-align: center;
}

h2{
  text-align: center;
}
</style>

</head>

<body>

<h2>Student Table</h2>

<table>
<tr>
<th>ID</th>
<th>Name</th>
<th>Reg No</th>
<th>Mark</th>
</tr>

<tr>
<td>1</td>
<td>Arun</td>
<td>101</td>
<td>85</td>
</tr>

<tr>
<td>2</td>
<td>Kumar</td>
<td>102</td>
<td>78</td>
</tr>

<tr>
<td>3</td>
<td>Priya</td>
<td>103</td>
<td>92</td>
</tr>

<tr>
<td>4</td>
<td>Rahul</td>
<td>104</td>
<td>88</td>
</tr>

</table>

</body>
</html>`,
  };


 const copyCode = () => {
    navigator.clipboard.writeText(codes[type]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-box">
      <div className="code-header">
        <h3>Source Code</h3>
        <button className="copy-btn" onClick={copyCode}>
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre>{codes[type]}</pre>
    </div>
  );
}





export default CodeViewer;
