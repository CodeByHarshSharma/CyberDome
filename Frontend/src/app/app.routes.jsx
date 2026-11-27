import { createBrowserRouter, Navigate } from "react-router";
import ChatInterface from "../components/Chat/ChatInterface";
import UserMenu from '../features/auth/components/UserMenu.jsx';
import Login from '../features/auth/pages/Login.jsx';
import Register from '../features/auth/pages/Register.jsx';


export const routes = createBrowserRouter([
    {
        path: '/',
        element: (
            <>
                <UserMenu />
                <ChatInterface />
            </>
        )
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