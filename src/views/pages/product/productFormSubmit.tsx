import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import {
    Grid,
    Box,
    Typography,
    Button,
    Link,
    Card,
    CardContent,
    IconButton,
    FormControl,
    FormHelperText,
    Alert,
    Stack
} from '@mui/material';
import { Formik, Form, Field, FormikHelpers } from 'formik';
import * as Yup from 'yup';

import ProductInformation from './productInformation';
import ProductOverview from './productOverview';
import ProductAttributes from './productAttributes';
// import ProductOptions from './productOptions';
import ProductOrganization from './productOrganization';
// import ProductCollections from './productCollections';
// import ProductLabels from './productLabels';
import ProductAddons from './productAddons';
import ProductTags from './productTags';
import ProductStatus from './productStatus';
import ProductStore from './productStore';
import ProductOrderQuantity from './productOrderQuantity';
import ProductFeaturedImage from './store/LogoImageUpload';
import ImageDropZone from './ImageDropZone';
import { getProductEdit, getStoreAdd } from 'api/services';
import { useNavigate, useParams } from 'react-router';
import DeleteIcon from '@mui/icons-material/Delete';
import Loader from 'ui-component/Loader';

const MediaImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
    width: '100%',
    float: 'left',
    '.MuiBox-Container': {
        width: 'calc(33.3% - 10px)',
        height: '100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        border: '1px solid #3dd2a5',
        float: 'left',
        marginBottom: '10px',
        marginRight: '10px',
        '.MuiIconButton-root': {
            position: 'absolute',
            top: '4px',
            right: '4px',
            color: '#3c3c3c',
            padding: '6px',
            background: '#c4c4c4!important'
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

export interface FormValues {
    id: number;
    dropZone: any[];
    image: never[];
    attributesData: any[];
    optionsData: any[];
    deletCoverImages: any[];
    logoImage: any[];
    tagsData: any[];
    categories: any[];
    collections: any[];
    lableOptions: any[];
    addons: any[];
    name: string;
    description: string;
    sku: string;
    status: string;
    order: number;
    quantity: string;
    brandId: string;
    price: string;
    salePrice: string;
    storeId: string;
    costPerItem: string;
    weight: string;
    length: string;
    wide: string;
    height: string;
    barcode: string;
    minimumOrderQuantity: string;
    maximumOrderQuantity: string;
    withStorehouseManagement: boolean;
    isFeatured: number;
    allowCheckoutWhenOutOfStock: boolean;
    stockStatus: string;
    taxId: number;
    content: string;
    discountName: string;
}

const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    description: Yup.string().required('Description is required'),
    price: Yup.string().required('Price is required'),
    // salePrice: Yup.string().required('Sale Price is required'),
    status: Yup.string().required('Status is required'),
    storeId: Yup.string().required('Store is required'),
    brandId: Yup.string().required('Brand is required'),
    //categories: Yup.string().required('Categories are required'),
    categories: Yup.array().min(1, 'At least one  Featured Image is required').required(' Featured Image are required'),
    //image: Yup.array().min(1, 'At least one image is required').required('Image is required'),
    image: Yup.array().when('id', {
        is: (id) => id === 0, // Skip validation if id equals 1
        then: (schema) => schema.min(1, 'At least one image is required'), // Apply validation for other ids
        otherwise: (schema) => schema // Skip validation when id is 1
    }),
    dropZone: Yup.array().min(1, 'At least one media image is required').required('Media is required')
    // quantity: Yup.string().required('Quantity is required'),
    // maximumOrderQuantity: Yup.string().required('Maximum Order Quantity is required'),
    //minimumOrderQuantity: Yup.string().required('Minimum Order Quantity is required'),
    //sku: Yup.string().required('SKU is required')
});

