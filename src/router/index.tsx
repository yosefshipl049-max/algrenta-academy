
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/Home/HomePage";
import AboutPage from "../pages/About/AboutPage";
import SportsPage from "../pages/Sports/SportsPage";
import TeamPage from "../pages/Team/TeamPage";
import SubscriptionsPage from "../pages/Subscriptions/SubscriptionsPage";
import SchedulePage from "../pages/Schedule/SchedulePage";
import NewsPage from "../pages/News/NewsPage";
import GalleryPage from "../pages/Gallery/GalleryPage";
import RegisterPage from "../pages/Register/RegisterPage";
import ContactPage from "../pages/Contact/ContactPage";
import AdminPage from "../pages/Admin/AdminPage";
import AdminLoginPage from "../pages/AdminLogin/AdminLoginPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "about", element: <AboutPage /> },
        { path: "sports", element: <SportsPage /> },
        { path: "team", element: <TeamPage /> },
        { path: "subscriptions", element: <SubscriptionsPage /> },
        { path: "schedule", element: <SchedulePage /> },
        { path: "news", element: <NewsPage /> },
        { path: "gallery", element: <GalleryPage /> },
        { path: "register", element: <RegisterPage /> },
        { path: "contact", element: <ContactPage /> },
      ],
    },
    {
      path: "/admin-login",
      element: <AdminLoginPage />,
    },
    {
      path: "/admin",
      element: <AdminPage />,
    },
  ],
  {
    basename: "/algrenta-academy",
  }
);
