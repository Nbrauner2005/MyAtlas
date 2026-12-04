import { useState } from 'react';

import {
    Button,
    IconButton,
    Tooltip,
    Snackbar,
    Alert
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

import { useFavourites } from '../hooks/useFavourites';

function FavouriteButton({ destinationId, iconOnly = false }) {
    const {
        isFavourite,
        toggleFavourite,
        isMutating,
        isLoading,
        isError
    } = useFavourites();

    const [notification, setNotification] = useState(null);

    const favourited = isFavourite(destinationId);

    const handleClick = async () => {
        try {
            await toggleFavourite(destinationId);

            setNotification({
                message: favourited
                    ? 'Removed from favourites.'
                    : 'Added to favourites.',
                severity: 'success'
            });
        } catch (error) {
            setNotification({
                message: error.message,
                severity: 'error'
            });
        }
    };

    const label = favourited
        ? 'Remove from favourites'
        : 'Add to favourites';

    const favouriteIcon = favourited
        ? <FavoriteIcon />
        : <FavoriteBorderIcon />;

    const disabled = isMutating || isLoading || isError;

    return (
        <>
            {iconOnly ? (
                <Tooltip title={label}>
                    <span>
                        <IconButton
                            aria-label={label}
                            aria-pressed={favourited}
                            color={favourited ? 'error' : 'default'}
                            disabled={disabled}
                            onClick={handleClick}
                        >
                            {favouriteIcon}
                        </IconButton>
                    </span>
                </Tooltip>
            ) : (
                <Button
                    variant="outlined"
                    color={favourited ? 'error' : 'primary'}
                    startIcon={favouriteIcon}
                    disabled={disabled}
                    onClick={handleClick}
                    aria-pressed={favourited}
                >
                    {favourited ? 'Favourited' : 'Favourite'}
                </Button>
            )}

            <Snackbar
                open={Boolean(notification)}
                autoHideDuration={3000}
                onClose={() => setNotification(null)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right'
                }}
            >
                <Alert
                    severity={notification?.severity || 'success'}
                    variant="filled"
                    onClose={() => setNotification(null)}
                >
                    {notification?.message}
                </Alert>
            </Snackbar>
        </>
    );
}

export default FavouriteButton;