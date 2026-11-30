
import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { routeConfig } from "../../shared/config/routerConfig";
import { AppRoute, RouterPath } from "../../shared/config/routesPaths";
import PageLoader from "../../shared/ui/PageLoader/PageLoader";

type AppRouteConfig = (typeof routeConfig)[keyof typeof routeConfig];

const publicRoutes = new Set([
  RouterPath[AppRoute.LOGIN],
  RouterPath[AppRoute.SIGN_UP],
  RouterPath[AppRoute.FORGOT_PASSWORD],
  RouterPath[AppRoute.NOT_FOUND],
]);

const AppRouter = () => {
  const renderWithWrapper = (route: AppRouteConfig) => {
    const isAuthenticated = Boolean(localStorage.getItem("token"));
    const isPublicRoute = publicRoutes.has(route.path ?? "");

    const element =
      !isPublicRoute && !isAuthenticated ? (
        <Navigate to={RouterPath[AppRoute.LOGIN]} replace />
      ) : (
        <Suspense fallback={<PageLoader />}>
          {route.element}
        </Suspense>
      );

    return (
      <Route
        key={route.path}
        path={route.path}
        element={element}
      />
    );
  };

  return (
    <Routes>
      {Object.values(routeConfig).map(renderWithWrapper)}
    </Routes>
  );
};

export default AppRouter;
