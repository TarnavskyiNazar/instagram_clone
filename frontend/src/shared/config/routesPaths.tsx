export const AppRoute = {
  MAIN: "main",
  LOGIN: "login",
  SIGN_UP: "sign_up",
  FORGOT_PASSWORD: "forgot_password",
  EXPLORE: "explore",
  MESSAGE: "message",
  PROFILE: "profile",
  OTHER_PROFILE: "profile/:id",
  EDIT_PROFILE: "edit_profile",
  OTHER_MESSAGE: "message/:id",
  NOT_FOUND: "not_found",
};

export const RouterPath = {
  [AppRoute.MAIN]: "/",
  [AppRoute.LOGIN]: "/login",
  [AppRoute.SIGN_UP]: "/sign_up",
  [AppRoute.FORGOT_PASSWORD]: "/forgot_password",
  [AppRoute.EXPLORE]: "/explore",
  [AppRoute.MESSAGE]: "/messages",
  [AppRoute.PROFILE]: "/profile",
  [AppRoute.OTHER_PROFILE]: "/profile/:id",
  [AppRoute.EDIT_PROFILE]: "/edit_profile",
  [AppRoute.OTHER_MESSAGE]: "/messages/:id",
  [AppRoute.NOT_FOUND]: "*",
};
