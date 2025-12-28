import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
    const { items, removeFromCart, updateQuantity, total } = useCart();
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                <p className="text-gray-600 mb-8">Looks like you haven't added anything yet.</p>
                <Link to="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-green-700">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                <section className="lg:col-span-7">
                    <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
                        {items.map((item) => (
                            <li key={item.productId} className="flex py-6 sm:py-10">
                                <div className="flex-shrink-0">
                                    <img
                                        src={item.image || 'https://placehold.co/200x200'}
                                        alt={item.title}
                                        className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                        <div>
                                            <div className="flex justify-between">
                                                <h3 className="text-sm">
                                                    <Link to={`/products/${item.productId}`} className="font-medium text-gray-700 hover:text-gray-800">
                                                        {item.title}
                                                    </Link>
                                                </h3>
                                            </div>
                                            <p className="mt-1 text-sm font-medium text-gray-900">${item.price}</p>
                                        </div>

                                        <div className="flex items-center mt-4 sm:mt-0">
                                            <label className="sr-only">Quantity</label>
                                            <div className="flex items-center border border-gray-300 rounded-md">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                                    className="p-2 text-gray-600 hover:text-primary transition-colors"
                                                >
                                                    -
                                                </button>
                                                <span className="px-4 text-gray-900 font-medium">{item.quantity}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                                    className="p-2 text-gray-600 hover:text-primary transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div className="ml-4">
                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.productId)}
                                                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                                                    title="Remove item"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-16 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5">
                    <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
                    <dl className="mt-6 space-y-4">
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <dt className="text-base font-medium text-gray-900">Order total</dt>
                            <dd className="text-base font-medium text-gray-900">${total.toFixed(2)}</dd>
                        </div>
                    </dl>

                    <div className="mt-6">
                        <button
                            type="button"
                            onClick={() => navigate('/checkout')}
                            className="w-full bg-primary border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-primary"
                        >
                            Proceed to Checkout <ArrowRight className="inline ml-2 h-4 w-4" />
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CartPage;
