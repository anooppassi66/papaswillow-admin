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
import { Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getProductsAdd, getProductEdit } from 'api/services';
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

// ===========================|| FIREBASE - REGISTER ||=========================== //

export interface FormValues {
    id: '';
    shipmentName: '';
    shipmentType: '';
    shipmentRange: '';
    shipmentFee: '';
    shipmentStatus: '';
}

const ShippingRulesFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getProductsAdd({ module: 'producttaxes', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/taxes');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState<FormValues>({
        id: '',
        shipmentName: '',
        shipmentType: '',
        shipmentRange: '',
        shipmentFee: '',
        shipmentStatus: ''
    });
    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getProductEdit({ module: 'producttaxes', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    shipmentName: response.data.shipmentName,
                    shipmentType: response.data.shipmentType,
                    shipmentRange: response.data.shipmentRange,
                    shipmentFee: response.data.shipmentFee,
                    shipmentStatus: response.data.shipmentStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err: any) {
            console.error(err);
        }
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
                            <Link href="/shipping-rules">Shipping Rules</Link>/ {pageTitel} Shipping Rules
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Shipping Rules</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Shipping Rules</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        shipmentName: Yup.string().required('Shipment Name is required'),
                                        shipmentType: Yup.string().required('Shipment Type is required'),
                                        shipmentRange: Yup.string().required('Shipment Range is required'),
                                        shipmentFee: Yup.number().required('Shipment Fee is required'),
                                        shipmentStatus: Yup.string().required('Shipment Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shipmentName && errors.shipmentName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Shipment Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.shipmentName}
                                                            name="shipmentName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.shipmentName && errors.shipmentName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.shipmentName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shipmentType && errors.shipmentType)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Shipment Type</label>
                                                        <Select
                                                            labelId="status-label"
                                                            name="shipmentType"
                                                            value={values.shipmentType}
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
                                                                <em>Select type</em>
                                                            </MenuItem>
                                                            <MenuItem value="totalamount">Based on orders total amount</MenuItem>
                                                            <MenuItem value="totalweight">Based on orders total weight</MenuItem>
                                                        </Select>
                                                        {touched.shipmentType && errors.shipmentType && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.shipmentType}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shipmentRange && errors.shipmentRange)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Shipment Range</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="number"
                                                            value={values.shipmentRange}
                                                            name="shipmentRange"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{
                                                            }}
                                                        />
                                                        {touched.shipmentRange && errors.shipmentRange && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.shipmentRange}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shipmentFee && errors.shipmentFee)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Shipment Fee</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="number"
                                                            value={values.shipmentFee}
                                                            name="shipmentFee"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{
                                                            }}
                                                        />
                                                        {touched.shipmentFee && errors.shipmentFee && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.shipmentFee}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shipmentStatus && errors.shipmentStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Status</label>
                                                        <Select
                                                            labelId="status-label"
                                                            name="shipmentStatus"
                                                            value={values.shipmentStatus}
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
                                                            <MenuItem value="inactive">InActive</MenuItem>
                                                        </Select>
                                                        {touched.shipmentStatus && errors.shipmentStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.shipmentStatus}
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

export default ShippingRulesFormSubmit;
