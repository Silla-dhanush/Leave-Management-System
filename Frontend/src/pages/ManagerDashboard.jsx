
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function ManagerDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processingId, setProcessingId] = useState(null);

    const fetchPendingLeaves = async () => {
        try {
            const response = await API.get("/auth/pending-leaves");
            setLeaves(response.data.data || []);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load pending leave requests"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingLeaves();
    }, []);

    const handleStatusUpdate = async (leaveId, status) => {
        let rejectionReason = "";

        if (status === "Rejected") {
            rejectionReason = window.prompt(
                "Enter the reason for rejection:"
            );

            if (!rejectionReason || !rejectionReason.trim()) {
                alert("Rejection reason is required");
                return;
            }
        }

        try {
            setProcessingId(leaveId);

            const data = status === "Rejected"
                ? { status, rejectionReason: rejectionReason.trim() }
                : { status };

            await API.patch(`/auth/${leaveId}/status`, data);

            alert(`Leave ${status.toLowerCase()} successfully`);

            await fetchPendingLeaves();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                `Failed to ${status.toLowerCase()} leave`
            );
        } finally {
            setProcessingId(null);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">
                        Manager Dashboard
                    </h1>

                    <p className="text-gray-600">
                        Welcome, {user?.fullName}
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">

                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-xl font-semibold">
                        Pending Leave Requests
                    </h2>

                    <button
                        onClick={fetchPendingLeaves}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Refresh
                    </button>
                </div>

                {loading && (
                    <p>Loading leave requests...</p>
                )}

                {error && (
                    <p className="text-red-600 mb-4">{error}</p>
                )}

                {!loading && !error && leaves.length === 0 && (
                    <p className="text-gray-500">
                        No pending leave requests.
                    </p>
                )}

                {!loading && leaves.length > 0 && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">

                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3">Employee ID</th>
                                    <th className="p-3">Leave Type</th>
                                    <th className="p-3">Start Date</th>
                                    <th className="p-3">End Date</th>
                                    <th className="p-3">Days</th>
                                    <th className="p-3">Reason</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {leaves.map((leave) => (
                                    <tr
                                        key={leave._id}
                                        className="border-b"
                                    >
                                        <td className="p-3">
                                            {typeof leave.employeeId === "object"
                                                ? leave.employeeId?._id
                                                : leave.employeeId}
                                        </td>

                                        <td className="p-3">
                                            {leave.leaveType}
                                        </td>

                                        <td className="p-3">
                                            {new Date(
                                                leave.startDate
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="p-3">
                                            {new Date(
                                                leave.endDate
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="p-3">
                                            {leave.totalDays}
                                        </td>

                                        <td className="p-3">
                                            {leave.reason}
                                        </td>

                                        <td className="p-3">
                                            {leave.status}
                                        </td>

                                        <td className="p-3">
                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() =>
                                                        handleStatusUpdate(
                                                            leave._id,
                                                            "Approved"
                                                        )
                                                    }
                                                    disabled={processingId === leave._id}
                                                    className="bg-green-600 text-white px-3 py-1 rounded disabled:opacity-50"
                                                >
                                                    Approve
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleStatusUpdate(
                                                            leave._id,
                                                            "Rejected"
                                                        )
                                                    }
                                                    disabled={processingId === leave._id}
                                                    className="bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
                                                >
                                                    Reject
                                                </button>

                                            </div>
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

export default ManagerDashboard;
