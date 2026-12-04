import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from '@mui/material';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import DestinationForm from '../components/DestinationForm';
import { useDestination } from '../hooks/useDestination';
import { useAuth } from '../hooks/useAuth';
import { updateDestination } from '../api/destinations-api';

function EditDestinationPage() {
    const { id } = useParams();
    const { token, username } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {
        data: destination,
        isLoading,
        isError,
        error
    } = useDestination(id);

    const mutation = useMutation({
        mutationFn: updatedDestination =>
            updateDestination(token, id, updatedDestination),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['destinations', username]
            });

            navigate(`/destinations/${id}`);
        }
    });

    if (isLoading) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !destination) {
        return (
            <Box>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/destinations')}
                    sx={{ mb: 3 }}
                >
                    Back to destinations
                </Button>

                <Alert severity="error">
                    {error?.message || 'Destination not found.'}
                </Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(`/destinations/${id}`)}
                sx={{ mb: 2 }}
            >
                Back to destination
            </Button>

            <Typography variant="h4" color="secondary">
                Edit {destination.name}
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mt: 1, mb: 4 }}
            >
                Update your travel information, plans and memories.
            </Typography>

            <DestinationForm
                key={id}
                initialValues={destination}
                onSubmit={updatedDestination =>
                    mutation.mutate(updatedDestination)
                }
                onCancel={() =>
                    navigate(`/destinations/${id}`)
                }
                loading={mutation.isPending}
                error={mutation.error?.message}
                submitLabel="Save changes"
            />
        </Box>
    );
}

export default EditDestinationPage;