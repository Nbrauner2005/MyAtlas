import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider
} from '@mui/material';

import { NavLink } from 'react-router-dom';

import ExploreIcon from '@mui/icons-material/Explore';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PublicIcon from '@mui/icons-material/Public';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PlaceIcon from '@mui/icons-material/Place';
import FavoriteIcon from '@mui/icons-material/Favorite';

const navigation = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
    { label: 'Destinations', path: '/destinations', icon: <PublicIcon /> },
    { label: 'Travel Journal', path: '/journal', icon: <MenuBookIcon /> },
    { label: 'Trip Planner', path: '/planner', icon: <CalendarMonthIcon /> },
    { label: 'Wishlist', path: '/wishlist', icon: <PlaceIcon /> },
    { label: 'Favourites', path: '/favourites', icon: <FavoriteIcon /> }
];

function Sidebar() {
    return (
        <Box
            component="aside"
            sx={{
                width: 250,
                flexShrink: 0,
                minHeight: '100vh',
                bgcolor: 'background.paper',
                borderRight: '1px solid #E2E8F0',
                p: 2
            }}
        >
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 3
            }}>
                <ExploreIcon color="primary" sx={{ fontSize: 36 }} />

                <Typography variant="h5" color="secondary">
                    MyAtlas
                </Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Typography
                variant="overline"
                color="text.secondary"
                sx={{ px: 2 }}
            >
                My workspace
            </Typography>

            <List>
                {navigation.map((item) => (
                    <ListItemButton
                        key={item.path}
                        component={NavLink}
                        to={item.path}
                        end={item.path === '/'}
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
}

export default Sidebar;