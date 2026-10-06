import { Link } from "react-router-dom";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to={RouterPath[AppRoute.MAIN]}>Home</Link>
        <Link to={RouterPath[AppRoute.EXPLORE]}>Explore</Link>
        <Link to={RouterPath[AppRoute.MESSAGE]}>Messages</Link>
        <Link to={RouterPath[AppRoute.PROFILE]}>Profile</Link>
      </div>

      <p>© 2024 HiGram</p>
    </footer>
  );
};

export default Footer;
