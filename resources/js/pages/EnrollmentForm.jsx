import { useState } from "react";
import axios from "axios";

export default function EnrollmentForm() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [errors, setErrors] = useState({});
    const [submittedApplicationNumber, setSubmittedApplicationNumber] = useState(null);

    const [formData, setFormData] = useState({
        parent: { full_name: "", email: "", contact_number: "" },
        child: { first_name: "", middle_name: "", last_name: "", suffix: "", birthdate: "", relationship: "" },
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage(null);

        try {
            const response = await axios.post("/api/enroll", formData);
            setSubmittedApplicationNumber(response.data.application_number);
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors);
            } else {
                setMessage({ type: "error", text: "Something went wrong. Please try again." });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (section, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    return (
        submittedApplicationNumber ? (
        <div className="flex justify-center items-center h-screen">
            <div className="max-w-2xl mx-auto p-10 bg-white shadow-md rounded-lg my-10 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Enrollment Submitted!</h2>
                <p className="text-gray-600 mb-8 text-lg">
                    Thank you! Your enrollment application has been successfully submitted. An email was sent to <span className="font-semibold text-gray-800">{formData.parent.email}</span>, which serves as your receipt.
                </p>
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 inline-block">
                    <p className="text-sm text-blue-600 uppercase tracking-wider mb-2 font-semibold">Your Application Number</p>
                    <p className="text-4xl font-bold text-blue-800">{submittedApplicationNumber}</p>
                </div>
            </div>
        </div>
        ) : (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg my-10">
            <div className="border-b pb-2 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Student Enrollment Form</h2>
                <p className="text-gray-600">Please fill in the form below to enroll your child in our school.</p>
            </div>

            {message && (
                <div className={`p-4 mb-4 rounded ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Parent Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">Parent Information</h3>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.parent.full_name}
                            onChange={(e) => handleChange("parent", "full_name", e.target.value)}
                            required
                        />
                        {errors['parent.full_name'] && <p className="text-red-500 text-sm mt-1">{errors['parent.full_name'][0]}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.parent.email}
                                onChange={(e) => handleChange("parent", "email", e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.parent.contact_number}
                                onChange={(e) => handleChange("parent", "contact_number", e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Child Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">Child Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.child.first_name}
                                onChange={(e) => handleChange("child", "first_name", e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name (optional)</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.child.middle_name}
                                onChange={(e) => handleChange("child", "middle_name", e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.child.last_name}
                                onChange={(e) => handleChange("child", "last_name", e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Suffix (optional)</label>
                            <input
                                type="text"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.child.suffix}
                                onChange={(e) => handleChange("child", "suffix", e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                        <input
                            type="date"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.child.birthdate}
                            onChange={(e) => handleChange("child", "birthdate", e.target.value)}
                            required
                        />
                        {errors['child.birthdate'] && <p className="text-red-500 text-sm mt-1">{errors['child.birthdate'][0]}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Child's Relationship to the Parent</label>
                        <input
                            type="text"
                            placeholder="Are you the father, mother, guardian, etc.?"
                            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.child.relationship}
                            onChange={(e) => handleChange("child", "relationship", e.target.value)}
                            required
                        />
                        {errors['child.relationship'] && <p className="text-red-500 text-sm mt-1">{errors['child.relationship'][0]}</p>}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full p-3 text-white font-bold rounded transition ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                    {loading ? "Submitting..." : "Submit Enrollment"}
                </button>
            </form>
        </div>
        )
    );
}