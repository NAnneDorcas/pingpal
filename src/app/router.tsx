import { createBrowserRouter } from "react-router";
import AppShell from "./layout/AppShell";
import ComingSoonPage from "./pages/ComingSoonPage";
import NotFoundPage from "./pages/NotFoundPage";
import LandingPage from "../features/landing/LandingPage";

export const appRoutes = [
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <LandingPage /> },
      {
        path: "players/*",
        element: <ComingSoonPage feature="Player discovery" />,
      },
      {
        path: "register",
        element: <ComingSoonPage feature="Account registration" />,
      },
      {
        path: "login",
        element: <ComingSoonPage feature="Sign in" />,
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
