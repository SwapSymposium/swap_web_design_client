import { useState } from 'react';
import { login } from '../services/api';

export const useAuth = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loginUser = async (apiUrl, userId, password) => {
        setLoading(true); setError(null);
        try {
            const data = await login(apiUrl, userId, password);
            setLoading(false); return data;
        } catch (error) {
            setError(error.response?.data?.message || 'Login Failed');
            setLoading(false); return null;
        }
    }
    return { loginUser, loading, error, setError }
}