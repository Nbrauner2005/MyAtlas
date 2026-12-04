import { useState } from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    Alert
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthLayout from '../components/AuthLayout';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { authenticate } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authenticate(username, password);
            navigate('/', { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your MyAtlas account."
        >
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}
            >
                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                    fullWidth
                />

                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    fullWidth
                />

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    fullWidth
                >
                    {loading ? 'Signing in...' : 'Sign in'}
                </Button>

                <Typography textAlign="center" variant="body2">
                    Don't have an account?{' '}
                    <Link to="/register">
                        <Typography
                            component="span"
                            color="primary"
                            fontWeight={600}
                        >
                            Create account
                        </Typography>
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
}

export default LoginPage;