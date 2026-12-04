import { Box, Card, Typography } from '@mui/material';
import ExploreIcon from '@mui/icons-material/Explore';

function AuthLayout({ title, subtitle, children }) {
    return (
        <Box sx={{
            display: 'flex',
            minHeight: '100vh'
        }}>
            <Box sx={{
                display: { xs: 'none', md: 'flex' },
                width: '45%',
                bgcolor: 'secondary.main',
                color: 'white',
                flexDirection: 'column',
                justifyContent: 'center',
                p: 8
            }}>
                <ExploreIcon sx={{
                    fontSize: 64,
                    color: '#5EEAD4',
                    mb: 2
                }} />

                <Typography variant="h3" fontWeight={700}>
                    MyAtlas
                </Typography>

                <Typography variant="h4" sx={{ mt: 4 }}>
                    Your world, your journey.
                </Typography>

                <Typography sx={{ mt: 2, color: '#CCFBF1' }}>
                    Discover new places, plan your next adventure
                    and keep your travel memories together.
                </Typography>
            </Box>

            <Box sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3
            }}>
                <Card sx={{
                    width: '100%',
                    maxWidth: 450,
                    p: 4
                }}>
                    <Typography variant="h4" color="secondary">
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 1, mb: 4 }}
                    >
                        {subtitle}
                    </Typography>

                    {children}
                </Card>
            </Box>
        </Box>
    );
}

export default AuthLayout;