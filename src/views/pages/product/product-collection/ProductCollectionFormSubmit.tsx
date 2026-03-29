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

// ===========================|| FIREBASE - REGISTER ||=========================== //

const ProductCollectionFormSubmit = ({ ...others }) => {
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
        values.createdBy = 'praveen';
        console.log('Submitted values:', values);

        try {
            const response = await getProductsAdd({ module: 'productcollection', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');

                setTimeout(() => {
                    navigate('/product/product-collection');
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
        productCollectionName: '',
        description: '',
        productCollectionStatus: ''
    });
    const handleGetById = async () => {
        try {
            const response = await getProductEdit({ module: 'productcollection', id: id });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isDefault === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    productCollectionName: response.data.productCollectionName,
                    description: response.data.description,
                    productCollectionStatus: response.data.productCollectionStatus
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
                            <Link href="/product/product-collection">
                                PRODUCT COLLECTION
                            </Link>
                            / {pageTitel} PRODUCT COLLECTION
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} PRODUCT COLLECTION
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Product Collection Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        productCollectionName: Yup.string().required('Name is required'),
                                        description: Yup.string().required('Description is required'),
                                        productCollectionStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.productCollectionName && errors.productCollectionName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.productCollectionName}
                                                            name="productCollectionName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.productCollectionName && errors.productCollectionName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.productCollectionName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={8}>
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
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.productCollectionStatus && errors.productCollectionStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label
                                                            htmlFor="roleStatus-label"
                                                        >
                                                            Status
                                                        </label>
                                                        <InputLabel shrink={true} id="roleStatus-label" sx={{ display: 'none' }}>
                                                            Status
                                                        </InputLabel>
                                                        <Select
                                                            labelId="status-label"
                                                            name="productCollectionStatus"
                                                            value={values.productCollectionStatus}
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
                                                        {touched.productCollectionStatus && errors.productCollectionStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.productCollectionStatus}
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
        </FormContainer>
    );
};

export default ProductCollectionFormSubmit;
