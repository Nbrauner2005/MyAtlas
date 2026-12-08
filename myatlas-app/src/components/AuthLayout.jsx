import { Box, Card, Typography } from '@mui/material';
import ExploreIcon from '@mui/icons-material/Explore';
import PublicIcon from '@mui/icons-material/Public';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FavoriteIcon from '@mui/icons-material/Favorite';

function AuthLayout({ title, subtitle, children }) {
    const features = [
        {
            icon: <PublicIcon />,
            text: 'Build your personal travel collection'
        },
        {
            icon: <CalendarMonthIcon />,
            text: 'Plan your next adventure'
        },
        {
            icon: <FavoriteIcon />,
            text: 'Keep your favourite destinations close'
        }
    ];

    return (
        <Box sx={{
            display: 'flex',
            minHeight: '100vh',
            bgcolor: '#F8FAFC'
        }}>
            {/* Left branding panel */}
            <Box sx={{
                display: { xs: 'none', md: 'flex' },
                width: '45%',
                flexShrink: 0,
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(145deg, #134E4A 0%, #0F766E 65%, #0D9488 100%)',
                color: 'white',
                flexDirection: 'column',
                justifyContent: 'center',
                p: { md: 5, lg: 8 }
            }}>
                {/* Decorative background circles */}
                <Box sx={{
                    position: 'absolute',
                    width: 500,
                    height: 500,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.12)',
                    top: -200,
                    right: -200,
                    pointerEvents: 'none'
                }} />

                <Box sx={{
                    position: 'absolute',
                    width: 400,
                    height: 400,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.15)',
                    top: -150,
                    right: -150,
                    pointerEvents: 'none'
                }} />

                {/* Background compass */}
                <ExploreIcon sx={{
                    position: 'absolute',
                    bottom: -100,
                    right: -100,
                    fontSize: 400,
                    color: 'rgba(255,255,255,0.06)',
                    transform: 'rotate(-15deg)',
                    pointerEvents: 'none'
                }} />

                {/* Branding content */}
                <Box sx={{
                    position: 'relative',
                    zIndex: 1
                }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        mb: 6
                    }}>
                        <Box sx={{
                            bgcolor: 'rgba(255,255,255,0.12)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: 3,
                            p: 1.5,
                            display: 'flex'
                        }}>
                            <ExploreIcon sx={{
                                fontSize: 48,
                                color: '#99F6E4'
                            }} />
                        </Box>

                        <Typography
                            variant="h3"
                            fontWeight={700}
                        >
                            MyAtlas
                        </Typography>
                    </Box>

                    <Typography sx={{
                        color: '#99F6E4',
                        fontWeight: 600,
                        letterSpacing: 2,
                        fontSize: '0.8rem',
                        mb: 2
                    }}>
                        EXPLORE. PLAN. REMEMBER.
                    </Typography>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 700,
                            lineHeight: 1.2,
                            fontSize: {
                                md: '2.5rem',
                                lg: '3rem'
                            }
                        }}
                    >
                        Your world,
                        <Box component="span" sx={{
                            display: 'block',
                            color: '#99F6E4'
                        }}>
                            your journey.
                        </Box>
                    </Typography>

                    <Typography sx={{
                        mt: 3,
                        color: '#CCFBF1',
                        lineHeight: 1.8,
                        fontSize: '1.05rem',
                        maxWidth: 450
                    }}>
                        Every destination has a story.
                        Discover new places, plan your next
                        adventure and keep your travel
                        memories together.
                    </Typography>

                    {/* Application features */}
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 3,
                        mt: 5
                    }}>
                        {features.map(feature => (
                            <Box
                                key={feature.text}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2
                                }}
                            >
                                <Box sx={{
                                    bgcolor: 'rgba(255,255,255,0.12)',
                                    color: '#99F6E4',
                                    borderRadius: 2,
                                    p: 1.5,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {feature.icon}
                                </Box>

                                <Typography sx={{
                                    color: '#FFFFFF',
                                    fontWeight: 500
                                }}>
                                    {feature.text}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* Right authentication panel */}
            <Box sx={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 2, sm: 4, md: 5 }
            }}>
                {/* Mobile branding */}
                <Box sx={{
                    display: { xs: 'flex', md: 'none' },
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 4
                }}>
                    <ExploreIcon sx={{
                        fontSize: 42,
                        color: 'primary.main'
                    }} />

                    <Typography
                        variant="h4"
                        color="secondary"
                        fontWeight={700}
                    >
                        MyAtlas
                    </Typography>
                </Box>

                {/* Login or registration card */}
                <Card sx={{
                    width: '100%',
                    maxWidth: 480,
                    p: { xs: 3, sm: 5 },
                    borderRadius: 3,
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 12px 40px rgba(15,23,42,0.06)'
                }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: '#CCFBF1',
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        mb: 3
                    }}>
                        <ExploreIcon sx={{
                            fontSize: 34,
                            color: 'primary.main'
                        }} />
                    </Box>

                    <Typography
                        variant="h4"
                        color="secondary"
                        fontWeight={700}
                    >
                        {title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            mt: 1,
                            mb: 4,
                            lineHeight: 1.6
                        }}
                    >
                        {subtitle}
                    </Typography>

                    {children}
                </Card>

                {/* Footer */}
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mt: 4,
                        textAlign: 'center'
                    }}
                >
                    © {new Date().getFullYear()} MyAtlas.
                    Your personal travel workspace.
                </Typography>
            </Box>
        </Box>
    );
}

export default AuthLayout;
