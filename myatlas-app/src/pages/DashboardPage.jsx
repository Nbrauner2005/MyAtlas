import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Alert
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import PublicIcon from '@mui/icons-material/Public';
import MapIcon from '@mui/icons-material/Map';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PlaceIcon from '@mui/icons-material/Place';
import ExploreIcon from '@mui/icons-material/Explore';

import { useDestinations } from '../hooks/useDestinations';
import { useAuth } from '../hooks/useAuth';
import DestinationCard from '../components/DestinationCard';
import StatCard from '../components/StatCard';
import { Link } from 'react-router-dom';

function DashboardPage() {
    const { username } = useAuth();

    const {
        data: destinations = [],
        isLoading,
        isError,
        error
    } = useDestinations();

    const visited = destinations.filter(
        destination => destination.status === 'visited'
    );

    const planned = destinations.filter(
        destination => destination.status === 'planned'
    );

    const wishlist = destinations.filter(
        destination => destination.status === 'wishlist'
    );

    const countriesVisited = new Set(
        visited.map(destination =>
            destination.country.trim().toLowerCase()
        )
    ).size;

    const recentDestinations = [...destinations]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 6);

    return (
        <Box>
            {/* Dashboard heading */}
            <Box sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
                mb: 4
            }}>
                <Box>
                    <Typography variant="h4" color="secondary">
                        Welcome back, {username}!
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Your world, your journey. Discover, plan
                        and remember your adventures.
                    </Typography>
                </Box>

                <Button
                 variant="contained"
                 startIcon={<AddIcon />}
                 component={Link}
                 to="/destinations/add"
            >
                   Add destination
            </Button>
            </Box>

            {/* Loading state */}
            {isLoading && (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CircularProgress />

                    <Typography color="text.secondary" sx={{ mt: 2 }}>
                        Loading your travel collection...
                    </Typography>
                </Box>
            )}

            {/* Error state */}
            {isError && (
                <Alert severity="error">
                    {error.message}
                </Alert>
            )}

            {!isLoading && !isError && (
                <>
                    {/* Dashboard statistics */}
                    <Box sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                            xl: 'repeat(4, 1fr)'
                        },
                        gap: 3,
                        mb: 5
                    }}>
                        <StatCard
                            title="Total destinations"
                            value={destinations.length}
                            icon={<PublicIcon />}
                            color="#0D9488"
                        />

                        <StatCard
                            title="Countries visited"
                            value={countriesVisited}
                            icon={<MapIcon />}
                            color="#2563EB"
                        />

                        <StatCard
                            title="Planned trips"
                            value={planned.length}
                            icon={<CalendarMonthIcon />}
                            color="#D97706"
                        />

                        <StatCard
                            title="Wishlist destinations"
                            value={wishlist.length}
                            icon={<PlaceIcon />}
                            color="#9333EA"
                        />
                    </Box>

                    {/* Recent destinations heading */}
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h5" color="secondary">
                            Recent destinations
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Your latest additions to your travel collection.
                        </Typography>
                    </Box>

                    {/* Empty state */}
                    {destinations.length === 0 ? (
                        <Box sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            border: '1px dashed #CBD5E1',
                            textAlign: 'center',
                            py: 8,
                            px: 3
                        }}>
                            <ExploreIcon sx={{
                                fontSize: 72,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography variant="h5" color="secondary">
                                Your adventure starts here
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Add your first destination and start
                                building your personal travel collection.
                            </Typography>

                            <Button
                             variant="contained"
                             startIcon={<AddIcon />}
                             component={Link}
                             to="/destinations/add"
                            >
                            Add your first destination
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
                            {recentDestinations.map(destination => (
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

export default DashboardPage;