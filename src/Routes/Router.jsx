import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import AllContest from "../Pages/AllContest/AllContest";
import LeaderBoard from "../Pages/LeaderBoard/LeaderBoard";
import HowItWorks from "../Pages/HowItWorks/HowItWorks";
import AboutUs from "../Pages/AboutUs/AboutUs";

const Router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/all-contests",
        Component: AllContest,
      },
      {
        path: "/leaderboard",
        Component: LeaderBoard,
      },
      {
        path: "/how-it-works",
        Component: HowItWorks,
      },
      {
        path: "/about-us",
        Component: AboutUs,
      },
    ],
  },
]);

export default Router;
