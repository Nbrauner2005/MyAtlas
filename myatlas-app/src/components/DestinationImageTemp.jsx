import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';

function DestinationImage({
    imageUrl,
    name,
    height = 190,
    lazy = true
}) {
    const [failedUrl, setFailedUrl] = useState(null);

    const showImage = imageUrl && failedUrl !== imageUrl;

    if (!showImage) {
        return (
            <Box
                sx={{
                    height,
                    width: '100%',
                    background: 'linear-gradient(135deg, #CCFBF1, #99F6E4)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1
                }}
            >
                <PublicIcon
                    sx={{
                        fontSize: 64,
                        color: 'primary.main'
                    }}
                />

                <Typography
                    variant="body2"
                    color="secondary"
                >
                    {name || 'Explore the world'}
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            component="img"
            src={imageUrl}
            alt={name || 'Travel destination'}
            loading={lazy ? 'lazy' : 'eager'}
            onError={() => setFailedUrl(imageUrl)}
            sx={{
                display: 'block',
                width: '100%',
                height,
                objectFit: 'cover',
                objectPosition: 'center'
            }}
        />
    );
}

export default DestinationImage;