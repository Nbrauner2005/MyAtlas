import { Box, Card, Typography } from '@mui/material';

function StatCard({ title, value, icon, color = '#0D9488' }) {
    return (
        <Card sx={{ p: 3, height: '100%' }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Box>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {title}
                    </Typography>

                    <Typography
                        variant="h4"
                        color="secondary"
                        sx={{ mt: 1 }}
                    >
                        {value}
                    </Typography>
                </Box>

                <Box sx={{
                    bgcolor: `${color}15`,
                    color: color,
                    borderRadius: 3,
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {icon}
                </Box>
            </Box>
        </Card>
    );
}

export default StatCard;