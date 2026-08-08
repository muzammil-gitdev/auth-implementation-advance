import { Navigate, Outlet, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Spinner from "./Spinner";

export default function ProtectedRoute() {
    const navigate = useNavigate()
    const { accessToken, isLoading } = useAuth();

    if (isLoading) return <Spinner message="Authenticating..." />
    if (!accessToken) return <Navigate to="/" replace />

    return <Outlet />
}