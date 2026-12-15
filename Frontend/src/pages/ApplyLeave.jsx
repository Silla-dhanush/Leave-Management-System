
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function ApplyLeave() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        leaveType: "Casual",
        startDate: "",
        endDate: "",
        reason: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (formData.endDate < formData.startDate) {
            setError("End date cannot be before start date");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/leaves", formData);

            setSuccess(response.data.message);

            setFormData({
                leaveType: "Casual",
                startDate: "",
                endDate: "",
                reason: "",
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to apply for leave"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-md">

                <h1 className="text-2xl font-bold mb-2">
                    Apply for Leave
                </h1>

                <p className="text-gray-500 mb-6">
                    Submit your leave application
                </p>

                {error && (
                    <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="bg-green-100 text-green-700 p-3 rounded mb-4">
                        {success}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            Leave Type
                        </label>

                        <select
                            name="leaveType"
                            value={formData.leaveType}
                            onChange={handleChange}
                            className="w-full border p-3 rounded-lg"
                            required
                        >
                            <option value="Casual">Casual</option>
                            <option value="Sick">Sick</option>
                            <option value="Earned">Earned</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            Start Date
                        </label>

                        <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                            className="w-full border p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            End Date
                        </label>

                        <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            min={formData.startDate || undefined}
                            className="w-full border p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block mb-2 font-medium">
                            Reason
                        </label>

                        <textarea
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            placeholder="Enter reason for leave"
                            className="w-full border p-3 rounded-lg"
                            rows="4"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Submitting..." : "Submit Application"}
                    </button>

                </form>

                <Link
                    to="/employee-dashboard"
                    className="block text-center text-blue-600 mt-5"
                >
                    Back to Dashboard
                </Link>

            </div>
        </div>
    );
}

export default ApplyLeave;
