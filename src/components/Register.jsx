import { useState } from "react";


function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "") {
      setMessage({ text: "Username is required.", type: "error" });
      return;
    }
    if (!email.includes("@")) {
      setMessage({ text: "Enter a valid email address.", type: "error" });
      return;
    }
    if (password.length < 8) {
      setMessage({ text: "Password must be at least 8 characters.", type: "error" });
      return;
    }

    const alreadyExists = userStore.find((u) => u.email === email);
    if (alreadyExists) {
      setMessage({ text: "This email is already registered!", type: "error" });
      return;
    }

    userStore.push({ username, email, password });

    setMessage({
      text: `✅ "${username}" registered! You can now login.`,
      type: "success",
    });

    setUsername("");
    setEmail("");
    setPassword("");

    console.log("userStore:", userStore);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Register Form</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password (min 8 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Register</button>

      {message.text && (
        <p className={message.type === "error" ? "error-msg" : "success-msg"}>
          {message.text}
        </p>
      )}
    </form>
  );
}

export default Register;
