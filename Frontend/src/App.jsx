
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/protectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import ApplyLeave from "./pages/ApplyLeave";

const HomeRedirect = () => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return user.role === "MANAGER"
        ? <Navigate to="/manager-dashboard" replace />
        : <Navigate to="/employee-dashboard" replace />;
};

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<HomeRedirect />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/employee-dashboard"
                        element={
                            <ProtectedRoute allowedRole="EMPLOYEE">
                                <EmployeeDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/manager-dashboard"
                        element={
                            <ProtectedRoute allowedRole="MANAGER">
                                <ManagerDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/apply-leave"
                        element={
                            <ProtectedRoute allowedRole="EMPLOYEE">
                                <ApplyLeave />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<HomeRedirect />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
