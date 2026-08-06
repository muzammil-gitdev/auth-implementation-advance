import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
    const { accessToken, isLoading } = useAuth();

    if (isLoading) return <div>Loading...</div>
    if (!accessToken) return <Navigate to="/login" replace />

    return <Outlet />
}