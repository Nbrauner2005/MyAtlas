import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#0D9488',
            light: '#5EEAD4',
            dark: '#134E4A',
            contrastText: '#FFFFFF'
        },
        secondary: {
            main: '#134E4A'
        },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF'
        },
        text: {
            primary: '#1E293B',
            secondary: '#64748B'
        },
        success: {
            main: '#16A34A'
        },
        warning: {
            main: '#F59E0B'
        }
    },

    typography: {
        fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
        h4: {
            fontWeight: 700
        },
        h5: {
            fontWeight: 600
        },
        h6: {
            fontWeight: 600
        },
        button: {
            textTransform: 'none',
            fontWeight: 600
        }
    },

    shape: {
        borderRadius: 12
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '10px 20px'
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
                }
            }
        }
    }
});

export default theme;