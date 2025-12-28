import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center space-x-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                                <span className="text-white font-bold text-xl">T</span>
                            </div>
                            <span className="font-bold text-2xl text-gray-800 tracking-tight">Trash<span className="text-primary">2</span><span className="text-secondary">Treasure</span></span>
                        </Link>
                        <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
                            <Link to="/products" className="text-gray-600 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-primary hover:text-primary-dark text-sm font-semibold transition-all">
                                Marketplace
                            </Link>
                            {user && user.role === 'SELLER' && (
                                <Link to="/dashboard" className="text-gray-600 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-primary hover:text-primary-dark text-sm font-semibold transition-all">
                                    Dashboard
                                </Link>
                            )}
                            {user && user.role === 'CUSTOMER' && (
                                <>
                                    <Link to="/recycle" className="text-gray-600 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-primary hover:text-primary-dark text-sm font-semibold transition-all">
                                        Recycle
                                    </Link>
                                    <Link to="/orders" className="text-gray-600 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-primary hover:text-primary-dark text-sm font-semibold transition-all">
                                        Orders
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                        {user ? (
                            <>
                                <Link to="/cart" className="p-2 relative rounded-full text-gray-500 hover:text-primary hover:bg-green-50 transition-colors focus:outline-none">
                                    <ShoppingCart className="h-6 w-6" />
                                </Link>
                                <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                                    <div className="flex flex-col text-right">
                                        <span className="text-sm font-bold text-gray-800">{user.name}</span>
                                        <span className="text-xs text-primary font-medium">{user.role}</span>
                                    </div>
                                    <button onClick={handleLogout} className="p-2 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors focus:outline-none" title="Logout">
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                                {user.role === 'ADMIN' && (
                                    <Link to="/admin/dashboard" className="bg-gray-800 text-white px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors">Admin</Link>
                                )}
                            </>
                        ) : (
                            <div className="space-x-4 flex items-center">
                                <Link to="/login" className="text-gray-700 hover:text-primary font-semibold text-sm transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
