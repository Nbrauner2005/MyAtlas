import { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    TextField,
    MenuItem,
    InputAdornment,
    CircularProgress,
    Alert,
    Card
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import PublicIcon from '@mui/icons-material/Public';

import { useDestinations } from '../hooks/useDestinations';
import DestinationCard from '../components/DestinationCard';
import { Link } from 'react-router-dom';

function DestinationsPage() {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [country, setCountry] = useState('');

    // Retrieve all destinations for country filter options
    const { data: allDestinations = [] } = useDestinations();

    const countries = [...new Set(
        allDestinations.map(destination => destination.country)
    )].sort();

    // Apply backend filters
    const filters = {};

    if (status) filters.status = status;
    if (country) filters.country = country;

    const {
        data: destinations = [],
        isLoading,
        isError,
        error
    } = useDestinations(filters);

    // Apply frontend search
    const filteredDestinations = destinations.filter(destination => {
        const searchTerm = search.trim().toLowerCase();

        return (
            destination.name.toLowerCase().includes(searchTerm) ||
            destination.country.toLowerCase().includes(searchTerm)
        );
    });

    const clearFilters = () => {
        setSearch('');
        setStatus('');
        setCountry('');
    };

    return (
        <Box>
            {/* Page heading */}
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
                        My Destinations
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 1 }}
                    >
                        Explore and manage your personal travel collection.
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

            {/* Search and filters */}
            <Card sx={{ p: 3, mb: 4 }}>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '2fr 1fr 1fr auto'
                    },
                    gap: 2,
                    alignItems: 'center'
                }}>
                    <TextField
                        label="Search destinations"
                        placeholder="Search by name or country"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        fullWidth
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                )
                            }
                        }}
                    />

                    <TextField
                        select
                        label="Travel status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        fullWidth
                    >
                        <MenuItem value="">All statuses</MenuItem>
                        <MenuItem value="visited">Visited</MenuItem>
                        <MenuItem value="planned">Planned</MenuItem>
                        <MenuItem value="wishlist">Wishlist</MenuItem>
                    </TextField>

                    <TextField
                        select
                        label="Country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        fullWidth
                    >
                        <MenuItem value="">All countries</MenuItem>

                        {countries.map(item => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Button
                        variant="outlined"
                        onClick={clearFilters}
                    >
                        Clear filters
                    </Button>
                </Box>
            </Card>

            {/* Loading state */}
            {isLoading && (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <CircularProgress />

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 2 }}
                    >
                        Loading your destinations...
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
                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        Showing {filteredDestinations.length}
                        {' '}
                        {filteredDestinations.length === 1
                            ? 'destination'
                            : 'destinations'}
                    </Typography>

                    {/* Empty state */}
                    {filteredDestinations.length === 0 ? (
                        <Box sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            border: '1px dashed #CBD5E1',
                            textAlign: 'center',
                            py: 8,
                            px: 3
                        }}>
                            <PublicIcon sx={{
                                fontSize: 64,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography
                                variant="h5"
                                color="secondary"
                            >
                                No destinations found
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                {search || status || country
                                    ? 'Try adjusting your search or filters.'
                                    : 'Start building your personal travel collection.'}
                            </Typography>

                            {search || status || country ? (
                                <Button
                                    variant="outlined"
                                    onClick={clearFilters}
                                >
                                    Clear filters
                                </Button>
                            ) : (
                               <Button
                                   variant="contained"
                                   startIcon={<AddIcon />}
                                   component={Link}
                                   to="/destinations/add"
                            >
                                   Add your first destination
                        </Button>
                            )}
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
                            {filteredDestinations.map(destination => (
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

export default DestinationsPage;