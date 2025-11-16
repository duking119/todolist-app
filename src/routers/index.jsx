import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import LoginPage from "../pages/Login";
import TodoPage from "../pages/Todo";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children:[
            { path: "todo", element: <TodoPage />},
        ]
    },
    { path: "/login", element: <LoginPage />},
]);