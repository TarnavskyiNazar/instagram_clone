import { useLocation } from "react-router-dom";
import "./App.css";
import AppRouter from "./app/router/AppRouter";
import { AppRoute, RouterPath } from "./shared/config/routesPaths";
import Footer from "./widgets/Footer/Footer";

function App() {
  const location = useLocation();
  const hideFooterRoutes = [
    RouterPath[AppRoute.LOGIN],

    RouterPath[AppRoute.SIGN_UP],
    RouterPath[AppRoute.FORGOT_PASSWORD],
  ];
  return (
    <div className="app">
      <AppRouter />
      {!hideFooterRoutes.includes(location.pathname) && <Footer />}
    </div>
  );
}

export default App;
