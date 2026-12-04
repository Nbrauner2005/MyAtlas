import { useQuery } from '@tanstack/react-query';
import { getDestinations } from '../api/destinations-api';
import { useAuth } from './useAuth';

export function useDestinations(filters = {}) {
    const { token, username } = useAuth();

    return useQuery({
        queryKey: ['destinations', username, filters],
        queryFn: () => getDestinations(token, filters),
        enabled: Boolean(token),
        staleTime: 30000,
        retry: false
    });
}