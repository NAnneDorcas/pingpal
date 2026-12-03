import { createBrowserRouter } from "react-router";
import AppShell from "./layout/AppShell";
import NotFoundPage from "./pages/NotFoundPage";
import AuthProvider from "../features/auth/AuthProvider";
import RequireAuth from "./guards/RequireAuth";
import {
  AdminReportCasePage,
  AdminReportsPage,
  ConversationPage,
  InboxPage,
  LandingPage,
  LoginPage,
  PlayerDiscoveryPage,
  ProfilePage,
  PublicPlayerProfilePage,
  RegisterPage,
  VerifyEmailPage,
} from "./routePages";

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
