import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email.includes("@")) {
      setMessage({ text: "Enter a valid email address.", type: "error" });
      return;
    }
    if (password.length < 8) {
      setMessage({ text: "Password must be at least 8 characters.", type: "error" });
      return;
    }

    // ✅ Check against userStore array (filled by Register page)
    const user = userStore.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setMessage({
        text: `✅ Welcome back, ${user.username}! Login successful.`,
        type: "success",
      });
    } else {
      setMessage({
        text: "❌ Invalid email or password. Please register first.",
        type: "error",
      });
    }

    console.log("userStore at login:", userStore);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>

      {message.text && (
        <p className={message.type === "error" ? "error-msg" : "success-msg"}>
          {message.text}
        </p>
      )}
    </form>
  );
}

export default Login;
