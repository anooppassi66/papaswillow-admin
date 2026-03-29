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
import { Formik, FormikProps } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getLocationAdd, getLocationsEdit, getLocationsListData } from 'api/services';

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
    '.MuiTypography-h2': {
        fontSize: '28px',
        fontWeight: 600,
        color: '#fff'
    },
    '.MuiCard-root': {
        border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '3px',
        '.MuiTypography-body1': {
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
    }
}));

export interface FormValues {
    id: number | string;
    stateName: string;
    stateShortName: string;
    isDefault: string;
    countryId: string;
    stateStatus: string;
}

const StatesFormSubmit: React.FC = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [checked, setChecked] = useState(false);
    const [successStatus, setSuccessStatus] = useState<'success' | 'error' | ''>('');
    const [responseMessage, setResponseMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [countries, setCountries] = useState<{ id: string; countryName: string }[]>([]);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await getLocationsListData({ parent_module: 'locations', module: 'countries' });
                if (response.status === 200) {
                    
                    setCountries(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch countries:', error);
            }
        };
        fetchCountries();
    }, []);

    const handleSubmit = async (values: FormValues) => {
        values.isDefault = checked ? 'Y' : 'N';
        try {
            const response = await getLocationAdd({ parent_module: 'locations', module: 'states', values });

            if (response.status === 200) {
                setResponseMessage(response.message);
                setSuccessStatus('success');
                setTimeout(() => navigate('/locations/states'), 1500);
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.error);
            }
        } catch (err) {
            console.error(err);
            setSuccessStatus('error');
            setResponseMessage('An error occurred while submitting the form.');
        }
    };

    const [initialValues, setInitialValues] = useState<FormValues>({
        id: '',
        stateName: '',
        stateShortName: '',
        isDefault: 'N',
        countryId: '',
        stateStatus: ''
    });

    const handleGetById = async () => {
        if (!id) return;
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'states', id: parseInt(id) });
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isDefault === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    stateName: response.data.stateName,
                    stateShortName: response.data.stateShortName,
                    countryId: response.data.countryId,
                    isDefault: '',
                    stateStatus: response.data.stateStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (id) {
            handleGetById();
        }
    }, [id]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/locations/states">State</Link>/ {pageTitel} State
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} State</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>State Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        stateName: Yup.string().required('State Name is required'),
                                        stateShortName: Yup.string().required('Slug Name is required'),
                                        countryId: Yup.string().required('Country is required'),
                                        stateStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({
                                        errors,
                                        handleBlur,
                                        handleChange,
                                        handleSubmit,
                                        isSubmitting,
                                        touched,
                                        values
                                    }: FormikProps<FormValues>) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.stateName && errors.stateName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="stateName">State Name</label>
                                                        <OutlinedInput
                                                            id="stateName"
                                                            type="text"
                                                            value={values.stateName}
                                                            name="stateName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.stateName && errors.stateName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.stateName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.stateShortName && errors.stateShortName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="stateShortName">Slug (Short Name)</label>
                                                        <OutlinedInput
                                                            id="stateShortName"
                                                            type="text"
                                                            value={values.stateShortName}
                                                            name="stateShortName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.stateShortName && errors.stateShortName && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.stateShortName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.countryId && errors.countryId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="countryId">Country</label>
                                                        <Select
                                                            id="countryId"
                                                            name="countryId"
                                                            value={values.countryId}
                                                            onChange={handleChange}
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
                                                            {countries.map((country) => (
                                                                <MenuItem key={country.id} value={country.id}>
                                                                    {country.countryName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.countryId && errors.countryId && (
                                                            <FormHelperText error id="standard-weight-helper-text-country-register">
                                                                {errors.countryId}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.stateStatus && errors.stateStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="stateStatus">Status</label>
                                                        <Select
                                                            id="stateStatus"
                                                            name="stateStatus"
                                                            value={values.stateStatus}
                                                            onChange={handleChange}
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
                                                        {touched.stateStatus && errors.stateStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-status-register">
                                                                {errors.stateStatus}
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
                                                        Save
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

export default StatesFormSubmit;
