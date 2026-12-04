import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

function Layout() {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />

            <Box sx={{
                flexGrow: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Header />

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: 4,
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