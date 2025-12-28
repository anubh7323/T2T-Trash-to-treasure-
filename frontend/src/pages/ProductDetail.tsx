import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import EcoBadge from '../components/EcoBadge';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (product) {
            addToCart({
                productId: product._id,
                title: product.title,
                price: product.price,
                image: product.images[0],
                quantity: 1
            });
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden sm:aspect-w-2 sm:aspect-h-3">
                    <img
                        src={product.images[0] || 'https://placehold.co/600x600'}
                        alt={product.title}
                        className="w-full h-full object-center object-cover"
                    />
                </div>
                <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.title}</h1>
                    <div className="mt-3">
                        <h2 className="sr-only">Product information</h2>
                        <p className="text-3xl text-primary font-bold">${product.price}</p>
                    </div>
                    <div className="mt-3">
                        <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${product.condition === 'Recyclable' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {product.condition}
                        </span>
                        <div className="ml-4">
                            <EcoBadge score={product.ecoScore || 5} />
                        </div>
                    </div>

                    <div className="mt-6">
                        <h3 className="sr-only">Description</h3>
                        <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.description.replace(/\n/g, '<br/>') }} />
                    </div>

                    <div className="mt-8 flex">
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={product.quantity <= 0}
                            className={`flex max-w-xs flex-1 items-center justify-center rounded-md border border-transparent px-8 py-3 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${product.quantity > 0 ? (added ? 'bg-green-700' : 'bg-primary hover:bg-green-700') : 'bg-gray-400 cursor-not-allowed'}`}
                        >
                            {product.quantity > 0 ? (
                                added ? (
                                    <>Added! ✓</>
                                ) : (
                                    <>
                                        <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                                    </>
                                )
                            ) : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
