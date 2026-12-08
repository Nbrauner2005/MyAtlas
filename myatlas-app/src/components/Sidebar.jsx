import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Drawer,
    IconButton
} from '@mui/material';

import { NavLink } from 'react-router-dom';

import ExploreIcon from '@mui/icons-material/Explore';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PublicIcon from '@mui/icons-material/Public';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PlaceIcon from '@mui/icons-material/Place';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CloseIcon from '@mui/icons-material/Close';

const navigation = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
    { label: 'Destinations', path: '/destinations', icon: <PublicIcon /> },
    { label: 'Travel Journal', path: '/journal', icon: <MenuBookIcon /> },
    { label: 'Trip Planner', path: '/planner', icon: <CalendarMonthIcon /> },
    { label: 'Wishlist', path: '/wishlist', icon: <PlaceIcon /> },
    { label: 'Favourites', path: '/favourites', icon: <FavoriteIcon /> }
];

function Sidebar({ mobileOpen, onClose }) {
    const sidebarContent = (
        <Box sx={{
            width: 250,
            minHeight: '100%',
            bgcolor: 'background.paper',
            p: 2
        }}>
            {/* MyAtlas branding */}
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 3
            }}>
                <ExploreIcon
                    color="primary"
                    sx={{ fontSize: 36 }}
                />

                <Typography variant="h5" color="secondary">
                    MyAtlas
                </Typography>

                <IconButton
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    sx={{
                        ml: 'auto',
                        display: {
                            xs: 'inline-flex',
                            md: 'none'
                        }
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Typography
                variant="overline"
                color="text.secondary"
                sx={{ px: 2 }}
            >
                My workspace
            </Typography>

            {/* Navigation links */}
            <List component="nav" aria-label="Main navigation">
                {navigation.map(item => (
                    <ListItemButton
                        key={item.path}
                        component={NavLink}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={onClose}
                        sx={{
                            borderRadius: 2,
                            mb: 1,
                            '&.active': {
                                bgcolor: '#CCFBF1',
                                color: '#134E4A',
                                '& .MuiListItemIcon-root': {
                                    color: '#0D9488'
                                }
                            }
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 42 }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            {/* Permanent desktop sidebar */}
            <Box
                component="aside"
                sx={{
                    display: {
                        xs: 'none',
                        md: 'block'
                    },
                    width: 250,
                    flexShrink: 0,
                    minHeight: '100vh',
                    bgcolor: 'background.paper',
                    borderRight: '1px solid #E2E8F0'
                }}
            >
                {sidebarContent}
            </Box>

            {/* Mobile navigation drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onClose}
                sx={{
                    display: {
                        xs: 'block',
                        md: 'none'
                    },
                    '& .MuiDrawer-paper': {
                        width: 250,
                        boxSizing: 'border-box'
                    }
                }}
            >
                {sidebarContent}
            </Drawer>
        </>
    );
}

export default Sidebar;
