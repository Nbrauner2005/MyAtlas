import {
    Box,
    Typography,
    Button,
    Card,
    CardMedia,
    Chip,
    Rating,
    Divider,
    CircularProgress,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/Delete';
import FavouriteButton from '../components/FavouriteButton';
import PlaceIcon from '@mui/icons-material/Place';
import PublicIcon from '@mui/icons-material/Public';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';
import { useParams, useNavigate } from 'react-router-dom';
import { useDestination } from '../hooks/useDestination';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../hooks/useAuth';
import { deleteDestination } from '../api/destinations-api';

const statusConfig = {
    visited: { label: 'Visited', color: 'success' },
    planned: { label: 'Planned', color: 'info' },
    wishlist: { label: 'Wishlist', color: 'warning' }
};

function formatDate(date) {
    if (!date) return 'Not specified';

    return new Date(date).toLocaleDateString('en-IE', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
}

function DestinationDetailsPage() {
    const { id } = useParams();
const navigate = useNavigate();
const { token, username } = useAuth();
const queryClient = useQueryClient();

const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

const deleteMutation = useMutation({
    mutationFn: () => deleteDestination(token, id),

    onSuccess: async () => {
        await queryClient.invalidateQueries({
            queryKey: ['destinations', username]
        });

        await queryClient.invalidateQueries({
            queryKey: ['favourites', username]
        });

        navigate('/destinations', { replace: true });
    }
});

    const {
        data: destination,
        isLoading,
        isError,
        error
    } = useDestination(id);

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

    const status = statusConfig[destination.status]
        || statusConfig.wishlist;

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/destinations')}
                sx={{ mb: 3 }}
            >
                Back to destinations
            </Button>

            {/* Destination image */}
            <Card sx={{ mb: 4, overflow: 'hidden' }}>
                {destination.imageUrl ? (
                    <CardMedia
                        component="img"
                        height="320"
                        image={destination.imageUrl}
                        alt={destination.name}
                        sx={{ objectFit: 'cover' }}
                    />
                ) : (
                    <Box sx={{
                        height: 320,
                        bgcolor: '#CCFBF1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <PublicIcon sx={{
                            fontSize: 110,
                            color: 'primary.main'
                        }} />
                    </Box>
                )}

                {/* Destination heading */}
                <Box sx={{ p: 4 }}>
                    <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 2
                    }}>
                        <Box>
                            <Typography
                                variant="h4"
                                color="secondary"
                            >
                                {destination.name}
                            </Typography>

                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                mt: 1
                            }}>
                                <PlaceIcon color="action" />

                                <Typography color="text.secondary">
                                    {destination.country}
                                </Typography>

                                <Chip
                                    label={status.label}
                                    color={status.color}
                                    size="small"
                                />
                            </Box>
                        </Box>

                        <Box sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1
                        }}>
                            <FavouriteButton destinationId={destination._id} />

                            <Button
                                 variant="contained"
                                 startIcon={<EditIcon />}
                                 onClick={() => navigate(`/destinations/${id}/edit`)}
                            >
                                Edit
                            </Button>

                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<DeleteOutlineIcon />}
                                onClick={() => setDeleteDialogOpen(true)}
                            >
                             Delete
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Card>

            {/* Destination information */}
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: '2fr 1fr'
                },
                gap: 3,
                alignItems: 'start'
            }}>
                <Card sx={{ p: 4 }}>
                    <Typography variant="h5" color="secondary">
                        About this destination
                    </Typography>

                    <Typography sx={{
                        mt: 2,
                        whiteSpace: 'pre-wrap'
                    }}>
                        {destination.description ||
                            'No description added yet.'}
                    </Typography>

                    <Divider sx={{ my: 4 }} />

                    <Typography variant="h5" color="secondary">
                        Activities
                    </Typography>

                    {destination.activities?.length > 0 ? (
                        <Box sx={{ mt: 2 }}>
                            {destination.activities.map(
                                (activity, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5,
                                            mb: 2
                                        }}
                                    >
                                        <CheckCircleOutlineIcon
                                            color="primary"
                                        />

                                        <Typography>
                                            {activity}
                                        </Typography>
                                    </Box>
                                )
                            )}
                        </Box>
                    ) : (
                        <Typography
                            color="text.secondary"
                            sx={{ mt: 2 }}
                        >
                            No activities added yet.
                        </Typography>
                    )}
                </Card>

                {/* Travel information */}
                <Card sx={{ p: 3 }}>
                    <Typography variant="h6" color="secondary">
                        Travel information
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        mt: 3
                    }}>
                        <CalendarMonthIcon color="primary" />

                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Arrival date
                            </Typography>

                            <Typography>
                                {formatDate(destination.dateArrived)}
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        mt: 3
                    }}>
                        <CalendarMonthIcon color="primary" />

                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Departure date
                            </Typography>

                            <Typography>
                                {formatDate(destination.dateLeft)}
                            </Typography>
                        </Box>
                    </Box>

                    {destination.status === 'visited' && (
                        <>
                            <Divider sx={{ my: 3 }} />

                            <Typography
                                variant="h6"
                                color="secondary"
                            >
                                Experience rating
                            </Typography>

                            {destination.rating != null ? (
                                <Rating
                                    value={destination.rating}
                                    readOnly
                                    size="large"
                                    sx={{ mt: 1 }}
                                />
                            ) : (
                                <Typography
                                    color="text.secondary"
                                    sx={{ mt: 1 }}
                                >
                                    Not rated yet.
                                </Typography>
                            )}
                        </>
                    )}

                    <Divider sx={{ my: 3 }} />

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Added to MyAtlas
                    </Typography>

                    <Typography sx={{ mt: 0.5 }}>
                        {formatDate(destination.createdAt)}
                    </Typography>
                </Card>
            </Box>
            <Dialog
    open={deleteDialogOpen}
    onClose={() => {
        if (!deleteMutation.isPending) {
            setDeleteDialogOpen(false);
            deleteMutation.reset();
        }
    }}
    fullWidth
    maxWidth="xs"
>
    <DialogTitle>
        Delete {destination.name}?
    </DialogTitle>

    <DialogContent>
        <DialogContentText>
            Are you sure you want to delete this destination?
            Its travel information, activities and associated
            favourite entry will be permanently removed.
            This action cannot be undone.
        </DialogContentText>

        {deleteMutation.isError && (
            <Alert severity="error" sx={{ mt: 2 }}>
                {deleteMutation.error.message}
            </Alert>
        )}
    </DialogContent>

    <DialogActions sx={{ p: 2 }}>
        <Button
            disabled={deleteMutation.isPending}
            onClick={() => {
                setDeleteDialogOpen(false);
                deleteMutation.reset();
            }}
        >
            Cancel
        </Button>

        <Button
            variant="contained"
            color="error"
            disabled={deleteMutation.isPending}
            onClick={() => deleteMutation.mutate()}
        >
            {deleteMutation.isPending
                ? 'Deleting...'
                : 'Delete destination'}
        </Button>
    </DialogActions>
</Dialog>
        </Box>
    );
}

export default DestinationDetailsPage;