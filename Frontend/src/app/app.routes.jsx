import { createBrowserRouter, Navigate } from "react-router";
import Login from '../features/auth/pages/Login.jsx';
import Register from '../features/auth/pages/Register.jsx';
import HomePage from "./HomePage.jsx";


export const routes = createBrowserRouter([
    {
        path: '/',
        element: <HomePage  />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: "*",
        element: <Navigate to="/" replace />
    }
])