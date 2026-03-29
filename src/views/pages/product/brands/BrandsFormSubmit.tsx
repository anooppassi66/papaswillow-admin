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
import { getStoreAdd, getProductEdit } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';
import LogoImageUpload from '../store/LogoImageUpload';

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

 const LogoImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
    '.MuiBox-Container':{
        width: '140px',
        height:'100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        display:'flex',
        marginBottom:'10px',
        border:'1px solid #3dd2a5'
    }
}));

// ===========================|| FIREBASE - REGISTER ||=========================== //

export interface FormValues {
    id: number;
    logo: never[];
    brandName: string;
    brandDesc: string;
    brandWebsite: string;
    brandStatus: string;
    brandOrder: number;
}

const BrandsFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [brandImage, setBrandImage] = useState([]);
    const [deletBrandImage, setDeleteBrandImage] = useState([]);
    const [logoImage, setLogoImage] = useState('');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues) => {
        try {
            const formData = new FormData();
            values.logo.forEach((file) => {
                formData.append('logo', file);
            });
            console.log(values);
            Object.keys(values).forEach((key) => {
                if (key !== 'logo') formData.append(key, values[key]);
            });
            console.log(formData);
            const response = await getStoreAdd({
                module: 'productbrands',
                values: formData,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/product/brands');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err) {
            console.error(err);
        }

        // Handle form submission logic here
        //actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState({
        id: 0,
        brandName: '',
        brandDesc: '',
        brandWebsite: '',
        brandStatus: '',
        brandOrder: 0,
        logo: []
    });
    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getProductEdit({ module: 'productbrands', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                setLogoImage(response.data.brandImage);
                setInitialValues({
                    id: response.data.id,
                    brandName: response.data.brandName,
                    brandDesc: response.data.brandDesc,
                    brandWebsite: response.data.brandWebsite,
                    brandStatus: response.data.brandStatus,
                    brandOrder: response.data.brandOrder,
                    logo: []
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
                            <Link href="/product/brands/">
                                Brands
                            </Link>
                            / {pageTitel} Brand
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2" sx={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
                        {pageTitel} Brand
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Brand Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        brandDesc: Yup.string().required('Description is required'),
                                        brandName: Yup.string().required('Brand Name is required'),
                                        brandWebsite: Yup.string().required('Website is required'),
                                        brandOrder: Yup.string().required('Order is required'),
                                        brandStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.brandName && errors.brandName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Brand Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.brandName}
                                                            name="brandName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.brandName && errors.brandName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.brandName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.brandWebsite && errors.brandWebsite)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Website</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.brandWebsite}
                                                            name="brandWebsite"
                                                            label="website"
                                                            onBlur={handleBlur}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.brandWebsite && errors.brandWebsite && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.brandWebsite}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.brandDesc && errors.brandDesc)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Description</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.brandDesc}
                                                            name="brandDesc"
                                                            label="Description"
                                                            onBlur={handleBlur}
                                                            multiline
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.brandDesc && errors.brandDesc && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.brandDesc}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.brandOrder && errors.brandOrder)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Sort Order</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.brandOrder}
                                                            name="brandOrder"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.brandOrder && errors.brandOrder && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.brandOrder}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.brandStatus && errors.brandStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="brandStatus-label">Status</label>
                                                        <Select
                                                            labelId="brandStatus-label"
                                                            name="brandStatus"
                                                            value={values.brandStatus}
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
                                                        {touched.brandStatus && errors.brandStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.brandStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(touched.logo && errors.logo)}>
                                                        <label htmlFor="outlined-adornment-password-register">Logo</label>
                                                        <Field name="logo" component={LogoImageUpload} />
                                                        {touched.logo && errors.logo && (
                                                            <FormHelperText error>{errors.logo}</FormHelperText>
                                                        )}

                                                        {values.id > 0 && values.logo.length == 0 && (
                                                            <LogoImage>
                                                                <Grid item xs={12}>
                                                                    <Box position="relative" className="MuiBox-Container" justifyContent={'center'} alignItems={'center'}>
                                                                        <Box
                                                                            component="img"
                                                                            src={logoImage}
                                                                            alt={`preview-1`}
                                                                            sx={{ maxWidth: '100%', maxHeight: 100 }}
                                                                        />
                                                                    </Box>
                                                                </Grid>
                                                            </LogoImage>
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

export default BrandsFormSubmit;
