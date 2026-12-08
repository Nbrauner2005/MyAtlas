import {
    Box,
    Typography,
    Avatar,
    Button,
    Divider,
    IconButton,
    Tooltip
} from '@mui/material';

import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import ExploreIcon from '@mui/icons-material/Explore';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Header({ onMenuClick }) {
    const { username, isAuthenticated, signout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        signout();
        navigate('/login', { replace: true });
    };

    return (
        <Box
            component="header"
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'background.paper',
                borderBottom: '1px solid #E2E8F0',
                px: { xs: 2, sm: 3, md: 4 },
                py: 2
            }}
        >
            {/* Mobile menu and branding */}
            <Box sx={{
                display: {
                    xs: 'flex',
                    md: 'none'
                },
                alignItems: 'center',
                gap: 1
            }}>
                <IconButton
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
                    color="secondary"
                >
                    <MenuIcon />
                </IconButton>

                <ExploreIcon
                    color="primary"
                    sx={{ fontSize: 28 }}
                />

                <Typography
                    variant="h6"
                    color="secondary"
                    fontWeight={700}
                >
                    MyAtlas
                </Typography>
            </Box>

            {/* Desktop header text */}
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    display: {
                        xs: 'none',
                        md: 'block'
                    }
                }}
            >
                Your personal travel workspace
            </Typography>

            {/* Authenticated user controls */}
            {isAuthenticated && (
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: { xs: 1, sm: 2 },
                    minWidth: 0
                }}>
                    <Tooltip title={username || 'Your account'}>
                        <Avatar sx={{
                            bgcolor: 'primary.main',
                            width: 36,
                            height: 36
                        }}>
                            {username?.charAt(0).toUpperCase()}
                        </Avatar>
                    </Tooltip>

                    <Typography
                        fontWeight={600}
                        noWrap
                        sx={{
                            display: {
                                xs: 'none',
                                sm: 'block'
                            },
                            maxWidth: 180
                        }}
                    >
                        {username}
                    </Typography>

                    <Divider
                        orientation="vertical"
                        flexItem
                        sx={{
                            display: {
                                xs: 'none',
                                sm: 'block'
                            }
                        }}
                    />

                    {/* Desktop logout button */}
                    <Button
                        color="inherit"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{
                            display: {
                                xs: 'none',
                                sm: 'inline-flex'
                            }
                        }}
                    >
                        Logout
                    </Button>

                    {/* Mobile logout button */}
                    <Tooltip title="Logout">
                        <IconButton
                            onClick={handleLogout}
                            aria-label="Logout"
                            sx={{
                                display: {
                                    xs: 'inline-flex',
                                    sm: 'none'
                                }
                            }}
                        >
                            <LogoutIcon />
                        </IconButton>
                    </Tooltip>
                </Box>
            )}
        </Box>
    );
}

export default Header;
