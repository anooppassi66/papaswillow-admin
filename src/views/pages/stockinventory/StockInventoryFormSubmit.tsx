import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useNavigate } from 'react-router-dom';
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
import { Alert, AlertColor, Autocomplete, Checkbox, FormControlLabel, Stack, TextField } from '@mui/material';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { MenuItem, Select } from '@mui/material';
import { getProductsAddInventory, getProductEdit, getProductListData, fetchProducts } from 'api/services';
import { IconPlus, IconTrashX } from '@tabler/icons-react';
import { set } from 'date-fns';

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
            padding: '10px 16px'
            //borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
    },
    '.restbtn': {
        background: '#f8d7da',
        color: '#721c24',
        border: '1px solid #f5c6cb',
        ':hover': { background: '#e25562', color: '#721c24', border: '1px solid #e25562' }
    },
    '.addinventoryview': {
        '.addinventory': {
            background: '#3cd2a5',
            color: '#000',
            marginTop: '30px',
            border: '1px solid #3cd2a5',
            padding: ' 5px 8px 5px 22px'
        },
        svg: {
            width: '20px',
            height: '20px',
            position: ' absolute',
            zIndex: '9',
            strokeWidth: '3px',
            top: '1px',
            left: '4px',
            color: '#3cd2a5'
        }
    },

    '.removeinventoryview': {
        '.addinventory': {
            background: 'none',
            color: '#fff',
            marginTop: '30px',
            border: '0px solid #3cd2a5',
            padding: ' 8px 8px 8px 22px'
        },
        svg: {
            width: '22px',
            height: '22px',
            //position: ' absolute',
            zIndex: '9',
            strokeWidth: '1.5px',
            top: '42px',
            left: '4px',
            color: '#f5c6cb'
        }
    }
}));

interface FormValues {
    id: any;
    financialYear: string;
    invoiceDate: Date | null;
    invoiceNumber: string;
    invoiceAmount: number;
    customCharges: number;
    shippingCharges: number;
    otherCharges: number;
    productDetails: any[];
    storeId: number;
    vendorName: string;
}

interface FinancialYear {
    id: number;
    financialYear: string;
}

interface StockRow {
    productId: string;
    pamount?: string;
    productVariation: string;
    quantity: string;
    amount: string;
    variationData: any[];
    attributePrice: any;
    attributeSalePrice: any;
    variationName: string;
    allowed: string;
}

interface Store {
    id: number;
    storeName: string;
}

const StockInventoryFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [products, setProducts] = useState([]);

    const [showRecal, setRecal] = useState(false);
    const [shipping, setShipping] = useState(0);
    const [othersAmount, setOthersAmount] = useState(0);
    const [custom, setCustom] = useState(0);

    const [financialYear, setFinancialYear] = useState<FinancialYear[]>([]);
    const [store, setStore] = useState<Store[]>([]);
    const [rows, setRows] = useState<StockRow[]>([
        {
            productId: '',
            productVariation: '',
            quantity: '',
            amount: '',
            pamount: '',
            variationData: [],
            attributePrice: '',
            attributeSalePrice: '',
            variationName: '',
            allowed: 'applicable'
        }
    ]);
    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                productId: '',
                productVariation: '',
                quantity: '',
                amount: '',
                pamount: '',
                variationData: [],
                attributePrice: '',
                attributeSalePrice: '',
                variationName: '',
                allowed: 'applicable'
            }
        ]);
        setRecal(true);
    };
    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, rowIndex) => rowIndex !== index);
        setRows(updatedRows);
        setRecal(true);
    };

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        values.productDetails = rows;
        console.log(values);
        console.log(rows);

        try {
            const response = await getProductsAddInventory({ module: 'stock', values });
            console.log(response.data);

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/stockinventory');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err: any) {
            console.error(err);
        }

        actions.setSubmitting(false);
    };

    const [initialValues, setInitialValues] = useState<FormValues>({
        id: '',
        financialYear: '',
        invoiceDate: new Date(),
        invoiceNumber: '',
        invoiceAmount: 0,
        customCharges: 0,
        shippingCharges: 0,
        otherCharges: 0,
        productDetails: [],
        storeId: 1,
        vendorName: ''
    });

    useEffect(() => {
        setRecal(!!(othersAmount || shipping || custom));
    }, [othersAmount, shipping, custom]);

    useEffect(() => {
        const fetchProductsData = async () => {
            try {
                const response = await fetchProducts({ module: 'products' });

                if (response.data.length > 0) {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        };
        fetchProductsData();
    }, []);

    useEffect(() => {
        const fetchFinancialYear = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'financialyear'
                });
                console.log(response.data.data);
                if (response.data.data.length > 0) {
                    setFinancialYear(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch Financial Year:', error);
            }
        };
        fetchFinancialYear();
    }, []);

    useEffect(() => {
        const fetchStore = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'store'
                });
                if (response.data.data.length > 0) {
                    setStore(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch stores:', error);
            }
        };
        fetchStore();
    }, []);

    // Function to recalculate total for all rows
    const recalculateTotals = (values: any) => {
        const totalCharges =
            parseFloat(values.shippingCharges ?? 0) + parseFloat(values.otherCharges ?? 0) + parseFloat(values.customCharges ?? 0);
        const applicableRows = rows.filter((r: any) => r.allowed === 'applicable' && r.pamount > 0);
        const numberOfProducts = applicableRows.length;

        // Initialize chargesPerProduct array based on the number of applicable products
        const chargesPerProduct = new Array(numberOfProducts).fill(0);

        // Calculate equal distribution for all products
        const baseCharge = numberOfProducts > 0 ? Math.floor(totalCharges / numberOfProducts) : 0; // Floor value for base charge

        for (let i = 0; i < numberOfProducts; i++) {
            chargesPerProduct[i] = baseCharge; // Assign base charge
        }

        // Add the remaining amount to the last applicable product
        if (numberOfProducts > 0) {
            const remainder = totalCharges - baseCharge * numberOfProducts;
            chargesPerProduct[numberOfProducts - 1] += remainder; // Add remainder to the last product
        }

        let index = 0; // Track the index for chargesPerProduct
        const updatedRows = rows.map((row: any) => {
            let updatedTotalPrice = row.pamount;
            if (row.allowed === 'applicable' && row.pamount > 0) {
                updatedTotalPrice = (parseFloat(row.pamount) + chargesPerProduct[index]).toFixed(2);
                index++; // Move to the next charge
            }

            return { ...row, amount: updatedTotalPrice };
        });
        setRecal(false);
        setRows(updatedRows);
    };

    const handleInputChange = (index: number, event: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const { name, value } = event.target;
        const updatedRows = rows.map((row, rowIndex) => (rowIndex === index ? { ...row, [name as string]: value } : row));
        console.log(updatedRows[index].productId);
        if (name === 'productVariation') {
            const variationName = updatedRows[index].variationData.find((item) => item.id === updatedRows[index].productVariation);
            updatedRows[index].variationName = variationName.name;
        }
        rows[index].productId = updatedRows[index].productId;
        if (name === 'productId') getProductVariations(updatedRows[index].productId, index);
        // console.log(updatedRows[index]);
        // debugger;
        if (name === 'pamount' || name === 'allowed') setRecal(true);
        setRows(updatedRows);
    };

    const getProductVariations = async (productId: string, index: number) => {
        try {
            const response = await getProductEdit({ module: 'products', id: parseInt(productId) });

            // Create a copy of the rows array to ensure immutability
            const updatedRows = [...rows];

            // Ensure the `variationData` array exists for the specific row
            //if (!updatedRows[index].variationData) {
            updatedRows[index].variationData = [];
            updatedRows[index].productVariation = '';
            // }

            // Loop through attributesData and construct `cttributeName` for each
            response.data.attributesData.forEach((val: { attributeContent: string; id: number }, key: any) => {
                const attributeContent = JSON.parse(val.attributeContent); // Parse the JSON string

                // Map over the parsed attribute content and join the `attributeValueName`
                const attName = attributeContent.map((item: any) => item.attributeValueName).join('-');

                // Push the variation data to the `variationData` array
                updatedRows[index].variationData.push({ id: val.id, name: attName });
            });

            // Update the state with the new rows array
            setRows(updatedRows);
            console.log('Updated Rows:', updatedRows);
        } catch (error) {
            console.error('Failed to fetch product variants:', error);
        }
    };

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/stockinventory">Back to list</Link>/ Add Stock Inventory
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">Add Stock Inventory</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography sx={{ borderBottom: '1px solid rgba(255,255,255,0.25)' }}>Stock Inventory Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        financialYear: Yup.string().required('Financial Year is required'),
                                        invoiceNumber: Yup.string().required('Invoice Number is required'),
                                        invoiceAmount: Yup.number()
                                            .notOneOf([0], 'Invoice Amount cannot be zero')
                                            .required('Invoice Amount is required'),
                                        storeId: Yup.number().required('Store is required'),
                                        vendorName: Yup.string().required('Vendor Name is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.financialYear && errors.financialYear)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="productId">Financial Year</label>
                                                        <Select
                                                            id="productId"
                                                            name="financialYear"
                                                            value={values.financialYear}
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
                                                            {financialYear.length > 0 ? (
                                                                financialYear.map((year) => (
                                                                    <MenuItem key={year.id} value={year.financialYear}>
                                                                        {year.financialYear}
                                                                    </MenuItem>
                                                                ))
                                                            ) : (
                                                                <MenuItem disabled>No financial years available</MenuItem>
                                                            )}
                                                        </Select>
                                                        {touched.financialYear && errors.financialYear && (
                                                            <FormHelperText error>{errors.financialYear}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.invoiceDate && errors.invoiceDate)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Invoice Date</label>
                                                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                            <DatePicker
                                                                format="dd/MM/yyyy"
                                                                slotProps={{ textField: { fullWidth: true } }}
                                                                value={values.invoiceDate}
                                                                onChange={(newValue: Date | null) => {
                                                                    setFieldValue('invoiceDate', newValue);
                                                                }}
                                                            />
                                                        </LocalizationProvider>
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.invoiceNumber && errors.invoiceNumber)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Invoice Number</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.invoiceNumber}
                                                            name="invoiceNumber"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.invoiceNumber && errors.invoiceNumber && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.invoiceNumber}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.invoiceAmount && errors.invoiceAmount)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Invoice Amt</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.invoiceAmount}
                                                            name="invoiceAmount"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.invoiceAmount && errors.invoiceAmount && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.invoiceAmount}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.customCharges && errors.customCharges)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Custom Charges</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.customCharges}
                                                            name="customCharges"
                                                            onBlur={handleBlur}
                                                            // onChange={handleChange}
                                                            onChange={(e) => {
                                                                handleChange(e);

                                                                setCustom(parseFloat(e.target.value)); // Call the additional function here
                                                            }}
                                                            inputProps={{}}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.shippingCharges && errors.shippingCharges)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Shipping Charges</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.shippingCharges}
                                                            name="shippingCharges"
                                                            onBlur={handleBlur}
                                                            // onChange={handleChange}
                                                            onChange={(e) => {
                                                                handleChange(e);

                                                                setShipping(parseFloat(e.target.value)); // Call the additional function here
                                                            }}
                                                            inputProps={{}}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.otherCharges && errors.otherCharges)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Other Charges</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.otherCharges}
                                                            name="otherCharges"
                                                            onBlur={handleBlur}
                                                            //onChange={handleChange}
                                                            onChange={(e) => {
                                                                handleChange(e);

                                                                setOthersAmount(parseFloat(e.target.value)); // Call the additional function here
                                                            }}
                                                            inputProps={{}}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.vendorName && errors.vendorName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Vendor Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.vendorName}
                                                            name="vendorName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.vendorName && errors.vendorName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.vendorName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid
                                                    item
                                                    xs={3}
                                                    className="addinventoryview"
                                                    sx={{ display: 'flex', justifyContent: 'flex-start', position: 'relative' }}
                                                >
                                                    <Stack
                                                        sx={{
                                                            position: 'absolute',
                                                            width: '68px',
                                                            display: 'flex',
                                                            justifyContent: 'flex-end',
                                                            top: '60px',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        <AnimateButton>
                                                            <Link
                                                                className="addinventory"
                                                                disabled={isSubmitting}
                                                                size="small"
                                                                type="submit"
                                                                onClick={() => handleAddRow()}
                                                                sx={{
                                                                    width: '100px !important',
                                                                    display: 'flex',
                                                                    marginTop: '-7px !important'
                                                                }}
                                                            >
                                                                Add Stock
                                                            </Link>
                                                        </AnimateButton>
                                                    </Stack>
                                                </Grid>
                                            </Grid>
                                            {rows.map((row, index) => (
                                                <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2} key={index}>
                                                    <Grid item xs={2}>
                                                        {/* <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="productId">Product</label>
                                                            <Select
                                                                id="productId"
                                                                name="productId"
                                                                value={row.productId}
                                                                onChange={(event) => handleInputChange(index, event)}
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
                                                                {products.map((product: any) => (
                                                                    <MenuItem key={product.id} value={product.id}>
                                                                        {product.name}
                                                                    </MenuItem>
                                                                ))}
                                                            </Select>
                                                        </FormControl> */}
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="productId">Product</label>
                                                            <Autocomplete
                                                                id="productId"
                                                                options={products || []}
                                                                getOptionLabel={(option) => option.name || 'No Products'}
                                                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                                                value={
                                                                    row.productId
                                                                        ? products.find((product: any) => product.id === row.productId) ||
                                                                          null
                                                                        : null
                                                                }
                                                                onChange={(event, newValue) =>
                                                                    handleInputChange(index, {
                                                                        target: { name: 'productId', value: newValue?.id || '' }
                                                                    })
                                                                }
                                                                renderInput={(params) => (
                                                                    <TextField
                                                                        {...params}
                                                                        variant="outlined"
                                                                        placeholder="Search Products..."
                                                                        sx={{
                                                                            input: { color: 'rgba(255,255,255,0.5)' },
                                                                            '& .MuiOutlinedInput-root': {
                                                                                '& fieldset': {
                                                                                    borderColor: 'rgba(255,255,255,0.5)'
                                                                                }
                                                                            }
                                                                        }}
                                                                    />
                                                                )}
                                                                sx={{
                                                                    '& .MuiAutocomplete-popupIndicator': { color: 'rgba(255,255,255,0.5)' },
                                                                    '& .MuiAutocomplete-clearIndicator': { color: 'rgba(255,255,255,0.5)' },
                                                                    '& .MuiAutocomplete-listbox': {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }}
                                                            />
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid item xs={2}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="productVariation">Product Variants</label>
                                                            <Select
                                                                id="productVariation"
                                                                name="productVariation"
                                                                value={row.productVariation || 0}
                                                                onChange={(event) => handleInputChange(index, event)}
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
                                                                {row.variationData && row.variationData.length > 0 ? (
                                                                    row.variationData.map((variation: any) => (
                                                                        <MenuItem key={variation.id} value={variation.id}>
                                                                            {variation.name}
                                                                        </MenuItem>
                                                                    ))
                                                                ) : (
                                                                    <MenuItem key="no-variants" value={0}>
                                                                        No Variants
                                                                    </MenuItem>
                                                                )}
                                                            </Select>
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item xs={1}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="quantity">Quantity</label>
                                                            <OutlinedInput
                                                                id="quantity"
                                                                type="text"
                                                                value={row.quantity}
                                                                name="quantity"
                                                                onChange={(event) => handleInputChange(index, event)}
                                                            />
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item xs={1}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="amount">Price</label>
                                                            <OutlinedInput
                                                                id="pamount"
                                                                type="text"
                                                                value={row.pamount}
                                                                name="pamount"
                                                                onChange={(event) => handleInputChange(index, event)}
                                                            />
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item sx={{ width: '130px' }}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="amount">Purchase Price</label>
                                                            <OutlinedInput
                                                                id="amount"
                                                                type="text"
                                                                value={row.amount}
                                                                name="amount"
                                                                onChange={(event) => handleInputChange(index, event)}
                                                            />
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item xs={1} sx={{}}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="quantity">Sale Price</label>
                                                            <OutlinedInput
                                                                id="attributePrice"
                                                                type="text"
                                                                value={row.attributePrice}
                                                                name="attributePrice"
                                                                onChange={(event) => handleInputChange(index, event)}
                                                            />
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item xs={1}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="quantity">Offer Price</label>
                                                            <OutlinedInput
                                                                id="attributeSalePrice"
                                                                type="text"
                                                                value={row.attributeSalePrice}
                                                                name="attributeSalePrice"
                                                                onChange={(event) => handleInputChange(index, event)}
                                                            />
                                                        </FormControl>
                                                    </Grid>

                                                    <Grid item xs={2}>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <label htmlFor="productId">Charges Applicable</label>

                                                            <Select
                                                                id="allowed"
                                                                name="allowed"
                                                                value={row.allowed}
                                                                onChange={(event) => handleInputChange(index, event)}
                                                                MenuProps={{
                                                                    PaperProps: {
                                                                        sx: {
                                                                            backgroundColor: '#1e2936',
                                                                            color: 'rgba(255,255,255,0.5)'
                                                                        }
                                                                    }
                                                                }}
                                                            >
                                                                <MenuItem key="1" value="applicable">
                                                                    Applicable
                                                                </MenuItem>
                                                                <MenuItem key="2" value="non-applicable">
                                                                    Non Applicable
                                                                </MenuItem>
                                                            </Select>
                                                        </FormControl>
                                                    </Grid>
                                                    <Grid item className="removeinventoryview" sx={{ position: 'relative', width: '40px' }}>
                                                        <Stack
                                                            sx={{
                                                                position: 'absolute',
                                                                top: '53px',
                                                                cursor: 'pointer',
                                                                left: '0px',
                                                                display: rows.length === 1 ? 'none' : 'block'
                                                            }}
                                                        >
                                                            <AnimateButton>
                                                                <Link
                                                                    className="addinventory"
                                                                    disabled={isSubmitting}
                                                                    size="small"
                                                                    type="submit"
                                                                    onClick={() => handleRemoveRow(index)}
                                                                >
                                                                    <IconTrashX />
                                                                </Link>
                                                            </AnimateButton>
                                                        </Stack>
                                                    </Grid>
                                                </Grid>
                                            ))}
                                            <Grid sx={{ display: 'flex', flexDirection: 'row', gap: '30px' }}>
                                                <Box sx={{ mt: 2, width: '100%' }}>
                                                    <AnimateButton>
                                                        {!showRecal && (
                                                            <Button
                                                                disabled={isSubmitting}
                                                                fullWidth
                                                                size="large"
                                                                type="submit"
                                                                variant="contained"
                                                                color="primary"
                                                            >
                                                                Submit
                                                            </Button>
                                                        )}
                                                        {showRecal && (
                                                            <Button
                                                                fullWidth
                                                                size="large"
                                                                type="button"
                                                                variant="contained"
                                                                color="primary"
                                                                onClick={() => recalculateTotals(values)}
                                                            >
                                                                Re-Calculate Charges
                                                            </Button>
                                                        )}
                                                    </AnimateButton>
                                                </Box>
                                            </Grid>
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

export default StockInventoryFormSubmit;
