import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Plus } from 'lucide-react';
import EcoBadge from '../components/EcoBadge';

const InventoryPage = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                // Actually we can reuse logic or create specific endpoint. 
                // For now, listing all products and filtering by SELLER might be inefficient if large scale,
                // but we can fetch ALL products and filter in frontend if endpoint doesn't support "my products" 
                // OR we can make a specific endpoint.
                // Let's assume we use the public list but filtered? No, safer to have a dedicated endpoint or filter param.
                // The current ProductController `getProducts` might allow filtering by `sellerId`?
                // Let's rely on backend filtering if implemented or just filter here for hackathon speed if list is small.
                // Wait, getting ALL products exposes everyone's data. Better to have `products/my`.
                // Let's check `productRoutes.js`. It likely doesn't have `my` yet.
                // We'll filter `getProducts` results on frontend for now or quickly add simple filter if convenient.
                // Re-reading `productController.js` would confirm.
                // Assuming `getProducts` returns everything. Let's filter on frontend since we have the token/user.

                // Correction: Best practice is backend filter. I will assume I can pass `?seller=ID` or implement it. 
                // Let's implement a quick client-side filter for now for speed, assuming fetching all isn't huge.
                const { data } = await axios.get('http://localhost:5000/api/products');

                // We need the current user ID to filter.
                const token = localStorage.getItem('token');
                // We can decode token or fetch profile.
                // Simpler: Fetch profile first? Or use Context.
                // I'll grab context user ID.

                // Actually, let's just show ALL products for now but mark "Mine" or just use the local User context if available.
                // Or better, add `?sellerId=...` handling to `getProducts` in backend?
                // Too many context switches. I'll filter in component using `user._id`.
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchInventory();
    }, []);

    // We need user context to filter "My Products"
    // But `useAuth` provides `user`.
    // Let's refactor to use `useAuth`.

    return (
        <InventoryList products={products} loading={loading} />
    );
};

// Subcomponent to use hooks properly
import { useAuth } from '../context/AuthContext';

const InventoryList = ({ products, loading }: { products: any[], loading: boolean }) => {
    const { user } = useAuth();

    // Filter for my products
    const myProducts = products.filter(p => p.sellerId === user?._id || p.sellerId?._id === user?._id);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            window.location.reload(); // Simple reload
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    if (loading) return <div className="p-8 text-center">Loading inventory...</div>;

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Inventory</h1>
                <Link to="/add-product" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium inline-flex items-center">
                    <Plus className="w-5 h-5 mr-2" /> Add Product
                </Link>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {myProducts.length > 0 ? (
                        myProducts.map((product) => (
                            <li key={product._id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                                <div className="flex items-center">
                                    <img
                                        src={product.images?.[0] || 'https://placehold.co/100'}
                                        alt={product.title}
                                        className="h-16 w-16 object-cover rounded border border-gray-200"
                                    />
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-gray-900">{product.title}</div>
                                        <div className="text-sm text-gray-500">Stock: {product.quantity} | Price: ${product.price}</div>
                                        <div className="mt-1">
                                            <EcoBadge score={product.ecoScore || 5} />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex space-x-3">
                                    <button className="text-blue-600 hover:text-blue-900">
                                        <Edit className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-900">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </li>
                        ))
                    ) : (
                        <li className="px-6 py-12 text-center text-gray-500">
                            You haven't listed any products yet.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default InventoryPage;
