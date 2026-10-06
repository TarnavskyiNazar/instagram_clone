import "../ForgotPasswordForm/ForgotPasswordForm.css";
import trouble from "../../shared/assets/trouble.png";
import { Link } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
const ForgotPasswordForm = () => {
  return (
    <form className="forgot-form">
      <div className="form-photo">
        <img src={trouble} alt="" />
      </div>
      <div className="form-top">
        <h3>Trouble logging in?</h3>
        <p>
          Enter your email, phone, or username and we'll send you a link to get
          back into your account.
        </p>
        <input type="text" placeholder="Email or Username" />
        <button className="forgot-btn">Reset your password</button>
      </div>
      <div className="form-center">
        <p className="or">OR</p>
        <p>
          <Link to={RouterPath[AppRoute.SIGN_UP]}>Create new account</Link>{" "}
        </p>
      </div>
      <div className="form-bottom">
        <button className="back-btn">
          <Link to={RouterPath[AppRoute.LOGIN]}>Back to Login</Link>{" "}
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
