import { createBrowserRouter, Navigate } from "react-router";
import { AuthLayout } from "./auth/layouts/AuthLayout";
import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { UserDashboard } from "./user/dashboard/UserDashboard";
import { AdminLayout } from "./admin/layouts/AdminLayout";
import { UserLayout } from "./user/layouts/UserLayout";

export const appRouter = createBrowserRouter([
  {

    path: '/auth',
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        index: true,
        element: <Navigate to="/user/dashboard"></Navigate>
      },
      {
        path: "login",
        element: <LoginPage></LoginPage>
      },
      {
        path: "register",
        element: <RegisterPage></RegisterPage>
      }
    ]
  },
  {
    path: "/user",
    element: <UserLayout></UserLayout>,
    children: [
      {
        index: true,
        element: <Navigate to="/user/dashboard"></Navigate>
      },
      {
        path: "dashboard",
        element: <UserDashboard></UserDashboard>
      }
    ]
  },
  {
    path: "/admin",
    element: <AdminLayout></AdminLayout>
  },

  {
    path: "*",
    element: <Navigate to="/auth"></Navigate>
  }
]) 
