import AuthPage from "../../pages/AuthPage/AuthPage";
import EditProfilePage from "../../pages/EditProfilePage/EditProfilePage";
import ExplorePage from "../../pages/ExplorePage/ExplorePage";
import ForgotPasswordPage from "../../pages/ForgotPasswordPage/ForgotPasswordPage";
import LoginPage from "../../pages/LoginPage/LoginPage";
import MainPage from "../../pages/MainPage/MainPage";
import MessagePage from "../../pages/MessagePage/MessagePage";
import NotFoundPage from "../../pages/NotFoundPage/NotFoundPage";
import ProfilePage from "../../pages/ProfilePage/ProfilePage";
import { AppRoute, RouterPath } from "./routesPaths";

export const routeConfig = {
  [AppRoute.MAIN]: {
    path: RouterPath[AppRoute.MAIN],
    element: <MainPage />,
  },
  [AppRoute.LOGIN]: {
    path: RouterPath[AppRoute.LOGIN],
    element: <LoginPage />,
  },
  [AppRoute.SIGN_UP]: {
    path: RouterPath[AppRoute.SIGN_UP],
    element: <AuthPage />,
  },
  [AppRoute.FORGOT_PASSWORD]: {
    path: RouterPath[AppRoute.FORGOT_PASSWORD],
    element: <ForgotPasswordPage />,
  },
  [AppRoute.EXPLORE]: {
    path: RouterPath[AppRoute.EXPLORE],
    element: <ExplorePage />,
  },

  [AppRoute.MESSAGE]: {
    path: RouterPath[AppRoute.MESSAGE],
    element: <MessagePage />,
  },
  [AppRoute.OTHER_MESSAGE]: {
    path: RouterPath[AppRoute.OTHER_MESSAGE],
    element: <MessagePage />,
  },

  [AppRoute.PROFILE]: {
    path: RouterPath[AppRoute.PROFILE],
    element: <ProfilePage />,
  },
  [AppRoute.OTHER_PROFILE]: {
    path: RouterPath[AppRoute.OTHER_PROFILE],
    element: <ProfilePage />,
  },
  [AppRoute.EDIT_PROFILE]: {
    path: RouterPath[AppRoute.EDIT_PROFILE],
    element: <EditProfilePage />,
  },
  [AppRoute.NOT_FOUND]: {
    path: RouterPath[AppRoute.NOT_FOUND],
    element: <NotFoundPage />,
  },
};
