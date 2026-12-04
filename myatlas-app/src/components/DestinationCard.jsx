import {
    Box,
    Card,
    CardContent,
    CardMedia,
    CardActions,
    Typography,
    Chip,
    Button,
    Rating
} from '@mui/material';

import PlaceIcon from '@mui/icons-material/Place';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import FavouriteButton from './FavouriteButton';

const statusConfig = {
    visited: { label: 'Visited', color: 'success' },
    planned: { label: 'Planned', color: 'info' },
    wishlist: { label: 'Wishlist', color: 'warning' }
};

function DestinationCard({ destination }) {
    const status = statusConfig[destination.status]
        || statusConfig.wishlist;

    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'transform 0.2s',
            '&:hover': {
                transform: 'translateY(-4px)'
            }
        }}>
            {destination.imageUrl ? (
                <CardMedia
                    component="img"
                    height="190"
                    image={destination.imageUrl}
                    alt={destination.name}
                    sx={{ objectFit: 'cover' }}
                />
            ) : (
                <Box sx={{
                    height: 190,
                    bgcolor: '#CCFBF1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <PublicIcon sx={{
                        fontSize: 64,
                        color: 'primary.main'
                    }} />
                </Box>
            )}

            <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 1
                }}>
                    <Typography variant="h6" color="secondary">
                        {destination.name}
                    </Typography>

                    <Chip
                        label={status.label}
                        color={status.color}
                        size="small"
                    />
                </Box>

                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    mt: 1
                }}>
                    <PlaceIcon
                        fontSize="small"
                        color="action"
                    />

                    <Typography color="text.secondary">
                        {destination.country}
                    </Typography>
                </Box>

                <Typography
                    variant="body2"
                    sx={{
                        mt: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}
                >
                    {destination.description
                        || 'No description added yet.'}
                </Typography>

                {destination.status === 'visited'
                    && destination.rating != null && (
                    <Rating
                        value={destination.rating}
                        readOnly
                        size="small"
                        sx={{ mt: 2 }}
                    />
                )}
            </CardContent>

           <CardActions sx={{
                 px: 2,
                 pb: 2,
                  justifyContent: 'space-between'
              }}>
            <Button
             size="small"
             endIcon={<ArrowForwardIcon />}
             component={Link}
            to={`/destinations/${destination._id}`}
        >
           View details
        </Button>

      <FavouriteButton
        destinationId={destination._id}
        iconOnly
    />
</CardActions>
        </Card>
    );
}

export default DestinationCard;