import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import { Alert, MenuItem, Select } from '@mui/material/';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getLocationAdd, getLocationsEdit } from 'api/services';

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
    id?: number;
    countryName: string;
    countryIso: string;
    sortOrder: string;
    isDefault: string;
    countryStatus: string;
}

type AlertSeverity = 'error' | 'warning' | 'info' | 'success';

const CountriesFormSubmit: React.FC = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [checked, setChecked] = useState(false);
    const [successStatus, setSuccessStatus] = useState<AlertSeverity | ''>(''); // Use AlertSeverity type
    const [responseMessage, setResponseMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const { id } = useParams<{ id: string }>(); // Added type annotation for useParams

    const numericId = id ? Number(id) : undefined; // Convert id to number

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        values.isDefault = checked ? 'Y' : 'N';

        try {
            const response = await getLocationAdd({ parent_module: 'locations', module: 'countries', values });
            if (response.status === 200) {
                setSuccessStatus('success');
                setTimeout(() => {
                    navigate('/locations/countries');
                }, 1500);
            } else {
                setSuccessStatus('error');
            }
            setResponseMessage(response.message);
        } catch (err: any) {
            console.error(err);
            setSuccessStatus('error');
            setResponseMessage('An error occurred while submitting the form.');
        }

        actions.setSubmitting(false); // Set submitting to false after submission
    };

    const [initialValues, setInitialValues] = useState<FormValues>({
        id: undefined, // Set id to undefined for new item
        countryName: '',
        countryIso: '',
        sortOrder: '',
        isDefault: 'N',
        countryStatus: ''
    });

    const handleGetById = async () => {
        if (numericId === undefined) return;
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'countries', id: numericId });
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isDefault === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    countryName: response.data.countryName,
                    countryIso: response.data.countryIso,
                    sortOrder: response.data.sortOrder,
                    isDefault: '',
                    countryStatus: response.data.countryStatus
                });
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.error);
            }
        } catch (err: any) {
            console.error(err);
            setSuccessStatus('error');
            setResponseMessage('An error occurred while fetching the data.');
        }
    };

    useEffect(() => {
        if (numericId !== undefined) {
            handleGetById();
        }
    }, [numericId]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/locations/countries">
                                Countries
                            </Link>
                            / {pageTitel} Countries
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} Countries
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Country Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        countryName: Yup.string().required('Country Name is required'),
                                        countryIso: Yup.string().required('Country ISO Code is required'),
                                        sortOrder: Yup.string().required('Sort Order is required'),
                                        countryStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.countryName && errors.countryName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Country Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.countryName}
                                                            name="countryName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.countryName && errors.countryName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.countryName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.countryIso && errors.countryIso)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Country ISO Code</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.countryIso}
                                                            name="countryIso"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.countryIso && errors.countryIso && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.countryIso}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.sortOrder && errors.sortOrder)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Sort Order</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="number"
                                                            value={values.sortOrder}
                                                            name="sortOrder"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.sortOrder && errors.sortOrder && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.sortOrder}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.countryStatus && errors.countryStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="countryStatus-label">Status</label>
                                                        <Select
                                                            labelId="countryStatus-label"
                                                            name="countryStatus"
                                                            value={values.countryStatus}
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
                                                        {touched.countryStatus && errors.countryStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.countryStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4} sx={{ marginTop: 4 }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                onChange={() => setChecked(!checked)}
                                                                name="isDefault"
                                                                color="primary"
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">isDefault</Typography>}
                                                    />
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
                                        {responseMessage}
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

export default CountriesFormSubmit;
