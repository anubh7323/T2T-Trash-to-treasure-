import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (userData: any) => void;
    register: (userData: any) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Validate token or fetch user me
            // For now, simplify or decode if needed. 
            // Better: fetch /api/auth/me
            checkUserLoggedIn(token);
        } else {
            setLoading(false);
        }
    }, []);

    const checkUserLoggedIn = async (token: string) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            const { data } = await axios.get('http://localhost:5000/api/auth/me', config);
            setUser(data);
        } catch (error) {
            localStorage.removeItem('token');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    const login = async (userData: any) => {
        // Expect userData to contain token and user info from login API response
        localStorage.setItem('token', userData.token);
        setUser({
            _id: userData._id,
            name: userData.name,
            email: userData.email,
            role: userData.role
        });
    };

    const register = (userData: any) => {
        localStorage.setItem('token', userData.token);
        setUser({
            _id: userData._id,
            name: userData.name,
            email: userData.email,
            role: userData.role
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
