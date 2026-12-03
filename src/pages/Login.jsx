
import { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { loginApi, registerApi } from "../services/allApi";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (isLogin) {
        const result = await loginApi({
          email,
          password
        });

        localStorage.setItem("token", result.data.token);
localStorage.setItem("user", JSON.stringify(result.data.user));

window.dispatchEvent(new Event("authChanged"));

window.dispatchEvent(
  new CustomEvent("showToast", {
    detail: {
      title: "Login Successful!",
      message: "Welcome back! You have logged in successfully."
    }
  })
);

navigate("/");
      } else {
        if (password !== confirmPassword) {
          return setMessage("Passwords do not match");
        }

        await registerApi({
          username,
          email,
          password
        });

        setMessage("Registration successful. Please login.");
        setIsLogin(true);
        setPassword("");
        setConfirmPassword("");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-header">
          <h1>{isLogin ? "WELCOME BACK" : "CREATE ACCOUNT"}</h1>

          <p>
            {isLogin
              ? "Login to your ZENOVOR account"
              : "Join the ZENOVOR community"}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {!isLogin && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </>
          )}

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isLogin && (
            <Link
              className="forgot-password"
              to="/forgot-password"
            >
              Forgot Password?
            </Link>
          )}

          {!isLogin && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit" className="auth-btn">
            {isLogin ? "LOGIN" : "REGISTER"}
          </button>

          {message && <p>{message}</p>}

        </form>

        <div className="auth-switch">
          <p>
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
          </p>

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Create Account" : "Login"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
