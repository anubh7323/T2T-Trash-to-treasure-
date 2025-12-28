import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { customConfetti } from '../utils/confetti'; // We'll mock this or just omit for now

const OrderSuccessPage = () => {
    const { id } = useParams();

    return (
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
                <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
                Order Placed!
            </h1>
            <p className="text-xl text-gray-500 mb-8">
                Thank you for your purchase. Your order #{id?.slice(-6)} has been confirmed.
            </p>
            <div className="flex justify-center space-x-4">
                <Link to="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-green-700">
                    Continue Shopping
                </Link>
                {/* <Link to="/orders" className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                    View Order
                </Link> */}
            </div>
        </div>
    );
};

export default OrderSuccessPage;
