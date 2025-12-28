import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import EcoBadge from '../components/EcoBadge';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = products.filter((product: any) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="text-center py-20">Loading...</div>;
    }

    const container = {
        hidden: { opacity: 1, scale: 0 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                delayChildren: 0.1,
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Sustainability Marketplace</h1>

                <div className="mt-4 md:mt-0 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2"
                        placeholder="Search for eco-treasures..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <motion.div
                className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                {filteredProducts.map((product: any) => (
                    <motion.div key={product._id} variants={item} whileHover={{ scale: 1.03 }} className="group relative bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-xl bg-gray-200">
                            <img
                                src={product.images?.[0] || 'https://placehold.co/600x400'}
                                alt={product.title}
                                className="w-full h-48 object-center object-cover group-hover:opacity-90 transition-opacity"
                            />
                        </div>
                        <div className="p-4 flex flex-col justify-between h-40">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    <Link to={`/products/${product._id}`}>
                                        <span aria-hidden="true" className="absolute inset-0" />
                                        {product.title}
                                    </Link>
                                </h3>
                                <p className="text-sm text-gray-500 truncate">{product.description}</p>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                                <p className="text-xl font-bold text-primary">${product.price}</p>
                                <EcoBadge score={product.ecoScore || 5} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default ProductList;
