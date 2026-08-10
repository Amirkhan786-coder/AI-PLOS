import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (
      username === "admin" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      onLogin();
    } else {
      setError(
        "Invalid username or password."
      );
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* LOGO */}

        <div className="login-logo">
          AI
        </div>

        <h1>
          AI-PLOS
        </h1>

        <p className="login-subtitle">
          Personal Learning OS
        </p>

        <div className="login-welcome">
          <h2>
            Welcome Back 👋
          </h2>

          <p>
            Login to continue your
            learning journey.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleLogin}
          className="login-form"
        >

          {/* USERNAME */}

          <div className="login-field">

            <label>
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(event) => {
                setUsername(
                  event.target.value
                );
                setError("");
              }}
              autoComplete="username"
              required
            />

          </div>

          {/* PASSWORD */}

          <div className="login-field">

            <label>
              Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={password}
                onChange={(event) => {
                  setPassword(
                    event.target.value
                  );
                  setError("");
                }}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    (current) => !current
                  )
                }
              >
                {showPassword
                  ? "🙈"
                  : "👁️"}
              </button>

            </div>

          </div>

          {/* ERROR */}

          {error && (
            <div className="login-error">
              ⚠️ {error}
            </div>
          )}

          {/* LOGIN */}

          <button
            type="submit"
            className="login-button"
          >
            🔐 Login
          </button>

        </form>

        {/* DEMO INFO */}

        <div className="demo-login">

          <strong>
            Demo Login
          </strong>

          <span>
            Username: admin
          </span>

          <span>
            Password: admin123
          </span>

        </div>

        <p className="login-footer">
          AI-PLOS • Personal Learning
          Operating System
        </p>

      </div>

    </div>
  );
}

export default Login;