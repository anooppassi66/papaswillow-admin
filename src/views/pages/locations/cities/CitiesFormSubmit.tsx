import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import * as Yup from 'yup';
import { Formik,FormikHelpers } from 'formik';
import { Alert, AlertColor, MenuItem, Select, SelectChangeEvent } from '@mui/material';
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

interface Country {
    id: string;
    countryName: string;
}

interface State {
    id: string;
    stateName: string;
}

interface FormValues {
    id: string;
    cityName: string;
    cityShortName: string;
    countryId: string;
    stateId: string;
    isDefault: string;
    cityStatus: string;
}

const CitiesFormSubmit: React.FC = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams<{ id?: string }>();
    const [checked, setChecked] = useState<boolean>(false);
    const [successStatus, setSuccessStatus] = useState<AlertColor>('success');
    const [responseMessage, setResponseMessage] = useState<string>('');
    const [countries, setCountries] = useState<Country[]>([]);
    const [states, setStates] = useState<State[]>([]);
    const [pageTitle, setPageTitle] = useState('Add');
    const [initialValues, setInitialValues] = useState<FormValues>({
        id: '',
        cityName: '',
        cityShortName: '',
        countryId: '',
        stateId: '',
        isDefault: 'N',
        cityStatus: ''
    });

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

    const fetchStatesByCountry = async (countryId: string) => {
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'statesByCountry', id: countryId });
            if (response.status === 200) {
                setStates(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch states:', error);
        }
    };

    useEffect(() => {
        if (initialValues.countryId) {
            fetchStatesByCountry(initialValues.countryId);
        }
    }, [initialValues.countryId]);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        values.isDefault = checked ? 'Y' : 'N';
        try {
            const response = await getLocationAdd({ parent_module: 'locations', module: 'cities', values });
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponseMessage(response.message);
                setTimeout(() => {
                    navigate('/locations/cities');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.message);
            }
        } catch (err) {
            console.error('Failed to add city:', err);
            setSuccessStatus('error');
            setResponseMessage('Failed to add city');
        }
        actions.setSubmitting(false);
    };

    const handleGetById = async (id: string) => {
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'cities', id });
            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    cityName: response.data.cityName,
                    cityShortName: response.data.cityShortName,
                    countryId: response.data.countryId,
                    stateId: response.data.stateId,
                    isDefault: response.data.isDefault,
                    cityStatus: response.data.cityStatus
                });
                setChecked(response.data.isDefault === 'Y');
                fetchStatesByCountry(response.data.countryId);
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.message);
            }
        } catch (err) {
            console.error('Failed to fetch city:', err);
            setSuccessStatus('error');
            setResponseMessage('Failed to fetch city');
        }
    };

    useEffect(() => {
        if (id) {
            handleGetById(id);
        }
    }, [id]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/locations/cities">Cities</Link>/ {pageTitle} Cities
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitle} Cities</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>City Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        cityName: Yup.string().required('City Name is required'),
                                        cityShortName: Yup.string().required('Slug (Short Name) is required'),
                                        countryId: Yup.string().required('Country Name is required'),
                                        stateId: Yup.string().required('State Name is required'),
                                        cityStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, setFieldValue, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.cityName && errors.cityName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="cityName">City Name</label>
                                                        <OutlinedInput
                                                            id="cityName"
                                                            notched={true}
                                                            type="text"
                                                            value={values.cityName}
                                                            name="cityName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.cityName && errors.cityName && (
                                                            <FormHelperText error id="cityName-helper-text">
                                                                {errors.cityName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.cityShortName && errors.cityShortName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="cityShortName">Slug (Short Name)</label>
                                                        <OutlinedInput
                                                            id="cityShortName"
                                                            notched={true}
                                                            type="text"
                                                            value={values.cityShortName}
                                                            name="cityShortName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.cityShortName && errors.cityShortName && (
                                                            <FormHelperText error id="cityShortName-helper-text">
                                                                {errors.cityShortName}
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
                                                            labelId="countryId"
                                                            name="countryId"
                                                            value={values.countryId}
                                                            onChange={(e) => {
                                                                const countryId = e.target.value;
                                                                setFieldValue('countryId', countryId);
                                                                setFieldValue('stateId', ''); 
                                                                fetchStatesByCountry(countryId);
                                                            }}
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
                                                            <FormHelperText error id="countryId-helper-text">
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
                                                        error={Boolean(touched.stateId && errors.stateId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="stateId">State</label>
                                                        <Select
                                                            labelId="stateId"
                                                            name="stateId"
                                                            value={values.stateId}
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
                                                            {states.map((state) => (
                                                                <MenuItem key={state.id} value={state.id}>
                                                                    {state.stateName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.stateId && errors.stateId && (
                                                            <FormHelperText error id="stateId-helper-text">
                                                                {errors.stateId}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.cityStatus && errors.cityStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="cityStatus">Status</label>
                                                        <Select
                                                            labelId="cityStatus"
                                                            name="cityStatus"
                                                            value={values.cityStatus}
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
                                                        {touched.cityStatus && errors.cityStatus && (
                                                            <FormHelperText error id="cityStatus-helper-text">
                                                                {errors.cityStatus}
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

export default CitiesFormSubmit;
