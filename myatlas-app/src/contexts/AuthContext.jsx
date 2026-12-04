import { createContext, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { login, register } from '../api/auth-api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem('myatlasToken')
    );

    const [username, setUsername] = useState(
        () => localStorage.getItem('myatlasUsername')
    );

    const queryClient = useQueryClient();

    const isAuthenticated = Boolean(token);

    const authenticate = async (username, password) => {
        const data = await login(username, password);

        queryClient.clear();

        localStorage.setItem('myatlasToken', data.token);
        localStorage.setItem('myatlasUsername', data.username);

        setToken(data.token);
        setUsername(data.username);

        return data;
    };

    const signup = async (username, password) => {
        return await register(username, password);
    };

    const signout = () => {
        localStorage.removeItem('myatlasToken');
        localStorage.removeItem('myatlasUsername');

        setToken(null);
        setUsername(null);

        queryClient.clear();
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                username,
                isAuthenticated,
                authenticate,
                signup,
                signout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}