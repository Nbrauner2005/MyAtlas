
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
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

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
            {/* Dashboard welcome banner */}
            <Box sx={{
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(120deg, #134E4A 0%, #0F766E 65%, #0D9488 100%)',
                borderRadius: 4,
                p: { xs: 3, md: 5 },
                mb: 4,
                minHeight: 240,
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(13, 148, 136, 0.15)'
            }}>
                {/* Decorative circles */}
                <Box sx={{
                    position: 'absolute',
                    width: 340,
                    height: 340,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.12)',
                    right: -60,
                    top: -100,
                    pointerEvents: 'none'
                }} />

                <Box sx={{
                    position: 'absolute',
                    width: 260,
                    height: 260,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.15)',
                    right: -20,
                    top: -60,
                    pointerEvents: 'none'
                }} />

                {/* Welcome content */}
                <Box sx={{
                    position: 'relative',
                    zIndex: 1,
                    flex: 1,
                    maxWidth: 650
                }}>
                    <Typography
                        variant="overline"
                        sx={{
                            color: '#99F6E4',
                            letterSpacing: 2,
                            fontWeight: 600
                        }}
                    >
                        Your world. Your journey.
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            color: '#FFFFFF',
                            fontWeight: 700,
                            mt: 1,
                            overflowWrap: 'anywhere',
                            fontSize: {
                                xs: '1.8rem',
                                md: '2.3rem'
                            }
                        }}
                    >
                        Welcome back, {username}!
                    </Typography>

                    <Typography sx={{
                        color: '#CCFBF1',
                        mt: 1.5,
                        mb: 3,
                        maxWidth: 480,
                        lineHeight: 1.7
                    }}>
                        Every destination has a story.
                        Discover new places, plan your next
                        adventure and keep your travel
                        memories in one place.
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        component={Link}
                        to="/destinations/add"
                        sx={{
                            bgcolor: '#FFFFFF',
                            color: '#134E4A',
                            px: 3,
                            py: 1.3,
                            fontWeight: 600,
                            '&:hover': {
                                bgcolor: '#CCFBF1'
                            }
                        }}
                    >
                        Add destination
                    </Button>
                </Box>

                {/* Decorative compass */}
                <Box sx={{
                    display: {
                        xs: 'none',
                        md: 'flex'
                    },
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    width: 180,
                    height: 180,
                    ml: 3,
                    position: 'relative',
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.2)'
                }}>
                    <ExploreIcon sx={{
                        fontSize: 125,
                        color: '#99F6E4',
                        transform: 'rotate(-15deg)'
                    }} />
                </Box>
            </Box>

            {/* Loading state */}
            {isLoading && (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CircularProgress />

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 2 }}
                    >
                        Loading your travel collection...
                    </Typography>
                </Box>
            )}

            {/* Error state */}
            {isError && (
                <Alert severity="error">
                    {error?.message || 'Unable to load destinations.'}
                </Alert>
            )}

            {!isLoading && !isError && (
                <>
                    {/* Statistics heading */}
                    <Box sx={{ mb: 2.5 }}>
                        <Typography
                            variant="h5"
                            color="secondary"
                        >
                            Your travel overview
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                        >
                            A snapshot of your adventures
                            and future plans.
                        </Typography>
                    </Box>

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
                    <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 2,
                        mb: 3
                    }}>
                        <Box>
                            <Typography
                                variant="h5"
                                color="secondary"
                            >
                                Recent destinations
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 0.5 }}
                            >
                                Your latest additions to your
                                travel collection.
                            </Typography>
                        </Box>

                        {destinations.length > 0 && (
                            <Button
                                component={Link}
                                to="/destinations"
                                endIcon={<ArrowForwardIcon />}
                            >
                                View all destinations
                            </Button>
                        )}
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

                            <Typography
                                variant="h5"
                                color="secondary"
                            >
                                Your adventure starts here
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Add your first destination
                                and start building your
                                personal travel collection.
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