const ProductFormSubmit = ({ ...others }) => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = false;
    const [submitStatus, setSubmitStatusStatus] = useState(false);
    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [content, setContent] = useState('');
    const [image, setLogoImage] = useState('');
    const [dropZone, setCoverImage] = useState([]);
    const [deletCoverImage, setDeleteCoverImage] = useState([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState<boolean>(true);

    const [initialValues, setInitialValues] = useState({
        id: 0,
        name: '',
        description: '',
        sku: '',
        status: '',
        order: 0,
        logoImage: [],
        dropZone: [],
        image: [],
        attributesData: [],
        attributesListData: [],
        optionsData: [],
        deletCoverImages: [],
        tagsData: [],
        categories: [],
        collections: [],
        lableOptions: [],
        addons: [],
        quantity: '',
        price: '',
        salePrice: '',
        weight: '',
        length: '',
        wide: '',
        height: '',
        storeId: '',
        costPerItem: '',
        barcode: '',
        brandId: '',
        minimumOrderQuantity: '',
        maximumOrderQuantity: '',
        withStorehouseManagement: true,
        isFeatured: 0,
        allowCheckoutWhenOutOfStock: false,
        stockStatus: 'instock',
        taxId: '',
        content: '',
        discountName: ''
    });

    const handleRemoveImage = (index: number) => {
        const newFiles = dropZone.filter((_, i) => i === index);
        console.log('New files to delete:', newFiles);

        // Add the file to deleteCoverImage
        setDeleteCoverImage((prevDelImage) => {
            const updatedDelImage = [...prevDelImage, ...newFiles];
            console.log('Updated deleteCoverImage:', updatedDelImage);
            return updatedDelImage;
        });

        const newImages = [...dropZone];
        newImages.splice(index, 1);
        setCoverImage(newImages);

        // form.setFieldValue(field.name, newFiles);
    };

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        // setSubmitStatusStatus(true);
        values.deletCoverImages = deletCoverImage;
        // console.log('Submitted values:', values);
        // return;
        // return;
        const formData = new FormData();
        values.dropZone.forEach((file) => {
            formData.append('images', file);
        });

        values.image.forEach((file) => {
            formData.append('image', file);
        });
        const objKeys = ['attributesData', 'optionsData', 'categories', 'collections', 'tagsData', 'lableOptions', 'addons'];
        Object.keys(values).forEach((key) => {
            if (key !== 'dropZone' && key !== 'image' && key !== 'addons')
                formData.append(key, objKeys.includes(key) ? JSON.stringify(values[key]) : values[key]);
            else if (key === 'addons') {
                if (values.addons.length > 0) {
                    let updatedData = values.addons.map((item) => item.productId);
                    formData.append(key, updatedData.join(','));
                } else {
                    formData.append(key, '');
                }
            }
        });
        // Log formData or perform other operations like API calls here

        try {
            setLoading(true);
            const response = await getStoreAdd({
                module: 'products',
                values: formData,
                id: values.id
            });
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    setLoading(false);
                    if (response.message === 'Product updated successfully') navigate(`/products`);
                    else navigate(`/products/productsadd/${response.product.id}`);
                }, 1000);
            } else {
                setLoading(false);
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }

            console.log(response);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
        setSubmitStatusStatus(false);
        actions.setSubmitting(false); // Set submitting to false after submission
    };

    useEffect(() => {
        const handleGetById = async () => {
            if (id === undefined) return;
            try {
                const response = await getProductEdit({ module: 'products', id: parseInt(id) });
                if (response.status === 200) {
                    setContent(response.data.storeContent);
                    setLogoImage(response.data.image);

                    // const logoimg = JSON.string(response.data.image);
                    if (response.data.images !== '') {
                        setCoverImage(JSON.parse(response.data.images));
                    }

                    let withstatus = true;
                    if (response.data.withStorehouseManagement === 1) withstatus = true;
                    let allowstatus = false;
                    if (response.data.allowCheckoutWhenOutOfStock === 1) allowstatus = true;

                    const addonsData = response.data?.addons?.split(',') || '';

                    const addonsArrayData =
                        addonsData.length > 0 &&
                        addonsData.map((item: { productId: number }) => ({
                            productId: parseInt(item)
                        }));
                    console.log(addonsArrayData, 'addonsArrayData-addonsArrayData');
                    debugger;
                    setIsEdit(true);

                    setInitialValues({
                        id: response.data.id,
                        name: response.data.name,
                        description: response.data.description,
                        sku: response.data.sku,
                        status: response.data.status,
                        quantity: response.data.quantity,
                        price: response.data.price,
                        salePrice: response.data.salePrice,
                        weight: response.data.weight,
                        length: response.data.length,
                        wide: response.data.wide,
                        height: response.data.height,
                        storeId: response.data.storeId,
                        costPerItem: response.data.costPerItem,
                        barcode: response.data.barcode,
                        withStorehouseManagement: withstatus,
                        isFeatured: response.data.isFeatured,
                        allowCheckoutWhenOutOfStock: allowstatus,
                        minimumOrderQuantity: response.data.minimumOrderQuantity,
                        maximumOrderQuantity: response.data.maximumOrderQuantity,
                        lableOptions: response.data.lableOptions,
                        tagsData: response.data.tagsData,
                        addons: addonsArrayData,
                        //tagsData: [],
                        categories: response.data.categories,
                        collections: response.data.collections,
                        // dropZone: dropZone, // Assuming these are initially empty
                        image: [], // Assuming these are initially empty
                        dropZone: JSON.parse(response.data.images),
                        logoImage: response.data.image,
                        deletCoverImages: [], // Assuming these are initially empty
                        attributesData: [], // Assuming these are initially empty
                        attributesListData: response.data.attributesData, // Assuming these are initially empty
                        order: 0, // Set a default value or fetch from response.data if available
                        optionsData: [], // Set a default value or fetch from response.data if available
                        stockStatus: response.data.stockStatus, // Set a default value or fetch from response.data if available
                        brandId: response.data.brandId,
                        taxId: response.data.taxId,
                        content: response.data.content,
                        discountName: response.data.discountName
                    });
                } else {
                    setSuccessStatus('error');
                }
            } catch (err) {
                console.error(err);
            }
        };
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            context={{ isEditing }}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                <Form noValidate onSubmit={handleSubmit} {...others}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="subtitle1" sx={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>
                                    <Link
                                        href="/products"
                                        sx={{
                                            fontSize: '12px',
                                            fontWeight: 700,
                                            color: '#3cd2a5',
                                            textDecoration: 'none',
                                            marginRight: '5px'
                                        }}
                                    >
                                        PRODUCT
                                    </Link>
                                    / PRODUCT DETAILS
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} style={{ paddingTop: '0px' }}>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="h2" sx={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
                                    Product Details
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                        <Grid item xs={8}>
                            <ProductInformation />
                            <FormControl fullWidth error={Boolean(touched.dropZone && errors.dropZone)}>
                                <Field name="dropZone" error={Boolean(touched.dropZone && errors.dropZone)} component={ImageDropZone} />
                                {touched.dropZone && errors.dropZone && <FormHelperText error>{errors.dropZone}</FormHelperText>}
                            </FormControl>
                            <Grid container>
                                <Grid item xs={12}>
                                    <MediaImage>
                                        {dropZone.map((preview, index) => (
                                            <Box position="relative" key={index} className="MuiBox-Container" alignItems={'center'}>
                                                <Box
                                                    component="img"
                                                    src={preview}
                                                    alt={`preview-${index}`}
                                                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                />
                                                <IconButton aria-label="delete" onClick={() => handleRemoveImage(index)}>
                                                    <DeleteIcon />
                                                </IconButton>
                                            </Box>
                                        ))}
                                    </MediaImage>
                                </Grid>
                            </Grid>
                            <ProductOverview />
                            {id !== undefined && <ProductAttributes />}
                            {/* <ProductOptions /> */}
                        </Grid>
                        <Grid item xs={4}>
                            <ProductStatus />
                            <ProductStore />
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
                                        Product Featured Image
                                    </Typography>
                                    <CardContent>
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <FormControl fullWidth error={Boolean(touched.image && errors.image)}>
                                                    <Field
                                                        name="image"
                                                        context={{ isEdit }}
                                                        error={Boolean(touched.image && errors.image)}
                                                        component={ProductFeaturedImage}
                                                    />
                                                    {touched.image && errors.image && <FormHelperText error>{errors.image}</FormHelperText>}
                                                </FormControl>
                                            </Grid>
                                        </Grid>
                                        {values.id > 0 && values.image.length == 0 && (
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
                                                            src={image}
                                                            alt={`preview-1`}
                                                            sx={{ maxWidth: '100%', maxHeight: 100 }}
                                                        />
                                                    </Box>
                                                </Grid>
                                            </LogoImage>
                                        )}
                                        {successStatus && (
                                            <Alert severity={successStatus} className="global_alert">
                                                {responceMessage}
                                            </Alert>
                                        )}
                                    </CardContent>
                                </Card>
                                {loading && (
                                    <Stack>
                                        <Loader />
                                    </Stack>
                                )}
                            </Box>
                            <ProductOrganization />
                            <ProductOrderQuantity />
                            {/* <ProductCollections />
                            <ProductLabels /> */}
                            <ProductAddons />
                            <ProductTags />
                        </Grid>
                    </Grid>
                    {/* submitStatus */}
                    <Grid container spacing={2}>
                        <Grid item xs={8}>
                            <Button disabled={submitStatus} type="submit" variant="contained" color="primary" fullWidth>
                                Submit
                            </Button>
                        </Grid>
                    </Grid>
                </Form>
            )}
        </Formik>
    );
};

export default ProductFormSubmit;
