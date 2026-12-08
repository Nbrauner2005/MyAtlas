import { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import Sidebar from './Sidebar';
import Header from './Header';

function Layout() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleMenuOpen = () => {
        setMobileOpen(true);
    };

    const handleMenuClose = () => {
        setMobileOpen(false);
    };

    return (
        <Box sx={{
            display: 'flex',
            minHeight: '100vh'
        }}>
            <Sidebar
                mobileOpen={mobileOpen}
                onClose={handleMenuClose}
            />

            <Box sx={{
                flexGrow: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Header
                    onMenuClick={handleMenuOpen}
                />

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: {
                            xs: 2,
                            sm: 3,
                            md: 4
                        },
                        bgcolor: 'background.default'
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

export default Layout;
