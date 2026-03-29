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
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getProductsAdd, getProductEdit, fetchProducts } from 'api/services';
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
    id: any;
    reviewer: string;
    rating: number;
    description: string;
    reviewStatus: string;
    productId: number;
}

const ReviewsFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>('success');
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [initialValues, setInitialValues] = useState<FormValues>({
        id: '',
        reviewer: '',
        rating: 0,
        description: '',
        reviewStatus: '',
        productId: 1
    });

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getProductsAdd({ module: 'productreviews', values });
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/product/reviews');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err) {
            console.error(err);
            setSuccessStatus('error');
            setResponceMessage('An unexpected error occurred.');
        }
        actions.setSubmitting(false);
    };

    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getProductEdit({ module: 'productreviews/info', id: parseInt(id) });
            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    productId: response.data.productId,
                    reviewer: response.data.reviewer,
                    rating: response.data.rating,
                    description: response.data.description,
                    reviewStatus: response.data.reviewStatus
                });
                setSelectedProduct(response.data.productId);
            } else {
                setSuccessStatus('error');
                setResponceMessage('Failed to fetch review data.');
            }
        } catch (err) {
            console.error(err);
            setSuccessStatus('error');
            setResponceMessage('An unexpected error occurred.');
        }
    };

    useEffect(() => {
        const fetchProductsData = async () => {
            try {
                const response = await fetchProducts({ module: 'products' });

                if (response.data.length > 0) {
                    console.log(response);
                    setProducts(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        };
        fetchProductsData();
    }, []);

    useEffect(() => {
        if (id !== undefined) {
            handleGetById();
        }
    }, [id, products]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/product/reviews">Reviews</Link>/ {pageTitel} Review
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Review</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Review Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        productId: Yup.number().required('Product Name is required'),
                                        reviewer: Yup.string().required('Reviewer Name is required'),
                                        rating: Yup.number().required('Rating is required'),
                                        description: Yup.string().required('Description is required'),
                                        reviewStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={3}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.reviewer && errors.reviewer)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="reviewer">Reviewer Name</label>
                                                        <OutlinedInput
                                                            id="reviewer"
                                                            type="text"
                                                            value={values.reviewer}
                                                            name="reviewer"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.reviewer && errors.reviewer && (
                                                            <FormHelperText error>{errors.reviewer}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={9}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.productId && errors.productId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="productId">Product</label>
                                                        <Select
                                                            id="productId"
                                                            name="productId"
                                                            value={values.productId}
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
                                                            {products &&
                                                                products.map((product: any) => (
                                                                    <MenuItem key={product.id} value={product.id}>
                                                                        {product.name}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {touched.productId && errors.productId && (
                                                            <FormHelperText error>{errors.productId}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.description && errors.description)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="description">Description</label>
                                                        <OutlinedInput
                                                            id="description"
                                                            type="text"
                                                            value={values.description}
                                                            name="description"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            autoComplete="off"
                                                        />
                                                        {touched.description && errors.description && (
                                                            <FormHelperText error>{errors.description}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={3}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.rating && errors.rating)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="rating">Rating</label>
                                                        <OutlinedInput
                                                            id="rating"
                                                            type="number"
                                                            value={values.rating}
                                                            name="rating"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.rating && errors.rating && (
                                                            <FormHelperText error>{errors.rating}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.reviewStatus && errors.reviewStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="reviewStatus">Status</label>
                                                        <Select
                                                            id="reviewStatus"
                                                            name="reviewStatus"
                                                            value={values.reviewStatus}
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
                                                            <MenuItem value="pending">Pending</MenuItem>
                                                            <MenuItem value="publish">Publish</MenuItem>
                                                            <MenuItem value="delete">Delete</MenuItem>
                                                        </Select>
                                                        {touched.reviewStatus && errors.reviewStatus && (
                                                            <FormHelperText error>{errors.reviewStatus}</FormHelperText>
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

export default ReviewsFormSubmit;
