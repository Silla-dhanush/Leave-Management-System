
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRole }) => {

    const { user } = useAuth();

    // User is not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // User does not have permission
    if (user.role !== allowedRole) {
        if (user.role === "EMPLOYEE") {
            return <Navigate to="/employee-dashboard" replace />;
        }

        if (user.role === "MANAGER") {
            return <Navigate to="/manager-dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
