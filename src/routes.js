import React from "react";

// Admin Imports (trimmed for assessment)
import EVDashboard from "views/admin/ev";
import About from "views/admin/about";
import Profile from "views/admin/profile";

// Icon Imports
import { MdHome, MdInfoOutline, MdPerson } from "react-icons/md";

const routes = [
  {
    name: "Dashboard",
    layout: "/admin",
    path: "dashboard",
    icon: MdHome,
    component: EVDashboard,
  },
  {
    name: "About",
    layout: "/admin",
    path: "about",
    icon: MdInfoOutline,
    component: About,
  },
  {
    name: "Profile",
    layout: "/admin",
    path: "profile",
    icon: MdPerson,
    component: Profile,
  },
];
export default routes;
