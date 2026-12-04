import { Box, Typography } from '@mui/material';

function PagePlaceholder({ title, description }) {
    return (
        <Box>
            <Typography variant="h4" color="secondary">
                {title}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
                {description}
            </Typography>
        </Box>
    );
}

export default PagePlaceholder;