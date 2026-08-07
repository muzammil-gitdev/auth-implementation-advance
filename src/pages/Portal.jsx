import { Route, Routes } from "react-router";
import Dashboard from "./dashboard";
import ProtectedRoute from "../components/ProtectedRoute";

function Portal() {

    return (
        <Routes>
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>
        </Routes>
    )
}

export default Portal;