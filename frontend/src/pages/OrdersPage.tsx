import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import EcoBadge from '../components/EcoBadge';

interface Order {
    _id: string;
    items: {
        productId: {
            title: string;
            images: string[];
            ecoScore?: number;
        };
        quantity: number;
        price: number;
    }[];
    totalAmount: number;
    status: string;
    createdAt: string;
    paymentMethod: string;
    transactionId: string;
    couponCode?: string;
    ecoPointsUsed?: number;
}

const OrdersPage = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
                setOrders(data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (loading) {
        return <div className="text-center py-20">Loading orders...</div>;
    }

    if (orders.length === 0) {
        return (
            <div className="max-w-7xl mx-auto py-16 px-4 text-center">
                <h2 className="text-2xl font-bold mb-4">No orders found</h2>
                <Link to="/products" className="text-primary hover:underline">Start shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Order History</h1>
            <div className="space-y-8">
                {orders.map((order) => (
                    <div key={order._id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Order placed <time dateTime={order.createdAt}>{new Date(order.createdAt).toLocaleDateString()}</time>
                                </p>
                                <p className="text-sm font-medium text-gray-900 mt-1">Order #{order._id.slice(-6).toUpperCase()}</p>
                            </div>
                            <div className="flex space-x-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Total</p>
                                    <p className="text-sm text-gray-500">${order.totalAmount.toFixed(2)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-gray-900">Status</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <ul className="divide-y divide-gray-200">
                            {order.items.map((item, index) => (
                                <li key={index} className="p-6 flex items-center">
                                    <img
                                        src={item.productId?.images?.[0] || 'https://placehold.co/100'}
                                        alt={item.productId?.title}
                                        className="h-16 w-16 object-cover rounded border border-gray-200"
                                    />
                                    <div className="ml-6 flex-1">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-medium text-gray-900">{item.productId?.title}</h4>
                                            <p className="text-sm font-medium text-gray-900">${item.price}</p>
                                        </div>
                                        <div className="mt-1 flex items-center">
                                            <p className="text-sm text-gray-500 mr-4">Qty: {item.quantity}</p>
                                            {item.productId?.ecoScore && <EcoBadge score={item.productId.ecoScore} />}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {(order.couponCode || (order.ecoPointsUsed && order.ecoPointsUsed > 0)) && (
                            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 text-sm text-gray-600">
                                {order.couponCode && <p>Coupon Applied: <span className="font-medium">{order.couponCode}</span></p>}
                                {order.ecoPointsUsed && order.ecoPointsUsed > 0 && <p>Eco Points Redeemed: <span className="font-medium text-green-600">-{order.ecoPointsUsed} pts</span></p>}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersPage;
