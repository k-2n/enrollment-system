import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function Enrollments() {
    const navigate = useNavigate();
    const [enrollments, setEnrollments] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
        fetchEnrollments();
    }, []);

    const checkAuth = async () => {
        try {
            await axios.get("/api/user");
        } catch (err) {
            navigate("/staff/login");
        }
    }
        

    const fetchEnrollments = async (url = "/api/enrollments") => {
        setLoading(true);
        try {
            const response = await axios.get(url);

            setEnrollments(response.data.data);
            setMeta(response.data); 
        } catch (err) {
            console.error("Error fetching data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, action) => {
        if (!confirm(`Are you sure you want to ${action} this enrollment?`)) return;
        
        try {
            await axios.patch(`/api/enrollments/${id}/${action}`);

            fetchEnrollments(); 
        } catch (err) {
            alert(`Failed to ${action} enrollment.`);
        }
    };

    const handleExport = () => {
        window.location.href = "/api/enrollments/export";
    };

    const handleLogout = async () => {
        await axios.post("/api/logout");
        navigate("/staff/login");
    };

    return (
        <div className="max-w-7xl mx-auto p-6 bg-white shadow-md rounded-lg my-10">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Enrollment Management</h2>
                    <button 
                        onClick={handleExport}
                        className="cursor-pointer bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 shadow-sm"
                    >
                    Export as Excel File
                    </button>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={handleLogout}
                        className="cursor-pointer bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 shadow-sm"
                    >
                        Logout
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto border rounded-lg">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                        <tr>
                            <th className="px-4 py-3 ">Application No.</th>
                            <th className="px-4 py-3">Child Name</th>
                            <th className="px-4 py-3">Birthday</th>
                            <th className="px-4 py-3">Parent Name</th>
                            <th className="px-4 py-3">Contact Number</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Relationship</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan="8" className="p-10 text-center">Loading...</td></tr>
                        ) : enrollments.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition">
                                <td className="px-4 py-4 font-mono text-sm text-gray-900 font-bold">
                                    {item.application_number}
                                </td>
                                <td className="px-4 py-4 font-bold text-gray-900">
                                    {item.child.full_name}
                                </td>
                                <td className="px-4 py-4 text-gray-900">
                                    {item.child.date_of_birth}
                                </td>
                                <td className="px-4 py-4 text-gray-900">
                                    {item.parent.full_name}
                                </td>
                                <td className="px-4 py-4">
                                    <div className="text-gray-900">{item.parent.contact_number}</div>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="text-gray-900">{item.parent.email}</div>
                                </td>
                                <td className="px-4 py-4 text-gray-900">
                                    {item.relationship}
                                </td>
                                <td className="px-4 py-4 text-xs">
                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                        item.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                        item.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                        'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="flex flex-col gap-2 px-4 py-4 text-right">
                                    {item.status === 'Pending' && (
                                        <>
                                            <button 
                                                onClick={() => handleAction(item.id, 'approve')}
                                                className="cursor-pointer bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 shadow-sm"
                                            >
                                                Approve
                                            </button>
                                            <button 
                                                onClick={() => handleAction(item.id, 'reject')}
                                                className="cursor-pointer bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 shadow-sm"
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {meta && meta.last_page > 1 && (
                <div className="mt-4 flex justify-between items-center px-2">
                    <p className="text-xs text-gray-500">
                        Showing {meta.from} to {meta.to} of {meta.total} enrollments
                    </p>
                    <div className="flex gap-2">
                        <button 
                            disabled={!meta.prev_page_url}
                            onClick={() => fetchEnrollments(meta.prev_page_url)}
                            className="cursor-pointer px-3 py-1 border rounded text-xs hover:bg-gray-100 disabled:opacity-30"
                        >
                            Previous
                        </button>
                        <button 
                            disabled={!meta.next_page_url}
                            onClick={() => fetchEnrollments(meta.next_page_url)}
                            className="cursor-pointer px-3 py-1 border rounded text-xs hover:bg-gray-100 disabled:opacity-30"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}