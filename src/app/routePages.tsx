import { lazy } from "react";

export const LandingPage = lazy(() => import("../features/landing/LandingPage"));
export const RegisterPage = lazy(() => import("../features/auth/RegisterPage"));
export const LoginPage = lazy(() => import("../features/auth/LoginPage"));
export const VerifyEmailPage = lazy(() => import("../features/auth/VerifyEmailPage"));
export const ProfilePage = lazy(() => import("../features/profile/ProfilePage"));
export const PlayerDiscoveryPage = lazy(
  () => import("../features/discovery/pages/PlayerDiscoveryPage"),
);
export const PublicPlayerProfilePage = lazy(
  () => import("../features/discovery/pages/PublicPlayerProfilePage"),
);
export const InboxPage = lazy(
  () => import("../features/messaging/pages/InboxPage"),
);
export const ConversationPage = lazy(
  () => import("../features/messaging/pages/ConversationPage"),
);
export const AdminReportsPage = lazy(
  () => import("../features/messaging/pages/AdminReportsPage"),
);
export const AdminReportCasePage = lazy(
  () => import("../features/messaging/pages/AdminReportCasePage"),
);
