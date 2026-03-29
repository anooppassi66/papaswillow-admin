import React, { useEffect, useState } from 'react';
// material-ui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { styled } from '@mui/system';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useField, useFormikContext } from 'formik';

// project imports
// import useScriptRef from 'hooks/useScriptRef';
import TextField from '@mui/material/TextField';
import { Checkbox, FormControl, FormControlLabel, FormHelperText, MenuItem, Radio, Select } from '@mui/material';
import { useParams } from 'react-router';
import { getProductListData } from 'api/services';

const FormContainer = styled(Box)(() => ({
    '.MuiTypography-subtitle1': {
        fontSize: '12px',
        fontWeight: 700,
        color: '#fff'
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
        },
        '.label-head': {
            color: 'rgba(255, 255, 255, 0.75)',
            display: 'block',
            marginBottom: '6px'
        }
    }
}));

// ===========================|| User Form Submit ||=========================== //

const ProductOverview = () => {
    const [skuField, skuMeta] = useField('sku');
    const [priceField, priceMeta] = useField('price');
    const [salePriceField, salePriceMeta] = useField('salePrice');
    const [discountNameField, discountNameMeta] = useField('discountName');
    const [costPerItemField, costPerItemMeta] = useField('costPerItem');
    const [quantityField, quantityMeta] = useField('quantity');
    const [barcodeField, barcodeMeta] = useField('barcode');

    const [weightField, weightMeta] = useField('weight');
    const [lengthField, lengthMeta] = useField('length');
    const [wideField, wideMeta] = useField('wide');
    const [heightField, heightMeta] = useField('height');
    const [stockStatusField] = useField('stockStatus');
    // const [withStorehouseManagementField] = useField('withStorehouseManagement');
    const [isFeaturedField, , helpers] = useField('isFeatured');
    const [allowCheckoutWhenOutOfStockField] = useField('allowCheckoutWhenOutOfStock');
    const [taxIdField, taxIdMeta] = useField('taxId');
    const { id } = useParams();
    const { setFieldValue, values } = useFormikContext();

    const [taxData, setTaxsData] = useState([]);
    const [generateCode, setGenerateCode] = useState('');

    let code = '';
    useEffect(() => {
        const handleGenerateCode = () => {
            const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

            for (let i = 0; i < 12; i++) {
                const randomIndex = Math.floor(Math.random() * characters.length);
                code += characters[randomIndex];
            }
            setFieldValue('barcode', code);
            setGenerateCode(code);
        };
        if (id === undefined) handleGenerateCode();
    }, [id]);

    const fetchTaxs = async () => {
        try {
            const response = await getProductListData({
                parent_module: 'adminproduct',
                module: 'producttaxes'
            });
            if (response.status === 200) {
                setTaxsData(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch countries:', error);
        }
    };

    useEffect(() => {
        fetchTaxs();
    }, []);
    console.log(isFeaturedField, 'isFeaturedField');
    return (
        <FormContainer>
            <Box sx={{ mb: 2, mt: 2 }}>
                <Card>
                    <Typography>Overview</Typography>
                    <CardContent>
                        <Grid container spacing={2} sx={{ marginBottom: 2 }}>
                            <Grid item xs={4} sx={{ display: id === '' || id === undefined ? 'none' : 'block' }}>
                                <FormControl fullWidth error={Boolean(skuMeta.touched && skuMeta.error)}>
                                    <label htmlFor="title" className="label-head">
                                        SKU
                                    </label>
                                    <TextField
                                        {...skuField}
                                        fullWidth
                                        error={Boolean(skuMeta.touched && skuMeta.error)}
                                        id="outlined-search-collection"
                                        placeholder="SKU"
                                        disabled={true}
                                    />
                                    {skuMeta.touched && skuMeta.error ? <FormHelperText>{skuMeta.error}</FormHelperText> : null}
                                </FormControl>
                            </Grid>
                            <Grid item xs={4}>
                                <FormControl fullWidth error={Boolean(priceMeta.touched && priceMeta.error)}>
                                    <label htmlFor="title" className="label-head">
                                        Purchased Price
                                    </label>
                                    <TextField
                                        {...priceField}
                                        error={Boolean(priceMeta.touched && priceMeta.error)}
                                        fullWidth
                                        id="outlined-search-collection"
                                        placeholder="Purchased Price"
                                    />
                                    {priceMeta.touched && priceMeta.error ? <FormHelperText>{priceMeta.error}</FormHelperText> : null}
                                </FormControl>
                            </Grid>
                            <Grid item xs={4}>
                                <FormControl fullWidth error={Boolean(salePriceMeta.touched && salePriceMeta.error)}>
                                    <label htmlFor="title" className="label-head">
                                        Offer Price
                                    </label>
                                    <TextField
                                        {...salePriceField}
                                        error={Boolean(salePriceMeta.touched && salePriceMeta.error)}
                                        fullWidth
                                        id="outlined-search-collection"
                                        placeholder="Offer Price"
                                    />
                                    {salePriceMeta.touched && salePriceMeta.error ? (
                                        <FormHelperText>{salePriceMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>

                            <Grid item xs={4}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...isFeaturedField} // Spread the field props
                                            checked={!!isFeaturedField.value} // Ensure boolean
                                            color="primary"
                                            value={1}
                                            onChange={(e) => helpers.setValue(e.target.checked)} // Update Formik state
                                        />
                                    }
                                    label={<Typography variant="subtitle1">Is Featured</Typography>}
                                />
                            </Grid>
                        </Grid>
                        <Grid container sx={{ marginBottom: 1 }} spacing={2}>
                            {/* <Grid item xs={4}>
                                <label htmlFor="title" className="label-head">
                                    Cost per item
                                </label>
                                <TextField {...costPerItemField} fullWidth id="outlined-search-collection" placeholder="Cost per item" />
                                {costPerItemMeta.touched && costPerItemMeta.error ? (
                                    <FormHelperText>{costPerItemMeta.error}</FormHelperText>
                                ) : null}
                            </Grid>
                            <Grid item xs={4}>
                                <label htmlFor="title" className="label-head">
                                    Barcode (ISBN, UPC, GTIN, etc.)
                                </label>
                                <TextField
                                    {...barcodeField}
                                    fullWidth
                                    id="outlined-search-collection"
                                    value={values.barcode}
                                    disabled={true}
                                    placeholder="Barcode"
                                />
                                {barcodeMeta.touched && barcodeMeta.error ? <FormHelperText>{barcodeMeta.error}</FormHelperText> : null}
                            </Grid> */}
                            <Grid item xs={4}>
                                <label htmlFor="title" className="label-head">
                                    Tax
                                </label>
                                <Select
                                    labelId="country-label"
                                    {...taxIdField}
                                    fullWidth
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
                                    {taxData &&
                                        taxData.map((tax: any) => (
                                            <MenuItem key={tax.id} value={tax.id}>
                                                {tax.title}
                                            </MenuItem>
                                        ))}
                                </Select>
                                {taxIdMeta.touched && taxIdMeta.error ? <FormHelperText>{taxIdMeta.error}</FormHelperText> : null}
                            </Grid>
                            <Grid item xs={4}>
                                <FormControl fullWidth error={Boolean(discountNameMeta.touched && discountNameMeta.error)}>
                                    <label htmlFor="title" className="label-head">
                                        Discount Tag
                                    </label>
                                    <TextField
                                        {...discountNameField}
                                        error={Boolean(discountNameMeta.touched && discountNameMeta.error)}
                                        fullWidth
                                        id="outlined-search-collection"
                                        placeholder="Discount Tag"
                                    />
                                    {discountNameMeta.touched && discountNameMeta.error ? (
                                        <FormHelperText>{discountNameMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>
                            <Grid item xs={4}>
                                <FormControl fullWidth error={Boolean(quantityMeta.touched && quantityMeta.error)}>
                                    <label htmlFor="quantity" className="label-head">
                                        Quantity(From stock inventory)
                                    </label>
                                    <TextField
                                        {...quantityField}
                                        fullWidth
                                        error={Boolean(quantityMeta.touched && quantityMeta.error)}
                                        id="outlined-quantity"
                                        placeholder="Quantity"
                                        disabled={true}
                                    />
                                    {quantityMeta.touched && quantityMeta.error ? (
                                        <FormHelperText>{quantityMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>
                        </Grid>
                        {/* <Grid container sx={{ marginBottom: 1 }}>
                            <Grid item xs={12}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...withStorehouseManagementField}
                                            checked={withStorehouseManagementField.value}
                                            // onChange={}
                                            color="primary"
                                            value={true}
                                        />
                                    }
                                    label={<Typography variant="subtitle1">With Storehouse management</Typography>}
                                />
                            </Grid>
                        </Grid> */}
                        {/* <Grid container sx={{ display: withStorehouseManagementField.value ? 'none' : 'block' }}>
                            <Grid item xs={12}>
                                <Box sx={{ mb: 2 }}>
                                    <Card>
                                        <Typography>Stock</Typography>
                                        <CardContent>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                {...stockStatusField}
                                                                // onChange={(e) => {
                                                                //     const selectedState = e.target.value;
                                                                //     stockStatusField.value = selectedState;
                                                                //     //setFieldValue('stockStatus', selectedState);
                                                                //     // handleChangeState(selectedState);
                                                                // }}
                                                                value="instock"
                                                                name="stockStatus"
                                                                checked={stockStatusField.value === 'instock'}
                                                                inputProps={{ 'aria-label': 'default' }}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">In Stock</Typography>}
                                                    />
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                {...stockStatusField}
                                                                checked={stockStatusField.value === 'outofstoke'}
                                                                // onChange={(e) => {
                                                                //     const selectedState = e.target.value;
                                                                //     stockStatusField.value = selectedState;
                                                                //     //setFieldValue('stockStatus', selectedState);
                                                                //     // handleChangeState(selectedState);
                                                                // }}
                                                                value="outofstoke"
                                                                name={`stockStatus`}
                                                                inputProps={{ 'aria-label': 'default' }}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Out Of Stock</Typography>}
                                                    />
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                {...stockStatusField}
                                                                checked={stockStatusField.value === 'onbackorder'}
                                                                // onChange={(e) => {
                                                                //     const selectedState = e.target.value;
                                                                //     stockStatusField.value = selectedState;
                                                                //     // setFieldValue('stockStatus', selectedState);
                                                                //     // handleChangeState(selectedState);
                                                                // }}
                                                                value="onbackorder"
                                                                name={`stockStatus`}
                                                                inputProps={{ 'aria-label': 'default' }}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">On Backorder</Typography>}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Box>
                            </Grid>
                        </Grid> */}
                        {/* <Grid container sx={{ display: !withStorehouseManagementField.value ? 'none' : 'block' }}>
                            <Grid item xs={12}></Grid>
                        </Grid> */}
                        <Grid container>
                            <Grid item xs={12}>
                                <Box>
                                    <Card>
                                        <Typography>Product Specfication</Typography>
                                        <CardContent>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(weightMeta.touched && weightMeta.error)}>
                                                        <label htmlFor="title" className="label-head">
                                                            Weight (g)
                                                        </label>
                                                        <TextField
                                                            {...weightField}
                                                            fullWidth
                                                            error={Boolean(weightMeta.touched && weightMeta.error)}
                                                            id="outlined-search-collection"
                                                            placeholder="Weight"
                                                        />
                                                        {weightMeta.touched && weightMeta.error ? (
                                                            <FormHelperText>{weightMeta.error}</FormHelperText>
                                                        ) : null}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(lengthMeta.touched && lengthMeta.error)}>
                                                        <label htmlFor="title" className="label-head">
                                                            Length (cm)
                                                        </label>
                                                        <TextField
                                                            {...lengthField}
                                                            fullWidth
                                                            error={Boolean(lengthMeta.touched && lengthMeta.error)}
                                                            id="outlined-search-collection"
                                                            placeholder="Length"
                                                        />
                                                        {lengthMeta.touched && lengthMeta.error ? (
                                                            <FormHelperText>{lengthMeta.error}</FormHelperText>
                                                        ) : null}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(wideMeta.touched && wideMeta.error)}>
                                                        <label htmlFor="title" className="label-head">
                                                            Wide (cm)
                                                        </label>
                                                        <TextField
                                                            {...wideField}
                                                            fullWidth
                                                            error={Boolean(wideMeta.touched && wideMeta.error)}
                                                            id="outlined-search-collection"
                                                            placeholder="Wide"
                                                        />
                                                        {wideMeta.touched && wideMeta.error ? (
                                                            <FormHelperText>{wideMeta.error}</FormHelperText>
                                                        ) : null}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <label htmlFor="title" className="label-head">
                                                        Height (cm)
                                                    </label>
                                                    <TextField
                                                        {...heightField}
                                                        fullWidth
                                                        id="outlined-search-collection"
                                                        placeholder="Height"
                                                    />
                                                    {heightMeta.touched && heightMeta.error ? (
                                                        <FormHelperText>{heightMeta.error}</FormHelperText>
                                                    ) : null}
                                                </Grid>
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
        </FormContainer>
    );
};

export default ProductOverview;
