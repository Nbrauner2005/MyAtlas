import { Box, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import DestinationForm from '../components/DestinationForm';
import { createDestination } from '../api/destinations-api';
import { useAuth } from '../hooks/useAuth';

function AddDestinationPage() {
    const { token, username } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: destination =>
            createDestination(token, destination),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['destinations', username]
            });

            navigate('/destinations');
        }
    });

    return (
        <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/destinations')}
                sx={{ mb: 2 }}
            >
                Back to destinations
            </Button>

            <Typography variant="h4" color="secondary">
                Add a destination
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mt: 1, mb: 4 }}
            >
                Every adventure starts somewhere.
                Add a new place to your personal travel collection.
            </Typography>

            <DestinationForm
                onSubmit={destination => mutation.mutate(destination)}
                onCancel={() => navigate('/destinations')}
                loading={mutation.isPending}
                error={mutation.error?.message}
                submitLabel="Add destination"
            />
        </Box>
    );
}

export default AddDestinationPage;