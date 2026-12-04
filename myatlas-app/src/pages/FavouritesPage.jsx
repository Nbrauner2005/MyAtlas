import { useState } from 'react';

import {
    Box,
    Typography,
    Button,
    Card,
    Chip,
    CircularProgress,
    Alert,
    TextField,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Snackbar
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';

import { Link } from 'react-router-dom';
import { useFavourites } from '../hooks/useFavourites';
import DestinationCard from '../components/DestinationCard';

const priorityColours = {
    low: 'success',
    medium: 'warning',
    high: 'error'
};

function FavouritesPage() {
    const {
        favourites,
        isLoading,
        isError,
        error,
        updateFavourite,
        isMutating
    } = useFavourites();

    const [editingFavourite, setEditingFavourite] = useState(null);
    const [notes, setNotes] = useState('');
    const [priority, setPriority] = useState('medium');
    const [editError, setEditError] = useState('');
    const [notification, setNotification] = useState(false);

    const validFavourites = favourites.filter(
        favourite => favourite.destinationId
    );

    const openEditDialog = favourite => {
        setEditingFavourite(favourite);
        setNotes(favourite.notes || '');
        setPriority(favourite.priority || 'medium');
        setEditError('');
    };

    const closeEditDialog = () => {
        if (!isMutating) {
            setEditingFavourite(null);
            setEditError('');
        }
    };

    const handleSave = async () => {
        try {
            setEditError('');

            await updateFavourite(editingFavourite._id, {
                notes: notes.trim(),
                priority
            });

            setEditingFavourite(null);
            setNotification(true);
        } catch (error) {
            setEditError(error.message);
        }
    };

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" color="secondary">
                    My Favourites
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 1 }}>
                    Keep your favourite destinations, personal notes
                    and travel priorities in one place.
                </Typography>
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
                        {validFavourites.length} saved destinations
                    </Typography>

                    {validFavourites.length === 0 ? (
                        <Box sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 4,
                            border: '1px dashed #CBD5E1',
                            textAlign: 'center',
                            py: 8,
                            px: 3
                        }}>
                            <FavoriteIcon sx={{
                                fontSize: 64,
                                color: 'primary.main',
                                mb: 2
                            }} />

                            <Typography variant="h5" color="secondary">
                                Save the places you love
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
                            >
                                Tap the heart on any destination to
                                add it to your personal favourites.
                            </Typography>

                            <Button
                                variant="contained"
                                component={Link}
                                to="/destinations"
                            >
                                Explore destinations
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
                            {validFavourites.map(favourite => (
                                <Box
                                    key={favourite._id}
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 1
                                    }}
                                >
                                    <DestinationCard
                                        destination={favourite.destinationId}
                                    />

                                    <Card sx={{ p: 2 }}>
                                        <Box sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 1,
                                            mb: 2
                                        }}>
                                            <Typography
                                                variant="subtitle2"
                                                color="secondary"
                                            >
                                                Personal notes
                                            </Typography>

                                            <Chip
                                                label={`${favourite.priority} priority`}
                                                color={
                                                    priorityColours[
                                                        favourite.priority
                                                    ] || 'default'
                                                }
                                                size="small"
                                                sx={{
                                                    textTransform: 'capitalize'
                                                }}
                                            />
                                        </Box>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                whiteSpace: 'pre-wrap',
                                                overflowWrap: 'anywhere'
                                            }}
                                        >
                                            {favourite.notes ||
                                                'No personal notes added yet.'}
                                        </Typography>

                                        <Button
                                            size="small"
                                            startIcon={<EditIcon />}
                                            disabled={isMutating}
                                            onClick={() =>
                                                openEditDialog(favourite)
                                            }
                                            sx={{ mt: 2 }}
                                        >
                                            Edit notes and priority
                                        </Button>
                                    </Card>
                                </Box>
                            ))}
                        </Box>
                    )}
                </>
            )}

            <Dialog
                open={Boolean(editingFavourite)}
                onClose={closeEditDialog}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>
                    Edit favourite
                </DialogTitle>

                <DialogContent>
                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        {editingFavourite?.destinationId?.name}
                    </Typography>

                    {editError && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {editError}
                        </Alert>
                    )}

                    <TextField
                        label="Personal notes"
                        value={notes}
                        onChange={event => setNotes(event.target.value)}
                        multiline
                        rows={4}
                        fullWidth
                        slotProps={{
                            htmlInput: { maxLength: 500 }
                        }}
                        helperText={`${notes.length}/500 characters`}
                        sx={{ mb: 3 }}
                    />

                    <TextField
                        select
                        label="Priority"
                        value={priority}
                        onChange={event => setPriority(event.target.value)}
                        fullWidth
                    >
                        <MenuItem value="low">Low</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="high">High</MenuItem>
                    </TextField>
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button
                        onClick={closeEditDialog}
                        disabled={isMutating}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={isMutating}
                    >
                        {isMutating ? 'Saving...' : 'Save changes'}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={notification}
                autoHideDuration={3000}
                onClose={() => setNotification(false)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right'
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setNotification(false)}
                >
                    Favourite updated successfully.
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default FavouritesPage;