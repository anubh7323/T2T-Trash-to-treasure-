import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const CheckoutPage = () => {
    const { items, total, clearCart } = useCart();
    const { user } = useAuth(); // Assuming user data is available from AuthContext
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [address, setAddress] = useState('');
    const [billingAddress, setBillingAddress] = useState('');
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [couponMessage, setCouponMessage] = useState('');
    const [useEcoPoints, setUseEcoPoints] = useState(false);
    const ECO_POINT_VALUE = 0.1; // 10 points = $1

    // Calculate Eco Discount
    const ecoDiscount = useEcoPoints ? (user?.ecoPoints || 0) * ECO_POINT_VALUE : 0;
    const finalTotal = Math.max(0, total - discount - ecoDiscount);

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.post('http://localhost:5000/api/coupons/validate', { code: couponCode, cartTotal: total }, config);

            setDiscount(data.discountAmount);
            setCouponMessage(`Coupon Applied: -$${data.discountAmount.toFixed(2)}`);
            addToast('Coupon Applied!', 'success');
        } catch (err: any) {
            setDiscount(0);
            setCouponMessage(err.response?.data?.message || 'Invalid Coupon');
            addToast('Invalid Coupon', 'error');
        }
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const orderItems = items.map(item => ({
                productId: item.productId,
                quantity: item.quantity,
                price: item.price
            }));

            const { data } = await axios.post('http://localhost:5000/api/orders', {
                orderItems,
                shippingAddress: address,
                billingAddress: billingAddress || address,
                paymentMethod: 'Credit Card (Mock)',
                totalAmount: finalTotal,
                couponCode: discount > 0 ? couponCode : null,
                ecoPointsUsed: useEcoPoints ? (user?.ecoPoints || 0) : 0
            }, config);

            clearCart();
            navigate(`/order-success/${data._id}`); // Ideally create this page, or redirect home
            addToast('Order Placed Successfully!', 'success');
            // navigate('/'); // Removed redirect to home, stick to success page
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to place order');
            addToast(err.response?.data?.message || 'Order Failed', 'error');
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return <div className="text-center py-20">Your cart is empty</div>;
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                <div>
                    <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Shipping Address</label>
                            <textarea
                                required
                                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded focus:outline-none focus:ring-primary focus:border-primary"
                                rows={3}
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Enter your delivery address"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Billing Address</label>
                            <div className="mt-1 flex items-center mb-2">
                                <input
                                    type="checkbox"
                                    id="same-address"
                                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                                    onChange={(e) => {
                                        if (e.target.checked) setBillingAddress(address);
                                        else setBillingAddress('');
                                    }}
                                />
                                <label htmlFor="same-address" className="ml-2 block text-sm text-gray-900">
                                    Same as shipping address
                                </label>
                            </div>
                            <textarea
                                required
                                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded focus:outline-none focus:ring-primary focus:border-primary"
                                rows={3}
                                value={billingAddress}
                                onChange={(e) => setBillingAddress(e.target.value)}
                                placeholder="Enter your billing address"
                            />
                        </div>

                        {/* Coupon Section */}
                        <div className="py-4 border-t border-gray-200 mt-6">
                            <h3 className="text-lg font-medium text-gray-900">Discounts & Rewards</h3>

                            <div className="mt-4">
                                <label className="block text-sm font-medium text-gray-700">Coupon Code</label>
                                <div className="mt-1 flex rounded-md shadow-sm">
                                    <input
                                        type="text"
                                        className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-l-md border border-gray-300 focus:ring-primary focus:border-primary sm:text-sm"
                                        placeholder="Enter code (e.g. WELCOME10)"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleApplyCoupon}
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-r-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none"
                                    >
                                        Apply
                                    </button>
                                </div>
                                {couponMessage && <p className={`mt-2 text-sm ${discount > 0 ? 'text-green-600' : 'text-red-600'}`}>{couponMessage}</p>}
                            </div>

                            {/* Eco Points Redemption */}
                            <div className="mt-6 flex items-start">
                                <div className="flex items-center h-5">
                                    <input
                                        id="eco-points"
                                        name="eco-points"
                                        type="checkbox"
                                        checked={useEcoPoints}
                                        onChange={(e) => setUseEcoPoints(e.target.checked)}
                                        disabled={!user || user.ecoPoints <= 0}
                                        className="focus:ring-primary h-4 w-4 text-primary border-gray-300 rounded"
                                    />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="eco-points" className="font-medium text-gray-700">Redeem Eco-Points</label>
                                    <p className="text-gray-500">Available: {user?.ecoPoints || 0} points (Value: ${(user?.ecoPoints || 0) * ECO_POINT_VALUE})</p>
                                </div>
                            </div>
                        </div>

                        {error && <div className="text-red-500 text-sm">{error}</div>}

                        <div className="border-t border-gray-200 pt-4 space-y-2">
                            <div className="flex justify-between text-base font-medium text-gray-900">
                                <p>Subtotal</p>
                                <p>${total.toFixed(2)}</p>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-sm font-medium text-green-600">
                                    <p>Coupon Discount</p>
                                    <p>-${discount.toFixed(2)}</p>
                                </div>
                            )}
                            {useEcoPoints && ecoDiscount > 0 && (
                                <div className="flex justify-between text-sm font-medium text-green-600">
                                    <p>Eco Reward</p>
                                    <p>-${ecoDiscount.toFixed(2)}</p>
                                </div>
                            )}
                            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200 mt-2">
                                <p>Total</p>
                                <p>${finalTotal.toFixed(2)}</p>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 px-4 rounded-md text-white font-bold ${loading ? 'bg-gray-400' : 'bg-primary hover:bg-green-700'}`}
                        >
                            {loading ? 'Processing...' : 'Confirm Payment & Place Order'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
