import React from "react";
import PathConstants from "./pathConstants";
import ProtectedRoute from "./ProtectedRoute";

const HomePage = React.lazy(() => import("../pages/home"));
const ProfilePage = React.lazy(() => import("../pages/profile"));
const LoginPage = React.lazy(() => import("../pages/login"));
const RequestDetailsPage = React.lazy(() => import("../pages/request-details"));

const routes = [
  { path: PathConstants.LOGIN, element: <LoginPage /> },

  {
    path: PathConstants.HOME,
    element: (
      <ProtectedRoute>
        <HomePage />
      </ProtectedRoute>
    ),
  },
  {
    path: PathConstants.PROFILE,
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: PathConstants.REQUEST_DETAILS,
    element: (
      <ProtectedRoute>
        <RequestDetailsPage />
      </ProtectedRoute>
    ),
  },
];

export default routes;
