import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Calendar } from "./components/Calendar";
import { Serving } from "./components/Serving";
import { Care } from "./components/Care";
import { PeopleLayout } from "./components/people/PeopleLayout";
import { People } from "./components/People";
import { Families } from "./components/people/Families";
import { FamilyDetail } from "./components/people/FamilyDetail";
import { Groups } from "./components/Groups";
import { TeamDetail } from "./components/TeamDetail";
import { Activity } from "./components/Activity";
import { Notifications } from "./components/Notifications";
import { Administration } from "./components/Administration";
import { Marketplace } from "./components/Marketplace";
import { Login } from "./components/Login";
import { RequireAuth } from "./components/RequireAuth";

export const router = createBrowserRouter([
  { path: "/login", Component: Login },
  {
    path: "/",
    Component: RequireAuth,
    children: [
      {
        path: "/",
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          { path: "calendar", Component: Calendar },
          { path: "serving", Component: Serving },
          {
            path: "people",
            Component: PeopleLayout,
            children: [
              { index: true, Component: People },
              { path: "families", Component: Families },
              { path: "families/:id", Component: FamilyDetail },
              { path: "groups", Component: Groups },
            ],
          },
          { path: "care", Component: Care },
          { path: "teams/:id", Component: TeamDetail },
          { path: "activity", Component: Activity },
          { path: "notifications", Component: Notifications },
          { path: "administration", Component: Administration },
          { path: "administration/marketplace", Component: Marketplace },
        ],
      },
    ],
  },
]);
