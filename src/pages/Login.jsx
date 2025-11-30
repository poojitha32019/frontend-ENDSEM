import { useState } from "react";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isRegister) {
      // Email should end with @gmail.com
      if (!form.email.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com ❌");
        return;
      }

      // Password must contain required rules
      const regex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
      if (!regex.test(form.password)) {
        alert(
          "Password must contain: 1 uppercase, 1 lowercase, 1 number, 1 symbol, and be at least 6 characters ❌"
        );
        return;
      }

      // Password and Confirm Password must match
      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match ❌");
        return;
      }
    }

    const url = isRegister ? "/register" : "/login";

    const response = await fetch("http://localhost:5000" + url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    alert(data.message);

    if (data.token) {
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    }
  };

  return (
    <main
      className="container hero"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
      }}
    >
      <h1>{isRegister ? "Register 💗" : "Login 💗"}</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "400px",
        }}
      >
        {isRegister && (
          <>
            <label className="label">Full Name</label>
            <input
              name="name"
              className="input"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </>
        )}

        <label className="label" style={{ marginTop: "16px" }}>
          Email
        </label>
        <input
          name="email"
          type="email"
          className="input"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Password
        </label>
        <input
          name="password"
          type="password"
          className="input"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {isRegister && (
          <>
            <label className="label" style={{ marginTop: "16px" }}>
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="input"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button className="btn" style={{ marginTop: "20px" }}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          style={{
            marginTop: "20px",
            color: "#6b5f68",
            cursor: "pointer",
          }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login here"
            : "Don't have an account? Register here"}
        </p>
      </form>
    </main>
  );
}
