import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { Upload, X, Loader } from 'lucide-react';

const RecyclePage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [formData, setFormData] = useState({
        itemName: '',
        description: '',
        category: 'Plastic',
        weight: '',
        images: '' // Simple string input for now (mock upload)
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            // Convert images string to array if needed, handled as array in backend
            // The backend expects an array of image URLs, so we convert the single string input
            const payload = { ...formData, images: formData.images ? [formData.images] : [] };

            await axios.post('http://localhost:5000/api/recycle', payload, config);

            addToast('Recycle request submitted successfully! (+50 Eco-Points Pending)', 'success');
            setFormData({
                itemName: '',
                description: '',
                category: 'Plastic', // Reset to default category
                weight: '',
                images: ''
            });
            navigate('/dashboard'); // Or stay here?
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to submit request');
            addToast('Failed to submit request', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="max-w-7xl mx-auto py-12 px-4 text-center">
                <h2 className="text-2xl font-bold mb-4">Please log in to recycle items.</h2>
                <button onClick={() => navigate('/login')} className="bg-primary text-white px-6 py-2 rounded">
                    Login
                </button>
            </div>
        );
    }

    if (success) {
        return (
            <div className="max-w-7xl mx-auto py-12 px-4 text-center">
                <div className="rounded-md bg-green-50 p-4 mb-6 inline-block">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-green-800">
                                Request Submitted Successfully!
                            </h3>
                            <div className="mt-2 text-sm text-green-700">
                                <p>Thank you for contributing to a greener planet. We will review your request shortly.</p>
                            </div>
                            <div className="mt-4">
                                <button type="button" onClick={() => setSuccess(false)} className="bg-green-50 px-2 py-1.5 rounded-md text-sm font-medium text-green-800 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-green-50 focus:ring-green-600">
                                    Submit Another
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }



    return (
        <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-dark to-primary sm:text-5xl drop-shadow-sm">
                    Recycle & Earn
                </h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Turn your waste into <span className="font-semibold text-secondary">eco-points</span>. Submit details about your recyclable items below.
                </p>
            </div>

            <div className="glass-card p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    {error && <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-md text-sm">{error}</div>}

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor="itemName" className="block text-sm font-semibold text-gray-700 mb-1">Item Name</label>
                            <input
                                type="text"
                                name="itemName"
                                id="itemName"
                                required
                                value={formData.itemName}
                                onChange={handleChange}
                                className="block w-full border-gray-200 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm bg-white/50 backdrop-blur-sm py-2.5"
                                placeholder="e.g. Cardboard Box Bundle"
                            />
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category} // Correct state variable
                                onChange={handleChange}
                                className="block w-full border-gray-200 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm bg-white/50 backdrop-blur-sm py-2.5"
                            >
                                <option value="Plastic">Plastic</option>
                                <option value="Paper">Paper</option>
                                <option value="Glass">Glass</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Metal">Metal</option>
                                <option value="Textile">Textile</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="weight" className="block text-sm font-semibold text-gray-700 mb-1">Estimated Weight (kg)</label>
                        <div className="relative rounded-md shadow-sm">
                            <input
                                type="number"
                                name="weight"
                                id="weight"
                                required
                                min="0.1"
                                step="0.1"
                                value={formData.weight}
                                onChange={handleChange}
                                className="block w-full border-gray-200 rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-white/50 backdrop-blur-sm py-2.5 pr-12"
                                placeholder="0.0"
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">kg</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            required
                            value={formData.description}
                            onChange={handleChange}
                            className="block w-full border-gray-200 rounded-lg shadow-sm focus:ring-primary focus:border-primary sm:text-sm bg-white/50 backdrop-blur-sm py-2.5"
                            placeholder="Briefly describe the condition and contents..."
                        />
                    </div>

                    <div>
                        <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-1">Image URL (Optional)</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors bg-white/30 backdrop-blur-sm cursor-text" onClick={() => document.getElementById('images')?.focus()}>
                            <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="text-sm text-gray-600">
                                    <input
                                        type="text"
                                        name="images"
                                        id="images"
                                        value={formData.images}
                                        onChange={handleChange}
                                        className="sr-only focus:not-sr-only focus:relative w-full text-center bg-transparent border-none focus:ring-0 p-0 placeholder-gray-500"
                                        placeholder="Paste image URL here"
                                    />
                                    {!formData.images && <span className="text-primary hover:text-primary-dark font-medium cursor-pointer">Upload a file</span>}
                                    {!formData.images && <span className="pl-1">or drag and drop</span>}
                                </div>
                                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-bold text-white transition-all transform hover:-translate-y-1 ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-primary to-primary-dark hover:shadow-xl'}`}
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <Loader className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                                    Submitting...
                                </span>
                            ) : (
                                'Submit Request'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecyclePage;
