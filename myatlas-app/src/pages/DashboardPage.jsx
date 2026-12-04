import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function DashboardPage() {
    return (
        <Box>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 4
            }}>
                <Box>
                    <Typography variant="h4" color="secondary">
                        Your world, your journey.
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Discover, plan and remember your adventures.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                >
                    Add destination
                </Button>
            </Box>
        </Box>
    );
}

export default DashboardPage;