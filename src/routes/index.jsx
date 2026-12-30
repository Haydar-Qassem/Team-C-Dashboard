import React from "react";
import PathConstants from "./pathConstants";
import ProtectedRoute from "./ProtectedRoute";

const HomePage = React.lazy(() => import("../pages/home"));
const ProfilePage = React.lazy(() => import("../pages/profile"));
const LoginPage = React.lazy(() => import("../pages/login"));
const RequestDetailsPage = React.lazy(() => import("../pages/request-details"));
const ServicesPage = React.lazy(() => import("../pages/services"));
const StaffAccountsPage = React.lazy(() => import("../pages/staff-accounts"));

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
  {
    path: PathConstants.SERVICES,
    element: (
      <ProtectedRoute>
        <ServicesPage />
      </ProtectedRoute>
    ),
  },
  {
    path: PathConstants.STAFF_ACCOUNTS,
    element: (
      <ProtectedRoute>
        <StaffAccountsPage />
      </ProtectedRoute>
    ),
  },
];

export default routes;
