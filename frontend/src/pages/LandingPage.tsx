import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, ShoppingBag, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-dark via-primary to-green-400 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
                <div className="relative max-w-7xl mx-auto text-center z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 drop-shadow-lg">
                        Turn Trash into <span className="text-secondary drop-shadow-md">Treasure</span>
                    </h1>
                    <p className="mt-4 text-2xl text-green-50 max-w-3xl mx-auto mb-12 shadow-black drop-shadow-sm font-medium">
                        Join the circular economy. Buy, sell, and recycle used items to give them a second life.
                        Reduce waste, save money, and help the planet.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/products" className="bg-white text-primary-dark hover:bg-green-50 px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2">
                            Start Exploring <ArrowRight className="w-6 h-6" />
                        </Link>
                        <Link to="/register" className="bg-secondary text-white hover:bg-yellow-600 px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-xl hover:scale-105 border border-white/20">
                            Join Now
                        </Link>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                        <div className="glass-card p-8 rounded-2xl md:transform md:-translate-y-10 z-20 bg-white/80">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <Recycle className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-800">Recycle Responsibly</h3>
                            <p className="text-gray-600 leading-relaxed">Find buyers for your recyclable materials or used items instead of throwing them away.</p>
                        </div>
                        <div className="glass-card p-8 rounded-2xl md:transform md:-translate-y-10 z-20 bg-white/80">
                            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <ShoppingBag className="w-10 h-10 text-secondary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-800">Buy Second-Hand</h3>
                            <p className="text-gray-600 leading-relaxed">Discover unique, vintage, and refurbished items at great prices.</p>
                        </div>
                        <div className="glass-card p-8 rounded-2xl md:transform md:-translate-y-10 z-20 bg-white/80">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-800">Make an Impact</h3>
                            <p className="text-gray-600 leading-relaxed">Track your contribution to waste reduction and see your eco-impact grow.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
