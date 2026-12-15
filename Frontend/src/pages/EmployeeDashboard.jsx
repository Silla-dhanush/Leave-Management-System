
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function EmployeeDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            const response = await API.get("/leaves/my-leaves");
            setDashboard(response.data.data);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load dashboard"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const handleCancel = async (leaveId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this leave?"
        );

        if (!confirmed) return;

        try {
            await API.patch(`/leaves/${leaveId}/cancel`);
            alert("Leave cancelled successfully");
            fetchDashboard();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to cancel leave"
            );
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (loading) {
        return <p className="text-center mt-10">Loading dashboard...</p>;
    }

    if (error) {
        return <p className="text-center mt-10 text-red-600">{error}</p>;
    }

    if (!dashboard) return null;

    const { employee, statistics, leaves } = dashboard;

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">
                        Employee Dashboard
                    </h1>
                    <p className="text-gray-600">
                        Welcome, {employee.fullName}
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>

            {/* Employee Information */}
            <div className="bg-white p-5 rounded-lg shadow mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    My Profile
                </h2>

                <p>Name: {employee.fullName}</p>
                <p>Email: {employee.email}</p>
                <p>Role: {employee.role}</p>
                <p>
                    Available Leave Balance:{" "}
                    <strong>{employee.leaveBalance}</strong>
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                <StatCard title="Total Requests" value={statistics.total} />

                <StatCard title="Pending" value={statistics.pending} />

                <StatCard title="Approved" value={statistics.approved} />

                <StatCard title="Rejected" value={statistics.rejected} />

            </div>

            {/* Apply Leave */}
            <div className="mb-6">
                <Link
                    to="/apply-leave"
                    className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg"
                >
                    Apply for Leave
                </Link>
            </div>

            {/* Leave History */}
            <div className="bg-white p-5 rounded-lg shadow">

                <h2 className="text-xl font-semibold mb-4">
                    My Leave Requests
                </h2>

                {leaves.length === 0 ? (
                    <p className="text-gray-500">
                        No leave requests found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">

                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3">Leave Type</th>
                                    <th className="p-3">Start Date</th>
                                    <th className="p-3">End Date</th>
                                    <th className="p-3">Days</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {leaves.map((leave) => (
                                    <tr key={leave._id} className="border-b">

                                        <td className="p-3">
                                            {leave.leaveType}
                                        </td>

                                        <td className="p-3">
                                            {new Date(leave.startDate).toLocaleDateString()}
                                        </td>

                                        <td className="p-3">
                                            {new Date(leave.endDate).toLocaleDateString()}
                                        </td>

                                        <td className="p-3">
                                            {leave.totalDays}
                                        </td>

                                        <td className="p-3">
                                            <span className="font-semibold">
                                                {leave.status}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            {leave.status === "Pending" && (
                                                <button
                                                    onClick={() => handleCancel(leave._id)}
                                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                )}

            </div>

        </div>
    );
}

function StatCard({ title, value }) {
    return (
        <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="text-gray-500">{title}</h3>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
}

export default EmployeeDashboard;
