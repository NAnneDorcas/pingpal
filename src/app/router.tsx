import { createBrowserRouter } from "react-router";
import AppShell from "./layout/AppShell";
import NotFoundPage from "./pages/NotFoundPage";
import LandingPage from "../features/landing/LandingPage";
import AuthProvider from "../features/auth/AuthProvider";
import RegisterPage from "../features/auth/RegisterPage";
import LoginPage from "../features/auth/LoginPage";
import VerifyEmailPage from "../features/auth/VerifyEmailPage";
import ProfilePage from "../features/profile/ProfilePage";
import RequireAuth from "./guards/RequireAuth";
import PlayerDiscoveryPage from "../features/discovery/pages/PlayerDiscoveryPage";
import PublicPlayerProfilePage from "../features/discovery/pages/PublicPlayerProfilePage";
import InboxPage from "../features/messaging/pages/InboxPage";
import ConversationPage from "../features/messaging/pages/ConversationPage";
import AdminReportsPage from "../features/messaging/pages/AdminReportsPage";
import AdminReportCasePage from "../features/messaging/pages/AdminReportCasePage";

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
        path: "players",
        element: <PlayerDiscoveryPage />,
      },
      {
        path: "players/:userId",
        element: <PublicPlayerProfilePage />,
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
        path: "inbox",
        element: (
          <RequireAuth>
            <InboxPage />
          </RequireAuth>
        ),
      },
      {
        path: "inbox/:conversationId",
        element: (
          <RequireAuth>
            <ConversationPage />
          </RequireAuth>
        ),
      },
      {
        path: "admin/reports",
        element: (
          <RequireAuth>
            <AdminReportsPage />
          </RequireAuth>
        ),
      },
      {
        path: "admin/reports/:reportId",
        element: (
          <RequireAuth>
            <AdminReportCasePage />
          </RequireAuth>
        ),
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const appRouter = createBrowserRouter(appRoutes);
