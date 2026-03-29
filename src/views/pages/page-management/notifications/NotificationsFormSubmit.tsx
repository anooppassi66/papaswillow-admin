import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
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
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Field, Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getPageAdd, getBannerEdit } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';


const FormContainer = styled(Box)(() => ({
    '.MuiTypography-subtitle1': {
       fontSize: '12px', 
       fontWeight: 700, 
       color: '#fff',
       textTransform: 'uppercase' 
     },
     '.MuiLink-root': {
        fontSize: '12px', 
        fontWeight: 700, 
        color: '#3cd2a5', 
        textDecoration: 'none', 
        marginRight: '5px'
     },
     '.MuiTypography-h2':{
        fontSize: '28px', 
        fontWeight: 600, 
        color: '#fff'
     },
     '.MuiCard-root':{
        border: '1px solid rgba(255,255,255,0.3)', 
        borderRadius: '3px',
        '.MuiTypography-body1':{
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
     }
 }));

 export interface FormValues {
    id: number;
    notificationName: string;
    notificationOrder: string;
    notificationStatus: string;
}

const NotificationsFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues) => {
        //values.notificationOrder = parseInt(values.notificationOrder);
        try {
            const response = await getPageAdd({ module: 'notification', values:values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/notifications');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err: any) {
            console.error(err);
        }

        
    };
    const [initialValues, setInitialValues] = useState({
        id: '',
        notificationName: '',
        notificationOrder: '',
        notificationStatus: ''
    });
    const handleGetById = async () => {
        if (id === undefined) return;
        try {
            const response = await getBannerEdit({ module: 'notification', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    notificationName: response.data.notificationName,
                    notificationOrder: response.data.notificationOrder,
                    notificationStatus: response.data.notificationStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        //actions.setSubmitting(false); // Set submitting to false after submission
    };
    useEffect(() => {
        console.log(id);
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/notifications">
                                Notifications
                            </Link>
                            / {pageTitel} Notifications
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} Notifications
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Notifications Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        notificationName: Yup.string().required('Notifications Name is required'),
                                        notificationOrder: Yup.string().required('Notifications Order is required'),
                                        notificationStatus: Yup.string().required('Notifications Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.notificationName && errors.notificationName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Notifications Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.notificationName}
                                                            name="notificationName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.notificationName && errors.notificationName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.notificationName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.notificationOrder && errors.notificationOrder)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Notifications Order</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.notificationOrder}
                                                            name="notificationOrder"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.notificationOrder && errors.notificationOrder && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.notificationOrder}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.notificationStatus && errors.notificationStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="pageStatus-label">Status</label>
                                                        <Select
                                                            labelId="pageStatus-label"
                                                            name="notificationStatus"
                                                            value={values.notificationStatus}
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
                                                        {touched.notificationStatus && errors.notificationStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.notificationStatus}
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
        </FormContainer>
    );
};

export default NotificationsFormSubmit;
