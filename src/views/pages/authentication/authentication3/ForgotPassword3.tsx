// material-ui
import { Theme } from '@mui/material/styles';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// project imports
import AuthWrapper1 from '../AuthWrapper1';
import AuthCardWrapper from '../AuthCardWrapper';
import AuthForgotPassword from '../auth-forms/AuthForgotPassword';
import useAuth from 'hooks/useAuth';

// ============================|| AUTH3 - FORGOT PASSWORD ||============================ //

const ForgotPassword = () => {
    const downMD = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'));
    const { isLoggedIn } = useAuth();

    return (
        <AuthWrapper1 sx={{background:'transparent'}}>
            <Grid container direction="column" justifyContent="flex-end" sx={{ minHeight: '100vh' }}>
                <Grid item xs={12}>
                    <Grid container justifyContent="center" alignItems="center" sx={{ minHeight: 'calc(100vh - 68px)' }}>
                        <Grid item sx={{ m: { xs: 1, sm: 3 }, mb: 0 }}>
                            <AuthCardWrapper>
                                <Grid container spacing={2} alignItems="center" justifyContent="center">
                                    <Grid item xs={12}>
                                        <Grid container alignItems="center" justifyContent="center" textAlign="center" spacing={2}>
                                            <Grid item xs={12}>
                                                <Typography fontSize="35px" color="#fff" gutterBottom variant={downMD ? 'h3' : 'h2'}>
                                                    Forgot password?
                                                </Typography>
                                            </Grid>
                                            <Grid item xs={12}>
                                                <Typography
                                                        variant="caption"
                                                        fontSize="14px"
                                                        color="rgba(255,255,255,0.5)"
                                                        textAlign={{ xs: 'center', md: 'inherit' }}
                                                    >
                                                    Enter your email address below and we&apos;ll send you password reset OTP.
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <AuthForgotPassword />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Grid item container direction="column" alignItems="center" xs={12}>
                                            <Typography color="rgba(255,255,255,0.5)" variant="subtitle1">
                                                Already have an account?
                                                <Link sx={{ paddingLeft:'5px',color:'primary'}} href={isLoggedIn ? '/pages/login/login3' : '/login'}>
                                                    Sign In
                                                </Link>
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </AuthCardWrapper>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </AuthWrapper1>
    );
};

export default ForgotPassword;
