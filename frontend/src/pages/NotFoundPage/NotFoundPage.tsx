import Sidebar from "../../widgets/Sidebar/Sidebar";
import "../NotFoundPage/NotFoundPage.css";
import logo from "../../shared/assets/inst-logo.png";
const NotFoundPage = () => {
  return (
    <div className="not-found">
      <div>
        <Sidebar />
      </div>
      <div className="not-found-main">
        <div className="not-found-left">
          <img src={logo} alt="" />
        </div>
        <div className="not-found-right">
          <h1>Oops! Page Not Found (404 Error)</h1>
          <p>
            We're sorry, but the page you're looking for doesn't seem to exist.
            If you typed the URL manually, please double-check the spelling. If
            you clicked on a link, it may be outdated or broken.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
