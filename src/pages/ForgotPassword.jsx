
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className="forgot-page">
      <div className="forgot-container">
        <h1>FORGOT PASSWORD?</h1>

        <p>
          Enter your registered email address.
          We'll send you instructions to reset your password.
        </p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        <button
          className="back-login"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
