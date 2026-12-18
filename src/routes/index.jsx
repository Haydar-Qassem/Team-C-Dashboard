import React from "react";
import PathConstants from "./pathConstants";
import ProtectedRoute from "./ProtectedRoute";

const HomePage = React.lazy(() => import("../pages/home"));
const ProfilePage = React.lazy(() => import("../pages/profile"));

const routes = [
  { path: PathConstants.HOME, element: <HomePage /> },

  {
    path: PathConstants.PROFILE,
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
];

export default routes;
