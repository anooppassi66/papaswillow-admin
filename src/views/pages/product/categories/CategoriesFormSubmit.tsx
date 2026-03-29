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
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';

import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Field, Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getStoreAdd, getProductEdit, getProductListData } from 'api/services';
import { Alert, MenuItem, Select } from '@mui/material';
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

const LogoImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
    '.MuiBox-Container': {
        width: '140px',
        height: '100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        display: 'flex',
        marginBottom: '10px',
        border: '1px solid #3dd2a5'
    }
}));

// ===========================|| FIREBASE - REGISTER ||=========================== //

export interface FormValues {
    id: number;
    logo: never[];
    categoryName: string;
    categoryDisplayName: string;
    categoryDesc: string;
    parentId: string;
    menuDisplay: string;
    categoryStatus: string;
    categoryOrder: number;
}

const CategoriesFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [category, setCategory] = useState([]);
    const [checked, setChecked] = React.useState(true);
    const [logoImage, setLogoImage] = useState('');

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(checked);
        values.menuDisplay = 'Y';
        if (!checked) {
            values.menuDisplay = 'N';
        }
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
                module: 'productcategories',
                values: formData,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/product/categories');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err) {
            console.error(err);
        }
    };
    const [initialValues, setInitialValues] = useState({
        id: 0,
        categoryName: '',
        categoryDisplayName: '',
        categoryDesc: '',
        parentId: '',
        categoryStatus: '',
        categoryOrder: 0,
        menuDisplay: 'Y',
        logo: []
    });

    useEffect(() => {
        const handleGetById = async () => {
            try {
                if (id === undefined) return;
                const response = await getProductEdit({ module: 'productcategories', id: parseInt(id) });
                console.log(response);
                if (response.status === 200) {
                    setPageTitle('Edit');
                    if (response.data.menuDisplay === 'Y') setChecked(true);
                    setLogoImage(response.data.categoryImage);
                    setInitialValues({
                        id: response.data.id,
                        menuDisplay: 'Y',
                        categoryName: response.data.categoryName,
                        categoryDisplayName: response.data.categoryDisplayName,
                        categoryDesc: response.data.categoryDesc,
                        parentId: response.data.parentId,
                        categoryStatus: response.data.categoryStatus,
                        categoryOrder: response.data.categoryOrder,
                        logo: []
                    });
                } else {
                    setSuccessStatus('error');
                }
            } catch (err: any) {
                console.error(err);
            }
        };
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productcategories'
                });
                // console.log(response.data);
                // debugger;
                if (response.status === 200) {
                    // console.log(response.data);
                    setCategory(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch countries:', error);
            }
        };
        fetchCategory();
    }, []);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/product/categories/">Categories</Link>/ {pageTitel} Categories
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Categories</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Category Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        categoryDesc: Yup.string().required('Description is required'),
                                        categoryName: Yup.string().required('Name is required'),
                                        categoryDisplayName: Yup.string().required('Display Name is required'),
                                        parentId: Yup.string().required('Parent Category  is required'),
                                        categoryStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.categoryName && errors.categoryName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Categories Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.categoryName}
                                                            name="categoryName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.categoryName && errors.categoryName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.categoryName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.categoryDisplayName && errors.categoryDisplayName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Display Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.categoryDisplayName}
                                                            name="categoryDisplayName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.categoryDisplayName && errors.categoryDisplayName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.categoryDisplayName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.parentId && errors.parentId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="country-label">Parent Categories</label>
                                                        <Select
                                                            labelId="parent-category-select"
                                                            name="parentId"
                                                            value={values.parentId}
                                                            onChange={(e) => {
                                                                const selectedValue = e.target.value;
                                                                setFieldValue('parentId', selectedValue);
                                                            }}
                                                            displayEmpty
                                                            MenuProps={{
                                                                PaperProps: {
                                                                    sx: {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }
                                                            }}
                                                            inputProps={{ 'aria-label': 'Select Parent' }}
                                                        >
                                                            <MenuItem value="">
                                                                <em>Select Parent</em>
                                                            </MenuItem>
                                                            <MenuItem value={0}>None</MenuItem>
                                                            {category && category.length > 0 ? (
                                                                category.map((cat) => (
                                                                    <MenuItem key={cat.id} value={cat.id}>
                                                                        {cat.categoryName}
                                                                    </MenuItem>
                                                                ))
                                                            ) : (
                                                                <MenuItem disabled>No categories available</MenuItem>
                                                            )}
                                                        </Select>

                                                        {touched.parentId && errors.parentId && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.parentId}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start">
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.categoryDesc && errors.categoryDesc)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Description</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.categoryDesc}
                                                            name="categoryDesc"
                                                            label="Description"
                                                            onBlur={handleBlur}
                                                            multiline
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.categoryDesc && errors.categoryDesc && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.categoryDesc}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6} sx={{ display: id === '' || id === undefined ? 'none' : 'block' }}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.categoryOrder && errors.categoryOrder)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Sort Order</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.categoryOrder}
                                                            name="categoryOrder"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.categoryOrder && errors.categoryOrder && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.categoryOrder}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.categoryStatus && errors.categoryStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="brandStatus-label">Status</label>
                                                        <Select
                                                            labelId="brandStatus-label"
                                                            name="categoryStatus"
                                                            value={values.categoryStatus}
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
                                                        {touched.categoryStatus && errors.categoryStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.categoryStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl fullWidth error={Boolean(touched.logo && errors.logo)}>
                                                        <label htmlFor="outlined-adornment-password-register">Logo</label>
                                                        <Field name="logo" component={LogoImageUpload} />
                                                        {touched.logo && errors.logo && (
                                                            <FormHelperText error>{errors.logo}</FormHelperText>
                                                        )}

                                                        {values.id > 0 && values.logo.length == 0 && (
                                                            <LogoImage>
                                                                <Grid item xs={12}>
                                                                    <Box
                                                                        position="relative"
                                                                        className="MuiBox-Container"
                                                                        justifyContent={'center'}
                                                                        alignItems={'center'}
                                                                    >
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
                                                <Grid item xs={2} sx={{ marginTop: '20px' }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                onChange={() => setChecked(!checked)}
                                                                name="menuDisplay"
                                                                color="primary"
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Menu Display</Typography>}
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

export default CategoriesFormSubmit;
