import { createBrowserRouter } from "react-router";
import AppShell from "./layout/AppShell";
import ComingSoonPage from "./pages/ComingSoonPage";
import NotFoundPage from "./pages/NotFoundPage";
import LandingPage from "../features/landing/LandingPage";
import AuthProvider from "../features/auth/AuthProvider";
import RegisterPage from "../features/auth/RegisterPage";
import LoginPage from "../features/auth/LoginPage";
import VerifyEmailPage from "../features/auth/VerifyEmailPage";
import ProfilePage from "../features/profile/ProfilePage";
import RequireAuth from "./guards/RequireAuth";

export const appRoutes = [
  {
    path: "/",
    element: (
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    ),
    children: [
      { index: true, element: <LandingPage /> },
      {
        path: "players/*",
        element: <ComingSoonPage feature="Player discovery" />,
      },
      { path: "register", element: <RegisterPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "verify-email", element: <VerifyEmailPage /> },
      {
        path: "profile",
        element: (
          <RequireAuth>
            <ProfilePage />
          </RequireAuth>
        ),
      },
      {
        path: "inbox/*",
        element: <ComingSoonPage feature="Private messaging" />,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const appRouter = createBrowserRouter(appRoutes);
