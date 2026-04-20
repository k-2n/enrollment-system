import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function LoginPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await axios.get("/sanctum/csrf-cookie");
            await axios.post("/api/login", formData);
            navigate("/staff/enrollments");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Invalid credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-lg my-20">
            <h2 className="text-2xl font-bold mb-2 text-gray-800 text-center">Staff Portal</h2>
            <p className="text-center text-gray-600 mb-6 text-sm">Sign in to manage enrollments</p>
            
            {error && (
                <div className="p-3 mb-4 bg-red-100 text-red-700 rounded text-sm border border-red-200">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500 transition"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="staff@school.edu"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        type="password"
                        className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500 transition"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        placeholder="••••••••"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full p-3 text-white font-bold rounded-md transition ${
                        loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-sm"
                    }`}
                >
                    {loading ? "Authenticating..." : "Sign In"}
                </button>
            </form>
        </div>
    );
}