import { useQuery } from '@tanstack/react-query';
import { getDestination } from '../api/destinations-api';
import { useAuth } from './useAuth';

export function useDestination(id) {
    const { token, username } = useAuth();

    return useQuery({
        queryKey: ['destinations', username, 'detail', id],
        queryFn: () => getDestination(token, id),
        enabled: Boolean(token && id),
        staleTime: 30000,
        retry: false
    });
}