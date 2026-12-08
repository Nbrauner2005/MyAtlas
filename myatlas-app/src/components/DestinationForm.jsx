
import { useState } from 'react';
import {
    Box,
    TextField,
    MenuItem,
    Button,
    Typography,
    Rating,
    Alert,
    Card
} from '@mui/material';
import DestinationImage from './DestinationImageTemp.jsx';

function DestinationForm({
    initialValues = {},
    onSubmit,
    onCancel,
    loading = false,
    error = '',
    submitLabel = 'Save destination'
}) {
    const [form, setForm] = useState({
        name: initialValues.name || '',
        country: initialValues.country || '',
        description: initialValues.description || '',
        activities: initialValues.activities?.join('\n') || '',
        status: initialValues.status || 'wishlist',
        dateArrived: initialValues.dateArrived?.slice(0, 10) || '',
        dateLeft: initialValues.dateLeft?.slice(0, 10) || '',
        rating: initialValues.rating ?? null,
        imageUrl: initialValues.imageUrl || ''
    });

    const [validationError, setValidationError] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value,
            ...(name === 'status' && value !== 'visited'
                ? { rating: null }
                : {})
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setValidationError('');

        if (!form.name.trim() || !form.country.trim()) {
            setValidationError('Name and country are required.');
            return;
        }

        if (
            form.dateArrived &&
            form.dateLeft &&
            form.dateLeft < form.dateArrived
        ) {
            setValidationError(
                'Departure date cannot be before arrival date.'
            );
            return;
        }

        if (
            form.status === 'visited' &&
            form.dateArrived &&
            new Date(form.dateArrived) > new Date()
        ) {
            setValidationError(
                'Visited destinations cannot have a future arrival date.'
            );
            return;
        }

        const destination = {
            name: form.name.trim(),
            country: form.country.trim(),
            description: form.description.trim(),
            activities: form.activities
                .split('\n')
                .map(activity => activity.trim())
                .filter(Boolean),
            status: form.status,
            dateArrived: form.dateArrived || null,
            dateLeft: form.dateLeft || null,
            rating: form.status === 'visited'
                ? form.rating
                : null,
            imageUrl: form.imageUrl.trim()
        };

        onSubmit(destination);
    };

    return (
        <Card sx={{ p: 4 }}>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3
                }}
            >
                {(error || validationError) && (
                    <Alert severity="error">
                        {validationError || error}
                    </Alert>
                )}

                <Typography variant="h6" color="secondary">
                    Destination information
                </Typography>

                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '1fr 1fr'
                    },
                    gap: 3
                }}>
                    <TextField
                        label="Destination name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        fullWidth
                    />

                    <TextField
                        label="Country"
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                        required
                        fullWidth
                    />
                </Box>

                <TextField
                    select
                    label="Travel status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    fullWidth
                >
                    <MenuItem value="visited">Visited</MenuItem>
                    <MenuItem value="planned">Planned</MenuItem>
                    <MenuItem value="wishlist">Wishlist</MenuItem>
                </TextField>

                <TextField
                    label="Description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    multiline
                    rows={4}
                    fullWidth
                />

                <TextField
                    label="Activities"
                    name="activities"
                    value={form.activities}
                    onChange={handleChange}
                    multiline
                    rows={4}
                    helperText="Enter one activity per line."
                    fullWidth
                />

                <Typography variant="h6" color="secondary">
                    Travel dates
                </Typography>

                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '1fr 1fr'
                    },
                    gap: 3
                }}>
                    <TextField
                        label="Arrival date"
                        name="dateArrived"
                        type="date"
                        value={form.dateArrived}
                        onChange={handleChange}
                        slotProps={{
                            inputLabel: { shrink: true }
                        }}
                        fullWidth
                    />

                    <TextField
                        label="Departure date"
                        name="dateLeft"
                        type="date"
                        value={form.dateLeft}
                        onChange={handleChange}
                        slotProps={{
                            inputLabel: { shrink: true }
                        }}
                        fullWidth
                    />
                </Box>

                {form.status === 'visited' && (
                    <Box>
                        <Typography sx={{ mb: 1 }}>
                            Your experience rating
                        </Typography>

                        <Rating
                            value={form.rating}
                            onChange={(_, value) =>
                                setForm(previous => ({
                                    ...previous,
                                    rating: value
                                }))
                            }
                            size="large"
                        />
                    </Box>
                )}

                <Typography variant="h6" color="secondary">
                    Destination photo
                </Typography>

                {/* Image URL field */}
                <TextField
                    label="Image URL"
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    helperText="Optional: paste a direct image URL rather than a website address."
                    fullWidth
                />

                {/* Live image preview */}
                {form.imageUrl.trim() && (
                    <Box>
                        <Typography
                            variant="subtitle2"
                            color="secondary"
                            sx={{ mb: 1 }}
                        >
                            Image preview
                        </Typography>

                        <Box sx={{
                            borderRadius: 2,
                            overflow: 'hidden',
                            border: '1px solid #E2E8F0'
                        }}>
                            <DestinationImage
                                key={form.imageUrl.trim()}
                                imageUrl={form.imageUrl.trim()}
                                name={form.name || 'Destination preview'}
                                height={240}
                                lazy={false}
                            />
                        </Box>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 1 }}
                        >
                            If the photograph does not appear,
                            check that the URL links directly
                            to an image.
                        </Typography>
                    </Box>
                )}

                {/* Form actions */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 2
                }}>
                    <Button
                        variant="outlined"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : submitLabel}
                    </Button>
                </Box>
            </Box>
        </Card>
    );
}

export default DestinationForm;
