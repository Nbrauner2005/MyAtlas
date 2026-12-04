const API_URL = 'http://localhost:8080/api/users';

export const register = async (username, password) => {
    const response = await fetch(`${API_URL}?action=register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.msg || 'Registration failed.');
    }

    return data;
};

export const login = async (username, password) => {
    const response = await fetch(`${API_URL}?action=authenticate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.msg || 'Login failed.');
    }

    return data;
};