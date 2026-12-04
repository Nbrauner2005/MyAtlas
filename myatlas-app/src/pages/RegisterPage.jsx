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

function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (username.trim().length < 3) {
            setError('Username must contain at least 3 characters.');
            return;
        }

        if (password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await signup(username, password);
            navigate('/login', { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Start your journey"
            subtitle="Create your personal MyAtlas account."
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
                    autoComplete="new-password"
                    helperText="Minimum 8 characters"
                    required
                    fullWidth
                />

                <TextField
                    label="Confirm password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                    fullWidth
                />

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    fullWidth
                >
                    {loading ? 'Creating account...' : 'Create account'}
                </Button>

                <Typography textAlign="center" variant="body2">
                    Already have an account?{' '}
                    <Link to="/login">
                        <Typography
                            component="span"
                            color="primary"
                            fontWeight={600}
                        >
                            Sign in
                        </Typography>
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
}

export default RegisterPage;