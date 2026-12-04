import {
    Box,
    Typography,
    Avatar,
    Button,
    Divider
} from '@mui/material';

import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Header() {
    const { username, isAuthenticated, signout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        signout();
        navigate('/login', { replace: true });
    };

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: 'background.paper',
            borderBottom: '1px solid #E2E8F0',
            px: 4,
            py: 2
        }}>
            <Typography
                variant="body2"
                color="text.secondary"
            >
                Your personal travel workspace
            </Typography>

            {isAuthenticated && (
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                }}>
                    <Avatar sx={{
                        bgcolor: 'primary.main',
                        width: 36,
                        height: 36
                    }}>
                        {username?.charAt(0).toUpperCase()}
                    </Avatar>

                    <Typography fontWeight={600}>
                        {username}
                    </Typography>

                    <Divider orientation="vertical" flexItem />

                    <Button
                        color="inherit"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>
                </Box>
            )}
        </Box>
    );
}

export default Header;