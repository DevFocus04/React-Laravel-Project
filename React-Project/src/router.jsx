import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./views/Login";
import Signup from "./views/Signup";
import Users from "./views/Users";
import Notfound from "./views/Notfound";
import DefaultLayout from "./components/DefaultLayout";
import GuestLayout from "./components/GuestLayout";
import Dashboard from "./views/Dashboard";

const router = createBrowserRouter([
    {
        path: '/',
        element: <DefaultLayout/>,
        children: [
          {
            path:'/',
            element:<Users />
          },
          {
            path: '/Users',
            element: <Users />
          },
          {
            path: '/Dashboard',
            element: <Dashboard />
          }
        ]
    },
    {
        path: '/',
        element: <GuestLayout/>,
        children: [
          {
            path: '/Login',
            element:<Login />
          },
          {
            path: '/Signup',
            element: <Signup />
          }
        ]
    },
    {
        path: '*',
        element: <Notfound />
    }
    
])

export default router;