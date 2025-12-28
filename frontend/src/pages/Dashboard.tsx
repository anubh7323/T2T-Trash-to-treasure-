import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Plus, Package, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                // If seller/admin, maybe fetch different stats. For now, fetch my orders.
                // Or if seller, fetch sales?
                // Let's stick to "My Orders" for simple Dashboard, and maybe inventory for Seller.
                const { data } = await axios.get('http://localhost:5000/api/orders/my', config);
                setOrders(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user]);

    return (
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

            {user?.role === 'SELLER' && (
                <div className="mb-10">
                    <h2 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2"><Package /> Seller Tools</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link to="/products/new" className="p-6 bg-white rounded-lg shadow border-l-4 border-primary hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 rounded-full text-primary"><Plus /></div>
                                <div>
                                    <h3 className="font-bold">Add New Product</h3>
                                    <p className="text-sm text-gray-500">List an item for sale or recycling</p>
                                </div>
                            </div>
                        </Link>
                        <div className="p-6 bg-white rounded-lg shadow border-l-4 border-secondary">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-orange-100 rounded-full text-secondary"><Package /></div>
                                <div>
                                    <h3 className="font-bold">Inventory</h3>
                                    <p className="text-sm text-gray-500">Manage your listings</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div>
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Recent Orders</h2>
                {loading ? <p>Loading orders...</p> : (
                    orders.length > 0 ? (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {orders.map((order: any) => (
                                    <li key={order._id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium text-primary truncate">Order #{order._id}</p>
                                                <div className="ml-2 flex-shrink-0 flex">
                                                    <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.orderStatus === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                        {order.orderStatus}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="mt-2 sm:flex sm:justify-between">
                                                <div className="sm:flex">
                                                    <p className="flex items-center text-sm text-gray-500">
                                                        Total: ${order.totalAmount}
                                                    </p>
                                                </div>
                                                <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                                    <p>
                                                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : <p className="text-gray-500">No orders found.</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
