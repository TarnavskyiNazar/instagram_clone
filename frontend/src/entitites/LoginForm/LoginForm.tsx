
import "../LoginForm/LoginForm.css";
import { useState } from "react";
import type { FormEvent } from "react";
import instLogo from "../../shared/assets/inst-logo.png";
import { Link, useNavigate } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import { login } from "../../shared/api/authApi";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const onHandleClick = async (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await login(email.trim(), password);

      localStorage.setItem("token", result.token);

      setEmail("");
      setPassword("");

      navigate(RouterPath[AppRoute.MAIN], {
        replace: true,
      });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Login failed",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main">
      <div className="main-left">
        <img src={instLogo} alt="ICHGRAM" />
      </div>

      <div className="main-right">
        <form className="big-form" onSubmit={onHandleClick}>
          <div className="formTop">
            <h1 className="logo-text">ICHGRAM</h1>
          </div>

          <div className="formCenter">
            <input
              type="email"
              placeholder="Email"
              value={email}
              autoComplete="username"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="log-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Log in"}
            </button>

            <p className="or">OR</p>
          </div>

          <div className="formBottom">
            <p className="forgot_pass">
              <Link to={RouterPath[AppRoute.FORGOT_PASSWORD]}>
                Forgot Password?
              </Link>
            </p>
          </div>
        </form>

        <form className="small-form">
          <p>
            Don't have an account?{" "}
            <Link to={RouterPath[AppRoute.SIGN_UP]}>
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
