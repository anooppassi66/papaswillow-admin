import React, { useEffect, useState } from 'react';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';

import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getListData, getPageAdd, getProfileData } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';

// ===========================|| FIREBASE - REGISTER ||=========================== //

const ProfileFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    
    const [successStatus, setSuccessStatus] = useState<AlertColor>('success');
    const [responceMessage, setResponceMessage] = useState('');
    const [rolesData, setRolesData] = useState([]);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getPageAdd({ module: 'users', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');

                setTimeout(() => {
                    setSuccessStatus('');
                    setResponceMessage('');
                }, 1500);
            } else {
                setSuccessStatus('error');
            }
            setResponceMessage(response.message);
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState({
        id: '',
        roleId: '',
        name: '',
        userName: '',
        email: '',
        userStatus: ''
    });
    const handleGetById = async () => {
        try {
            const serviceToken = window.localStorage.getItem('serviceToken');

            if (serviceToken) {
                const response = await getProfileData();
                console.log(response);
                setInitialValues({
                    id: response.id,
                    roleId: response.roleId,
                    name: response.name,
                    userName: response.username,
                    email: response.email,
                    userStatus: response.userStatus
                });
            }
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        //actions.setSubmitting(false); // Set submitting to false after submission
    };
    const getRolesData = async () => {
        try {
            const response = await getListData({ module: 'roles' });
            console.log(response);
            setRolesData(response.data.data);
        } catch (err) {
            console.error(err);
        }
    };
    useEffect(() => {
        handleGetById();
    }, []);
    useEffect(() => {
        getRolesData();
    }, []);

    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>
                            <Link
                                href="/profile"
                                sx={{ fontSize: '12px', fontWeight: 700, color: '#3cd2a5', textDecoration: 'none', marginRight: '5px' }}
                            >
                                PROFILE
                            </Link>
                            / VIEW PROFILE
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} style={{ paddingTop: '0px' }}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2" sx={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
                            VIEW PROFILE
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card sx={{ border: '1px solid rgba(255,255,255,0.3)', borderRadius: '3px' }}>
                            <Typography
                                sx={{
                                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                                    color: 'rgba(255, 255, 255, 0.75)',
                                    p: '10px 16px',
                                    borderBottom: '1px solid rgba(255,255,255,0.25)'
                                }}
                            >
                                User Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        userName: Yup.string().required('User Name is required'),
                                        roleId: Yup.string().required('Role is required'),
                                        name: Yup.string().required('Name is required'),
                                        email: Yup.string().email('Invalid email address').required('Email is required'),
                                        userStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.name && errors.name)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            type="text"
                                                            value={values.name}
                                                            name="name"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.name && errors.name && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.name}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.userName && errors.userName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">User Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            type="text"
                                                            value={values.userName}
                                                            name="userName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                            disabled
                                                        />
                                                        {touched.userName && errors.userName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.userName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.roleId && errors.roleId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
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
                                                            {rolesData.map((role, index) => (
                                                                <MenuItem value={role.id}>{role.roleName}</MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.roleId && errors.roleId && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.roleId}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.email && errors.email)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Email</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            type="text"
                                                            value={values.email}
                                                            name="email"
                                                            label="email"
                                                            onBlur={handleBlur}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.email && errors.email && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.email}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.userStatus && errors.userStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label
                                                            htmlFor="roleStatus-label"
                                                            style={{
                                                                marginBottom: '6px',
                                                                display: 'block',
                                                                color: 'rgba(255, 255, 255, 0.75)'
                                                            }}
                                                        >
                                                            Status
                                                        </label>
                                                        <InputLabel shrink={true} id="roleStatus-label" sx={{ display: 'none' }}>
                                                            Status
                                                        </InputLabel>
                                                        <Select
                                                            labelId="roleStatus-label"
                                                            name="userStatus"
                                                            value={values.userStatus}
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
                                                            <MenuItem value="active">Active</MenuItem>
                                                            <MenuItem value="inactive">Inactive</MenuItem>
                                                        </Select>
                                                        {touched.userStatus && errors.userStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.userStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>

                                            <Box sx={{ mt: 2 }}>
                                                <AnimateButton>
                                                    <Button
                                                        disableElevation
                                                        disabled={isSubmitting}
                                                        fullWidth
                                                        size="large"
                                                        type="submit"
                                                        variant="contained"
                                                        color="primary"
                                                    >
                                                        Submit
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
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
};

export default ProfileFormSubmit;
