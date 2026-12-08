const API_URL = `${import.meta.env.VITE_API_URL}/favourites`;

const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.msg || data.message || 'Something went wrong.'
        );
    }

    return data;
};

// GET all favourites
export const getFavourites = async (token) => {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return handleResponse(response);
};

// CREATE favourite
export const addFavourite = async (token, favourite) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(favourite)
    });

    return handleResponse(response);
};

// UPDATE favourite
export const updateFavourite = async (token, id, favourite) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(favourite)
    });

    return handleResponse(response);
};

// DELETE favourite
export const deleteFavourite = async (token, id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return handleResponse(response);
};