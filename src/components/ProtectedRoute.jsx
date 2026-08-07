import { Navigate, Outlet, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
    const navigate = useNavigate()
    const { accessToken, isLoading } = useAuth();

    if (isLoading) return <div>Loading...</div>
    if (!accessToken) return <Navigate to="/" replace />

    return <Outlet />
}