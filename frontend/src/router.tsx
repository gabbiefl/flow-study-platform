import { createBrowserRouter } from "react-router";

// pages
import Home from "./pages/Home";
import Planning from "./pages/Planning";
import Study from "./pages/Study";
import Habits from "./pages/Habits";
import Exercise from "./pages/Exercise";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import RootLayout from "./layouts/RootLayout";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/planning",
        element: <Planning />,
      },
      {
        path: "/study",
        element: <Study />,
      },
      {
        path: "/habits",
        element: <Habits />,
      },
      {
        path: "/exercise",
        element: <Exercise />,
      },
      {
        path: "/settings",
        element: <Settings />,
      },
      { path: "*",
        element: <NotFound /> 
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
