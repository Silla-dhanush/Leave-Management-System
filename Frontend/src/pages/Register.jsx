
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        role: "EMPLOYEE",
        managerId: "",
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

        setLoading(true);

        try {
            const { managerId, ...data } = formData;

            const registrationData =
                data.role === "EMPLOYEE"
                    ? { ...data, managerId: managerId.trim() }
                    : data;

            const response = await register(registrationData);

            setSuccess(response.message || "Registration successful!");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-md">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Register for Leave Management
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
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full border p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full border p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full border p-3 rounded-lg"
                            required
                            minLength={6}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-medium">
                            Register As
                        </label>

                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full border p-3 rounded-lg"
                        >
                            <option value="EMPLOYEE">Employee</option>
                            <option value="MANAGER">Manager</option>
                        </select>
                    </div>

                    {formData.role === "EMPLOYEE" && (
                        <div className="mb-6">
                            <label className="block mb-2 font-medium">
                                Manager ID
                            </label>

                            <input
                                type="text"
                                name="managerId"
                                value={formData.managerId}
                                onChange={handleChange}
                                placeholder="Enter your manager's ID"
                                className="w-full border p-3 rounded-lg"
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
