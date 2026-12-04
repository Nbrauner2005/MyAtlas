import { createContext } from 'react';
import {
    useQuery,
    useMutation,
    useQueryClient
} from '@tanstack/react-query';

import { useAuth } from '../hooks/useAuth';

import {
    getFavourites,
    addFavourite,
    updateFavourite,
    deleteFavourite
} from '../api/favourites-api';

export const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
    const { token, username } = useAuth();
    const queryClient = useQueryClient();

    const queryKey = ['favourites', username];

    // Retrieve the user's favourites
    const {
        data: favourites = [],
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey,
        queryFn: () => getFavourites(token),
        enabled: Boolean(token),
        staleTime: 30000,
        retry: false
    });

    // Refresh favourites after a database change
    const refreshFavourites = () => {
        return queryClient.invalidateQueries({
            queryKey
        });
    };

    // Add favourite
    const addMutation = useMutation({
        mutationFn: favourite =>
            addFavourite(token, favourite),

        onSuccess: refreshFavourites
    });

    // Update favourite
    const updateMutation = useMutation({
        mutationFn: ({ id, favourite }) =>
            updateFavourite(token, id, favourite),

        onSuccess: refreshFavourites
    });

    // Remove favourite
    const deleteMutation = useMutation({
        mutationFn: id =>
            deleteFavourite(token, id),

        onSuccess: refreshFavourites
    });

    // Find a favourite by its destination ID
    const findFavourite = destinationId => {
        return favourites.find(favourite =>
            favourite.destinationId?._id === destinationId
        );
    };

    // Check whether a destination is already favourited
    const isFavourite = destinationId => {
        return Boolean(findFavourite(destinationId));
    };

    // Toggle favourite status
    const toggleFavourite = async destinationId => {
        const existingFavourite = findFavourite(destinationId);

        if (existingFavourite) {
            return deleteMutation.mutateAsync(
                existingFavourite._id
            );
        }

        return addMutation.mutateAsync({
            destinationId,
            notes: '',
            priority: 'medium'
        });
    };

    const value = {
        favourites,
        isLoading,
        isError,
        error,
        findFavourite,
        isFavourite,
        toggleFavourite,

        addFavourite: favourite =>
            addMutation.mutateAsync(favourite),

        updateFavourite: (id, favourite) =>
            updateMutation.mutateAsync({ id, favourite }),

        removeFavourite: id =>
            deleteMutation.mutateAsync(id),

        isMutating:
            addMutation.isPending ||
            updateMutation.isPending ||
            deleteMutation.isPending
    };

    return (
        <FavouritesContext.Provider value={value}>
            {children}
        </FavouritesContext.Provider>
    );
}