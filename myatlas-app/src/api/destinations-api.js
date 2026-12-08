const API_URL = `${import.meta.env.VITE_API_URL}/destinations`;

const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.msg || data.message || 'Something went wrong.'
        );
    }

    return data;
};

// GET all destinations
export const getDestinations = async (token, filters = {}) => {
    const params = new URLSearchParams(filters);

    const response = await fetch(`${API_URL}?${params}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return handleResponse(response);
};

// GET individual destination
export const getDestination = async (token, id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return handleResponse(response);
};

// CREATE destination
export const createDestination = async (token, destination) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(destination)
    });

    return handleResponse(response);
};

// UPDATE destination
export const updateDestination = async (token, id, destination) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(destination)
    });

    return handleResponse(response);
};

// DELETE destination
export const deleteDestination = async (token, id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return handleResponse(response);
};