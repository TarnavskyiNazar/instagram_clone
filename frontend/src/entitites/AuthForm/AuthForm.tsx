import { useState } from "react";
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
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();
  const onHandleclick = async (e: any) => {
    try {
      e.preventDefault();
      setIsSubmitting(true);
      const result = await register(email, password, name);
      localStorage.setItem("token", result.token);

      setEmail("");
      setName("");
      setUserName("");
      setPassword("");
      navigate(RouterPath[AppRoute.MAIN]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={onHandleclick} className="form">
        <div className="formTop">
          <h1 className="logo-text">ICHGRAM</h1>
          <p>Sign up to see photos and videos from your friends</p>
        </div>

        <div className="formCenter">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="form-error">{error}</p>}
        </div>

        <div className="formBottom">
          <p>
            People who use our service may have uploaded your contact
            information to Instagram. <span>Learn more</span>
          </p>
          <p>
            By signing up, you agree to our <span>Terms,Privacy Policy</span>{" "}
            and <span>Cookies Policy</span>
          </p>
          <button className="sign-btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </div>
      </form>
      <form className="small-form">
        <p>
          Have an account?{" "}
          <Link to={RouterPath[AppRoute.LOGIN]}>Log In</Link>{" "}
        </p>
      </form>
    </div>
  );
};

export default AuthForm;
