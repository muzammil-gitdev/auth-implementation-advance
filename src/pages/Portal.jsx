import { Route, Routes } from "react-router";
import Dashboard from "./dashboard";
import { AuthProvider } from "../context/AuthContext";

function Portal() {

    return (
        <AuthProvider>
            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </AuthProvider>
    )
}

export default Portal;