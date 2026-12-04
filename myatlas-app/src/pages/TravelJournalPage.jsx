import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from '@mui/material';

import MenuBookIcon from '@mui/icons-material/MenuBook';
import AddIcon from '@mui/icons-material/Add';

import { Link } from 'react-router-dom';
import { useDestinations } from '../hooks/useDestinations';
import DestinationCard from '../components/DestinationCard';

function TravelJournalPage() {
    const {
        data: destinations = [],
        isLoading,
        isError,
        error
    } = useDestinations({ status: 'visited' });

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
                        Travel Journal
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Revisit your adventures and treasured travel memories.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/destinations/add"
                >
                    Add a memory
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
                        {destinations.length} visited destinations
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
                            <MenuBookIcon sx={{
                                fontSize: 64,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography variant="h5" color="secondary">
                                Your story starts here
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Add a visited destination to begin
                                documenting your travel memories.
                            </Typography>

                            <Button
                                variant="contained"
                                component={Link}
                                to="/destinations/add"
                            >
                                Add a memory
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

export default TravelJournalPage;