import React, { useEffect, useState } from 'react';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
// material-ui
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

import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getProductsAdd, getProductEdit } from 'api/services';
import { Alert, MenuItem, Select } from '@mui/material';

// ===========================|| FIREBASE - REGISTER ||=========================== //

const ProductLabelsFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [checked, setChecked] = React.useState(false);
    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(checked);
        values.isDefault = 'N';
        if (checked) {
            values.isDefault = 'Y';
        }
        values.createdBy = '';
        console.log('Submitted values:', values);

        try {
            const response = await getProductsAdd({ module: 'productlabel', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');

                setTimeout(() => {
                    navigate('/product/product-labels');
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
        productLabelName: '',
        description: '',
        productLabelStatus: ''
    });
    const handleGetById = async () => {
        try {
            const response = await getProductEdit({ module:'productlabel', id: id });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isDefault === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    productLabelName: response.data.productLabelName,
                    description: response.data.description,
                    productLabelStatus: response.data.productLabelStatus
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
        <>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>
                            <Link
                                href="/product/product-labels"
                                sx={{ fontSize: '12px', fontWeight: 700, color: '#3cd2a5', textDecoration: 'none', marginRight: '5px' }}
                            >
                                PRODUCT LABELS
                            </Link>
                            / {pageTitel} PRODUCT LABELS
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} style={{ paddingTop: '0px' }}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2" sx={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
                            {pageTitel} Product Labels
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
                                Product Labels Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        productLabelName: Yup.string().required('Name is required'),
                                        description: Yup.string().required('Description is required'),
                                        productLabelStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.productLabelName && errors.productLabelName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Product Label Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.productLabelName}
                                                            name="productLabelName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.productLabelName && errors.productLabelName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.productLabelName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                <FormControl
                                                    fullWidth
                                                    error={Boolean(touched.description && errors.description)}
                                                    sx={{ ...theme.typography.customInput }}
                                                >
                                                    <label htmlFor="outlined-adornment-password-register">Description</label>
                                                    <OutlinedInput
                                                        id="outlined-adornment-password-register"
                                                        notched={true}
                                                        type="text"
                                                        value={values.description}
                                                        name="description"
                                                        label="Description"
                                                        onBlur={handleBlur}
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.description && errors.description && (
                                                        <FormHelperText error id="standard-weight-helper-text-password-register">
                                                            {errors.description}
                                                        </FormHelperText>
                                                    )}
                                                </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" justifyContent="space-between">
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.productLabelStatus && errors.productLabelStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label
                                                            htmlFor="roleStatus-label"
                                                        >
                                                            Status
                                                        </label>
                                                        <Select
                                                            labelId="status-label"
                                                            name="productLabelStatus"
                                                            value={values.productLabelStatus}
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
                                                        {touched.productLabelStatus && errors.productLabelStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.productLabelStatus}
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
                                    <Alert severity={successStatus} className='global_alert'>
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

export default ProductLabelsFormSubmit;
