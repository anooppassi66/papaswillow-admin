import React, { useEffect, useState } from 'react';
import { useDispatch } from 'store';
import { Link, useNavigate } from 'react-router-dom';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import useAuth from 'hooks/useAuth';
import useScriptRef from 'hooks/useScriptRef';
import { strengthColor, strengthIndicator } from 'utils/password-strength';

// assets
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { StringColorProps } from 'types';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';
import { getListData } from 'api/services';

// ===========================|| FIREBASE - REGISTER ||=========================== //

// export interface FormValues {
//     email: string;
//     roleId: string;
//     password: string;
//     confirmPassword: string;
//     userName: string;
//     firstName: string;
//     lastName: string;
// }
const JWTRegister = ({ ...others }) => {
    const theme = useTheme();
    // const navigate = useNavigate();
    // const scriptedRef = useScriptRef();
    // const dispatch = useDispatch();

    const [showPassword, setShowPassword] = React.useState(false);
    const [checked, setChecked] = React.useState(true);
    const [rolesData, setRolesData] = useState([]);

    // const [strength, setStrength] = React.useState(0);
    // const [level, setLevel] = React.useState<StringColorProps>();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const { register } = useAuth();

    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const handleMouseDownPassword = (event: React.SyntheticEvent) => {
        event.preventDefault();
    };

    // const changePassword = (value: string) => {
    //     const temp = strengthIndicator(value);
    //     setStrength(temp);
    //     setLevel(strengthColor(temp));
    // };
    const getRolesData = async () => {
        try {
            const response = await getListData({ module: 'roles' });
            console.log(response);
            setRolesData(response.data.data);
        } catch (err) {
            console.error(err);
        }
    };
    const [initialValues, setInitialValues] = useState({
        email: '',
        roleId: '',
        password: '',
        confirmPassword: '',
        userName: '',
        firstName: '',
        lastName: ''
    });
    const handleSubmit = async (values: FormValues, { resetForm }, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await register(values);
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');

                setTimeout(() => {
                    setSuccessStatus('');
                    setResponceMessage('');
                    resetForm();
                }, 1500);
            } else {
                setSuccessStatus('error');
            }
            setResponceMessage(response?.message);
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        actions.setSubmitting(false); // Set submitting to false after submission
    };

    // useEffect(() => {
    //     changePassword('123456');
    // }, []);
    useEffect(() => {
        getRolesData();
    }, []);

    return (
        <>
            <Formik
                enableReinitialize
                initialValues={initialValues}
                validationSchema={Yup.object().shape({
                    userName: Yup.string().max(255).required('User Name is required'),
                    roleId: Yup.string().max(255).required('Role is required'),
                    email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
                    password: Yup.string().max(255).required('Password is required'),
                    confirmPassword: Yup.string()
                        .oneOf([Yup.ref('password'), null], 'Passwords must match')
                        .required('Confirm password is required')
                })}
                onSubmit={handleSubmit}
            >
                {({ errors, resetForm, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                    <form noValidate onSubmit={handleSubmit} {...others}>
                        <Grid container spacing={{ xs: 0, sm: 2 }}>
                            <Grid item xs={12} sm={6}>
                                <FormControl
                                    fullWidth
                                    error={Boolean(touched.firstName && errors.firstName)}
                                    sx={{ ...theme.typography.customInput }}
                                >
                                    <label htmlFor="outlined-adornment-first-name">First Name</label>
                                    <OutlinedInput
                                        id="outlined-adornment-first-name"
                                        type="text"
                                        value={values.firstName}
                                        name="firstName"
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        inputProps={{}}
                                    />
                                    {touched.firstName && errors.firstName && (
                                        <FormHelperText error id="standard-weight-helper-text--register">
                                            {errors.firstName}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl
                                    fullWidth
                                    error={Boolean(touched.lastName && errors.lastName)}
                                    sx={{ ...theme.typography.customInput }}
                                >
                                    <label htmlFor="outlined-adornment-last-name">Last Name</label>
                                    <OutlinedInput
                                        id="outlined-adornment-last-name"
                                        type="text"
                                        value={values.lastName}
                                        name="lastName"
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        inputProps={{}}
                                    />
                                    {touched.lastName && errors.lastName && (
                                        <FormHelperText error id="standard-weight-helper-text--register">
                                            {errors.lastName}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            </Grid>
                        </Grid>
                        <FormControl fullWidth error={Boolean(touched.roleId && errors.roleId)} sx={{ ...theme.typography.customInput }}>
                            <label
                                htmlFor="roleStatus-label"
                                style={{
                                    marginBottom: '6px',
                                    display: 'block',
                                    color: 'rgba(255, 255, 255, 0.75)'
                                }}
                            >
                                Roles
                            </label>
                            <InputLabel shrink={true} id="roleStatus-label" sx={{ display: 'none' }}>
                                Roles
                            </InputLabel>
                            <Select
                                labelId="roleStatus-label"
                                name="roleId"
                                value={values.roleId}
                                onChange={handleChange}
                                notched={true}
                                MenuProps={{
                                    PaperProps: {
                                        sx: {
                                            backgroundColor: '#1e2936',
                                            color: 'rgba(255,255,255,0.5)'
                                        }
                                    }
                                }}
                            >
                                <MenuItem value="">
                                    <em>Select...</em>
                                </MenuItem>
                                {rolesData && rolesData.map((role, index) => <MenuItem value={role.id}>{role.roleName}</MenuItem>)}
                            </Select>
                            {touched.roleId && errors.roleId && (
                                <FormHelperText error id="standard-weight-helper-text-password-register">
                                    {errors.roleId}
                                </FormHelperText>
                            )}
                        </FormControl>
                        <FormControl
                            fullWidth
                            error={Boolean(touched.userName && errors.userName)}
                            sx={{ ...theme.typography.customInput }}
                        >
                            <label htmlFor="outlined-adornment-email-register">User Name</label>
                            <OutlinedInput
                                id="outlined-adornment-userName-register"
                                type="text"
                                value={values.userName}
                                name="userName"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                inputProps={{}}
                            />
                            {touched.userName && errors.userName && (
                                <FormHelperText error id="standard-weight-helper-text--register">
                                    {errors.userName}
                                </FormHelperText>
                            )}
                        </FormControl>
                        <FormControl fullWidth error={Boolean(touched.email && errors.email)} sx={{ ...theme.typography.customInput }}>
                            <label htmlFor="outlined-adornment-email-register">Email Address</label>
                            <OutlinedInput
                                id="outlined-adornment-email-register"
                                type="email"
                                value={values.email}
                                name="email"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                inputProps={{}}
                            />
                            {touched.email && errors.email && (
                                <FormHelperText error id="standard-weight-helper-text--register">
                                    {errors.email}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <FormControl
                            fullWidth
                            error={Boolean(touched.password && errors.password)}
                            sx={{ ...theme.typography.customInput }}
                        >
                            <label htmlFor="outlined-adornment-password-register">Password</label>
                            <OutlinedInput
                                id="outlined-adornment-password-register"
                                type={showPassword ? 'text' : 'password'}
                                value={values.password}
                                name="password"
                                label="Password"
                                onBlur={handleBlur}
                                onChange={(e) => {
                                    handleChange(e);
                                    // changePassword(e.target.value);
                                }}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            edge="end"
                                            size="large"
                                            sx={{ color: 'rgba(255,255,255,0.25)' }}
                                        >
                                            {showPassword ? <Visibility /> : <VisibilityOff />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                inputProps={{}}
                            />
                            {touched.password && errors.password && (
                                <FormHelperText error id="standard-weight-helper-text-password-register">
                                    {errors.password}
                                </FormHelperText>
                            )}
                        </FormControl>
                        <FormControl
                            fullWidth
                            error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                            sx={{ ...theme.typography.customInput }}
                        >
                            <label htmlFor="outlined-adornment-confirm-password-register">Confirm Password</label>
                            <OutlinedInput
                                id="outlined-adornment-confirm-password-register"
                                type={showPassword ? 'text' : 'password'}
                                value={values.confirmPassword}
                                name="confirmPassword"
                                label="Confirm Password"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            edge="end"
                                            size="large"
                                            sx={{ color: 'rgba(255,255,255,0.25)' }}
                                        >
                                            {showPassword ? <Visibility /> : <VisibilityOff />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                inputProps={{}}
                            />
                            {touched.confirmPassword && errors.confirmPassword && (
                                <FormHelperText error id="standard-weight-helper-text-confirm-password-register">
                                    {errors.confirmPassword}
                                </FormHelperText>
                            )}
                        </FormControl>

                        <Grid container alignItems="center" justifyContent="space-between">
                            <Grid item>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={checked}
                                            onChange={(event) => setChecked(event.target.checked)}
                                            name="checked"
                                            color="primary"
                                        />
                                    }
                                    label={
                                        <Typography variant="subtitle1" color="rgba(255,255,255,0.75)">
                                            Agree with &nbsp;
                                            <Typography variant="subtitle1" component={Link} to="#" color="primary">
                                                Terms & Condition.
                                            </Typography>
                                        </Typography>
                                    }
                                />
                            </Grid>
                        </Grid>
                        {errors.submit && (
                            <Box sx={{ mt: 3 }}>
                                <FormHelperText error>{errors.submit}</FormHelperText>
                            </Box>
                        )}

                        <Box sx={{ mt: 2 }}>
                            <AnimateButton>
                                <Button
                                    disableElevation
                                    disabled={isSubmitting}
                                    fullWidth
                                    size="large"
                                    type="submit"
                                    variant="outlined"
                                    color="primary"
                                >
                                    Sign up
                                </Button>
                            </AnimateButton>
                        </Box>
                    </form>
                )}
            </Formik>
            {successStatus && (
                <Alert severity={successStatus} className="global_alert">
                    {responceMessage}
                </Alert>
            )}
        </>
    );
};

export default JWTRegister;
