import React, { useEffect, useState } from 'react';
// material-ui
import { styled } from '@mui/system';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Field, Formik } from 'formik';
import { useTheme } from '@mui/material/styles';
import CoverImageUpload from './store/CoverImageUpload';
// import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import { Button, Checkbox, FormControl, FormControlLabel, FormHelperText, IconButton, OutlinedInput, TextField } from '@mui/material';
// import { AddCircleOutline } from '@mui/icons-material';
import { getProductAttributesListData, getStoreAdd } from 'api/services';
import * as Yup from 'yup';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { useNavigate } from 'react-router';

const cardContent = {
    padding: '0px',
    paddingBottom: '0px!important'
};

const CoverImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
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
const AttributeUpdateForm: React.FC = (attId, { ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    //const { setFieldValue, values } = useFormikContext();
    const [headContent, setHeadContent] = useState([]);
    const [checked, setChecked] = React.useState(false);
    const [coverImage, setCoverImage] = useState([]);
    const [deletCoverImage, setDeleteCoverImage] = useState([]);
    // console.log(attId.attId);
    const [initialValues, setInitialValues] = useState({
        id: '',
        productId: '',
        attributeSku: '',
        attributePrice: '',
        attributeSalePrice: '',
        attributeCostPerItem: '',
        attributebarcode: '',
        withStorehouseManagement: '',
        isFeatured: '',
        attributeQuantity: '',
        allowCheckoutWhenOutOfStock: '',
        attributeweight: '',
        attributeheight: '',
        attributelength: '',
        attributewide: '',

        deletCoverImages: '',
        images: '',
        coverImage: []
    });

    const handleSubmit = async (values: {
        [x: string]: string | Blob;
        allowCheckoutWhenOutOfStock?: any;
        deletCoverImages?: any;
        coverImage?: any;
        id?: any;
    }) => {
        values.allowCheckoutWhenOutOfStock = 0;
        if (checked) {
            values.allowCheckoutWhenOutOfStock = 1;
        }
        values.deletCoverImages = deletCoverImage;
        const formData = new FormData();

        values.coverImage.forEach((file: string | Blob) => {
            formData.append('images', file);
        });
        Object.keys(values).forEach((key) => {
            if (key !== 'images') formData.append(key, values[key]);
        });

        try {
            const response = await getStoreAdd({
                module: 'products/variations',
                values: formData,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/products/productsadd/'.values.productId);
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const fetchAttributes = async () => {
            try {
                const response = await getProductAttributesListData({
                    parent_module: 'adminproduct',
                    module: 'products/variations',
                    productId: attId.productId,
                    id: attId.attId
                });
                if (response.status === 200) {
                    console.log(response.data);
                    setHeadContent(JSON.parse(response.data.attributeContent));
                    console.log(headContent);
                    if (response.data.allowCheckoutWhenOutOfStock === 1) setChecked(true);

                    if (response.data.images !== '') {
                        setCoverImage(JSON.parse(response.data.images));
                    }
                    setInitialValues({
                        id: response.data.id,
                        productId: response.data.productId,
                        attributeSku: response.data.attributeSku,
                        attributePrice: response.data.attributePrice,
                        attributeSalePrice: response.data.attributeSalePrice,
                        attributeCostPerItem: response.data.attributeCostPerItem,
                        attributebarcode: response.data.attributebarcode,
                        withStorehouseManagement: response.data.withStorehouseManagement,
                        isFeatured: response.data.isFeatured,
                        attributeQuantity: response.data.attributeQuantity,
                        allowCheckoutWhenOutOfStock: response.data.allowCheckoutWhenOutOfStock,
                        attributeweight: response.data.attributeweight,
                        attributeheight: response.data.attributeheight,
                        attributelength: response.data.attributelength,
                        attributewide: response.data.attributewide,

                        deletCoverImages: '',
                        images: response.data.images,
                        coverImage: []
                    });
                }
            } catch (error) {
                console.error('Failed to fetch attributes:', error);
            }
        };
        fetchAttributes();
    }, [attId.attId, attId.productId]);

    const handleRemoveImage = (index: number) => {
        const newFiles = coverImage.filter((_, i) => i === index);
        console.log('New files to delete:', newFiles);

        // Add the file to deleteCoverImage
        setDeleteCoverImage((prevDelImage) => {
            const updatedDelImage = [...prevDelImage, ...newFiles];
            console.log('Updated deleteCoverImage:', updatedDelImage);
            return updatedDelImage;
        });

        const newImages = [...coverImage];
        newImages.splice(index, 1);
        setCoverImage(newImages);
    };

    return (
        <Box>
            <Box sx={{ borderBottom: '1px solid rgba(255,255,255,0.25)', p: 2, mb: 2 }}>
                <Typography
                    id="modal-title"
                    variant="h6"
                    component="h2"
                    sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', fontWeight: 700 }}
                >
                    Edit variations
                </Typography>
            </Box>
            <Box sx={{ mb: 2, padding: '0px 16px 0px 16px' }}>
                <Formik
                    enableReinitialize
                    initialValues={initialValues}
                    validationSchema={Yup.object().shape({
                        attributebarcode: Yup.string()
                            .required('Barcode is required')
                            .min(12, 'Barcode min and max of 12')
                            .max(12, 'Barcode min and max of 12.'),
                        attributeSku: Yup.string().required('Sku is required'),
                        attributePrice: Yup.string().required('Price is required'),
                        attributeSalePrice: Yup.string().required('Sale Price is required'),
                        attributeCostPerItem: Yup.string().required('Cost Per Itemis required'),
                        attributeQuantity: Yup.string().required('Quantity Option is required')
                        //couponValue: Yup.string().required('Coupon Value is required'),
                        //couponStatus: Yup.string().required('Coupon Status is required')
                    })}
                    onSubmit={handleSubmit}
                >
                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                        <form noValidate onSubmit={handleSubmit} {...others}>
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                {headContent &&
                                    headContent.map((attrow, attindex) => (
                                        <>
                                            <Grid item xs={4}>
                                                <label
                                                    htmlFor="title"
                                                    style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                                >
                                                    {attrow.attributeName}
                                                </label>
                                                <TextField
                                                    fullWidth
                                                    value={attrow.attributeValueName}
                                                    id="outlined-search-collection"
                                                    placeholder="value"
                                                    disabled={true}
                                                />
                                            </Grid>
                                        </>
                                    ))}
                            </Grid>
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                <Grid item xs={3}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributeSku && errors.attributeSku)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">SKU</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            disabled
                                            value={values.attributeSku}
                                            name="attributeSku"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            inputProps={{}}
                                        />
                                        {touched.attributeSku && errors.attributeSku && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributeSku}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>
                                <Grid item xs={3}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributePrice && errors.attributePrice)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">Price</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            value={values.attributePrice}
                                            name="attributePrice"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            inputProps={{}}
                                        />
                                        {touched.attributePrice && errors.attributePrice && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributePrice}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>
                                <Grid item xs={3}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributeSalePrice && errors.attributeSalePrice)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">Sale Price</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            value={values.attributeSalePrice}
                                            name="attributeSalePrice"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            inputProps={{}}
                                        />
                                        {touched.attributeSalePrice && errors.attributeSalePrice && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributeSalePrice}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>
                                <Grid item xs={3}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributeQuantity && errors.attributeQuantity)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">Quantity</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            value={values.attributeQuantity}
                                            name="attributeQuantity"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            disabled={true}
                                            inputProps={{}}
                                        />
                                        {touched.attributeQuantity && errors.attributeQuantity && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributeQuantity}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>
                            </Grid>
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                {/* <Grid item xs={6}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributeCostPerItem && errors.attributeCostPerItem)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">Cost per item</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            value={values.attributeCostPerItem}
                                            name="attributeCostPerItem"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            inputProps={{}}
                                        />
                                        {touched.attributeCostPerItem && errors.attributeCostPerItem && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributeCostPerItem}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>
                                <Grid item xs={6}>
                                    <FormControl
                                        fullWidth
                                        error={Boolean(touched.attributebarcode && errors.attributebarcode)}
                                        sx={{ ...theme.typography.customInput }}
                                    >
                                        <label htmlFor="outlined-adornment-email-register">Barcode (ISBN, UPC, GTIN, etc.)</label>
                                        <OutlinedInput
                                            id="outlined-adornment-email-register"
                                            notched={true}
                                            type="text"
                                            value={values.attributebarcode}
                                            name="attributebarcode"
                                            onBlur={handleBlur}
                                            onChange={handleChange}
                                            disabled={true}
                                            inputProps={{}}
                                        />
                                        {touched.attributebarcode && errors.attributebarcode && (
                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                {errors.attributebarcode}
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid> */}
                            </Grid>
                            {/* <Grid container>
                                <Grid item xs={12}>
                                    <Box sx={{ mb: 2 }}>
                                        <Card sx={{ border: '1px solid rgba(255,255,255,0.25)', p: 2 }}>
                                            <Typography sx={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '16px', fontWeight: 700 }}>
                                                Stock
                                            </Typography>
                                            <CardContent sx={cardContent}>
                                                <Grid container alignItems="center" spacing={2}>
                                                    <Grid item xs={6}>
                                                        <FormControl
                                                            fullWidth
                                                            error={Boolean(touched.attributeQuantity && errors.attributeQuantity)}
                                                            sx={{ ...theme.typography.customInput }}
                                                        >
                                                            <label htmlFor="outlined-adornment-email-register">Quantity</label>
                                                            <OutlinedInput
                                                                id="outlined-adornment-email-register"
                                                                notched={true}
                                                                type="text"
                                                                value={values.attributeQuantity}
                                                                name="attributeQuantity"
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                disabled={true}
                                                                inputProps={{}}
                                                            />
                                                            {touched.attributeQuantity && errors.attributeQuantity && (
                                                                <FormHelperText error id="standard-weight-helper-text--register">
                                                                    {errors.attributeQuantity}
                                                                </FormHelperText>
                                                            )}
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid item xs={6} sx={{ marginTop: 3 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <Checkbox
                                                                    checked={checked}
                                                                    onChange={() => setChecked(!checked)}
                                                                    name="allowCheckoutWhenOutOfStock"
                                                                    color="primary"
                                                                />
                                                            }
                                                            label={
                                                                <Typography variant="subtitle1">
                                                                    Allow Customer Checkout when this product out of stoke
                                                                </Typography>
                                                            }
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Box>
                                </Grid>
                            </Grid> */}
                            <Grid container>
                                <Grid item xs={12}>
                                    <Box>
                                        <Card sx={{ border: '1px solid rgba(255,255,255,0.25)', p: 2 }}>
                                            <Typography sx={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '16px', fontWeight: 700 }}>
                                                Shipping
                                            </Typography>
                                            <CardContent sx={cardContent}>
                                                <Grid container alignItems="center" spacing={2}>
                                                    <Grid item xs={6}>
                                                        <FormControl
                                                            fullWidth
                                                            error={Boolean(touched.attributeweight && errors.attributeweight)}
                                                            sx={{ ...theme.typography.customInput }}
                                                        >
                                                            <label htmlFor="outlined-adornment-email-register">Weight (g)</label>
                                                            <OutlinedInput
                                                                id="outlined-adornment-email-register"
                                                                notched={true}
                                                                type="text"
                                                                value={values.attributeweight}
                                                                name="attributeweight"
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                disabled={true}
                                                                inputProps={{}}
                                                            />
                                                            {touched.attributeweight && errors.attributeweight && (
                                                                <FormHelperText error id="standard-weight-helper-text--register">
                                                                    {errors.attributeweight}
                                                                </FormHelperText>
                                                            )}
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        <FormControl
                                                            fullWidth
                                                            error={Boolean(touched.attributelength && errors.attributelength)}
                                                            sx={{ ...theme.typography.customInput }}
                                                        >
                                                            <label htmlFor="outlined-adornment-email-register">Length (cm)</label>
                                                            <OutlinedInput
                                                                id="outlined-adornment-email-register"
                                                                notched={true}
                                                                type="text"
                                                                value={values.attributelength}
                                                                name="attributelength"
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                disabled={true}
                                                                inputProps={{}}
                                                            />
                                                            {touched.attributelength && errors.attributelength && (
                                                                <FormHelperText error id="standard-weight-helper-text--register">
                                                                    {errors.attributelength}
                                                                </FormHelperText>
                                                            )}
                                                        </FormControl>
                                                    </Grid>
                                                </Grid>
                                                <Grid container alignItems="center" spacing={2}>
                                                    <Grid item xs={6}>
                                                        <FormControl
                                                            fullWidth
                                                            error={Boolean(touched.attributewide && errors.attributewide)}
                                                            sx={{ ...theme.typography.customInput }}
                                                        >
                                                            <label htmlFor="outlined-adornment-email-register">Wide (cm)</label>
                                                            <OutlinedInput
                                                                id="outlined-adornment-email-register"
                                                                notched={true}
                                                                type="text"
                                                                value={values.attributewide}
                                                                name="attributewide"
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                disabled={true}
                                                                inputProps={{}}
                                                            />
                                                            {touched.attributewide && errors.attributewide && (
                                                                <FormHelperText error id="standard-weight-helper-text--register">
                                                                    {errors.attributewide}
                                                                </FormHelperText>
                                                            )}
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        <FormControl
                                                            fullWidth
                                                            error={Boolean(touched.attributeheight && errors.attributeheight)}
                                                            sx={{ ...theme.typography.customInput }}
                                                        >
                                                            <label htmlFor="outlined-adornment-email-register">Height (cm)</label>
                                                            <OutlinedInput
                                                                id="outlined-adornment-email-register"
                                                                notched={true}
                                                                type="text"
                                                                value={values.attributeheight}
                                                                name="attributeheight"
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                disabled={true}
                                                                inputProps={{}}
                                                            />
                                                            {touched.attributeheight && errors.attributeheight && (
                                                                <FormHelperText error id="standard-weight-helper-text--register">
                                                                    {errors.attributeheight}
                                                                </FormHelperText>
                                                            )}
                                                        </FormControl>
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Box>
                                </Grid>
                            </Grid>
                            <Grid container alignItems="center" sx={{ mt: 0 }} spacing={2}>
                                <Grid item xs={6}>
                                    <FormControl fullWidth error={Boolean(touched.coverImage && errors.coverImage)}>
                                        <label htmlFor="outlined-adornment-password-register">Cover Image</label>
                                        <Field name="coverImage" component={CoverImageUpload} />
                                        {touched.coverImage && errors.coverImage && (
                                            <FormHelperText error>{errors.coverImage}</FormHelperText>
                                        )}
                                        {attId.productId > 0 && values.coverImage.length == 0 && (
                                            <CoverImage>
                                                {coverImage &&
                                                    coverImage.map((preview, index) => (
                                                        <Box
                                                            position="relative"
                                                            key={index}
                                                            className="MuiBox-Container"
                                                            alignItems={'center'}
                                                        >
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
                                            </CoverImage>
                                        )}
                                    </FormControl>
                                </Grid>
                            </Grid>
                            <Box sx={{ mt: 3 }}>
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
            </Box>
        </Box>
    );
};

export default AttributeUpdateForm;
function setSuccessStatus(arg0: string) {
    throw new Error('Function not implemented.');
}

function setResponceMessage(message: any) {
    throw new Error('Function not implemented.');
}
