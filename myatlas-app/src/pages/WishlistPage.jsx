import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from '@mui/material';

import PlaceIcon from '@mui/icons-material/Place';
import AddIcon from '@mui/icons-material/Add';

import { Link } from 'react-router-dom';
import { useDestinations } from '../hooks/useDestinations';
import DestinationCard from '../components/DestinationCard';

function WishlistPage() {
    const {
        data: destinations = [],
        isLoading,
        isError,
        error
    } = useDestinations({ status: 'wishlist' });

    return (
        <Box>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
                mb: 4
            }}>
                <Box>
                    <Typography variant="h4" color="secondary">
                        Travel Wishlist
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Discover and save the places you dream of visiting.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/destinations/add"
                >
                    Add to wishlist
                </Button>
            </Box>

            {isLoading && <CircularProgress />}

            {isError && (
                <Alert severity="error">
                    {error.message}
                </Alert>
            )}

            {!isLoading && !isError && (
                <>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        {destinations.length} wishlist destinations
                    </Typography>

                    {destinations.length === 0 ? (
                        <Box sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            border: '1px dashed #CBD5E1',
                            textAlign: 'center',
                            py: 8,
                            px: 3
                        }}>
                            <PlaceIcon sx={{
                                fontSize: 64,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography variant="h5" color="secondary">
                                Dream big, travel further
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Create your personal travel bucket list
                                and keep track of the places you want
                                to explore.
                            </Typography>

                            <Button
                                variant="contained"
                                component={Link}
                                to="/destinations/add"
                            >
                                Add to wishlist
                            </Button>
                        </Box>
                    ) : (
                        <Box sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                md: 'repeat(2, 1fr)',
                                xl: 'repeat(3, 1fr)'
                            },
                            gap: 3
                        }}>
                            {destinations.map(destination => (
                                <DestinationCard
                                    key={destination._id}
                                    destination={destination}
                                />
                            ))}
                        </Box>
                    )}
                </>
            )}
        </Box>
    );
}

export default WishlistPage;