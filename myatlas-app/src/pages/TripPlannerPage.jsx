import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from '@mui/material';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';

import { Link } from 'react-router-dom';
import { useDestinations } from '../hooks/useDestinations';
import DestinationCard from '../components/DestinationCard';

function TripPlannerPage() {
    const {
        data: destinations = [],
        isLoading,
        isError,
        error
    } = useDestinations({ status: 'planned' });

    const plannedTrips = [...destinations].sort((a, b) => {
        const dateA = a.dateArrived
            ? new Date(a.dateArrived).getTime()
            : Infinity;

        const dateB = b.dateArrived
            ? new Date(b.dateArrived).getTime()
            : Infinity;

        if (dateA === dateB) return 0;

        return dateA - dateB;
    });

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
                        Trip Planner
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Organise your upcoming trips and future adventures.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/destinations/add"
                >
                    Plan a trip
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
                        {plannedTrips.length} planned trips
                    </Typography>

                    {plannedTrips.length === 0 ? (
                        <Box sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            border: '1px dashed #CBD5E1',
                            textAlign: 'center',
                            py: 8,
                            px: 3
                        }}>
                            <CalendarMonthIcon sx={{
                                fontSize: 64,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography variant="h5" color="secondary">
                                Your next adventure awaits
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Start planning your next trip and
                                keep all your travel plans in one place.
                            </Typography>

                            <Button
                                variant="contained"
                                component={Link}
                                to="/destinations/add"
                            >
                                Plan a trip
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
                            {plannedTrips.map(destination => (
                                <Box key={destination._id}>
                                    <Typography
                                        variant="body2"
                                        color="primary"
                                        sx={{
                                            mb: 1,
                                            fontWeight: 600
                                        }}
                                    >
                                        {destination.dateArrived
                                            ? new Date(
                                                destination.dateArrived
                                            ).toLocaleDateString('en-IE', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric',
                                                timeZone: 'UTC'
                                            })
                                            : 'Travel dates not set'}
                                    </Typography>

                                    <DestinationCard
                                        destination={destination}
                                    />
                                </Box>
                            ))}
                        </Box>
                    )}
                </>
            )}
        </Box>
    );
}

export default TripPlannerPage;