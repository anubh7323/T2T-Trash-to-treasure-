import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Check, X } from 'lucide-react';

const AdminRecycleRequests = () => {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/recycle', config);
            setRequests(data);
        } catch (error) {
            console.error('Error fetching requests:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleUpdateStatus = async (id: string, status: 'Approved' | 'Rejected', points: number = 0) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/recycle/${id}/status`, { status, pointsAwarded: points }, config);
            fetchRequests(); // Refresh list
        } catch (error) {
            alert('Failed to update status');
        }
    };

    if (loading) return <div className="text-center py-20">Loading Requests...</div>;

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Recycle Request Moderation</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {requests.length > 0 ? (
                        requests.map((request) => (
                            <li key={request._id} className="block hover:bg-gray-50">
                                <div className="px-4 py-4 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-primary truncate">
                                            {request.itemName} ({request.category})
                                        </p>
                                        <div className="ml-2 flex-shrink-0 flex">
                                            <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                                    request.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'}`}>
                                                {request.status}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-2 sm:flex sm:justify-between">
                                        <div className="sm:flex">
                                            <p className="flex items-center text-sm text-gray-500">
                                                User: {request.userId?.name || 'Unknown'} | Weight: {request.weight}kg
                                            </p>
                                            <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                                {request.description}
                                            </p>
                                        </div>
                                        {request.status === 'Pending' && (
                                            <div className="mt-2 flex items-center space-x-2 sm:mt-0">
                                                <button
                                                    onClick={() => handleUpdateStatus(request._id, 'Approved', request.weight * 10)} // 10 pts per kg rule
                                                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                                                >
                                                    <Check className="h-4 w-4 mr-1" /> Approve (+{request.weight * 10} pts)
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateStatus(request._id, 'Rejected')}
                                                    className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none"
                                                >
                                                    <X className="h-4 w-4 mr-1" /> Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-12 text-center text-gray-500">No requests found</li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default AdminRecycleRequests;
