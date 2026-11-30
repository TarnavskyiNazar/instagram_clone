
import { useState } from "react";
import type { FormEvent } from "react";
import "./AuthForm.css";
import { Link, useNavigate } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import { register } from "../../shared/api/authApi";

const AuthForm = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [username, setUserName] = useState("");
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
      const result = await register(
        email.trim(),
        password,
        name.trim(),
      );

      localStorage.setItem("token", result.token);

      setEmail("");
      setName("");
      setUserName("");
      setPassword("");

      navigate(RouterPath[AppRoute.MAIN], {
        replace: true,
      });
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Registration failed",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={onHandleClick} className="form">
        <div className="formTop">
          <h1 className="logo-text">ICHGRAM</h1>
          <p>Sign up to see photos and videos from your friends</p>
        </div>

        <div className="formCenter">
          <input
            type="email"
            placeholder="Email"
            value={email}
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            autoComplete="name"
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            autoComplete="username"
            onChange={(e) => setUserName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            autoComplete="new-password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="formBottom">
          <p>
            People who use our service may have uploaded your contact
            information to Instagram. <span>Learn more</span>
          </p>

          <p>
            By signing up, you agree to our{" "}
            <span>Terms, Privacy Policy</span>{" "}
            and <span>Cookies Policy</span>
          </p>

          <button
            type="submit"
            className="sign-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </form>

      <form className="small-form">
        <p>
          Have an account?{" "}
          <Link to={RouterPath[AppRoute.LOGIN]}>
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default AuthForm;
