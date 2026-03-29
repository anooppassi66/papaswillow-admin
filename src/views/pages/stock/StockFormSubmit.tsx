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
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import { Alert, AlertColor } from '@mui/material';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { MenuItem, Radio, Select } from '@mui/material';
import { getProductsAdd, getProductEdit, getProductListData, fetchProducts } from 'api/services';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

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

interface FormValues {
    id: any;
    financialYear: string;
    productId: number;
    openingstock: number;
    stock: number | string; // Adjusted to handle different types
    status: string;
    stockDate: Date | null;
    storeId: number;
    stockType: string;
}

interface Product {
    name: string;
}

interface ResponseData {
    product: Product;
    storeId: number;
}

interface Store {
    id: number;
    storeName: string;
}

interface FinancialYear {
    id: number;
    financialYear: string;
}
interface StockDetail {
    stockRecordId: number;
    received: number;
    issued: number;
    returned: number;
    status: string;
    receivedDate?: string;
    issuedDate?: string;
    returnedDate?: string;
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface StockFormSubmitProps {
    stockDetails: StockDetail[];
    responseData: ResponseData;
}

const StockFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();

    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [products, setProducts] = useState([]);
    const [store, setStore] = useState<Store[]>([]);

    const [financialYear, setFinancialYear] = useState<FinancialYear[]>([]);
    const [stockDetails, setStockDetails] = useState([]);
    const [pageTitel, setPageTitle] = useState('Add');

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(values);

        try {
            const response = await getProductsAdd({ module: 'stock', values });
            console.log(response.data);

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/stock');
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
        productId: 0,
        openingstock: 0,
        stock: 0,
        financialYear: '',
        status: '',
        stockDate: null,
        storeId: 0,
        stockType: ''
    });

    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getProductEdit({ module: 'stock', id: parseInt(id) });
            console.log(response);

            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    productId: response.data.productId,
                    openingstock: response.data.openingstock,
                    stock:
                        response.data.issued > 0
                            ? response.data.issued
                            : response.data.returned > 0
                              ? response.data.returned
                              : response.data.received > 0
                                ? response.data.received
                                : '',
                    financialYear: response.data.financialYear,
                    status: response.data.status,
                    stockDate: new Date(response.data.createdAt),
                    storeId: response.data.storeId,
                    stockType:
                        response.data.issued > 0
                            ? 'issued'
                            : response.data.returned > 0
                              ? 'returned'
                              : response.data.received > 0
                                ? 'received'
                                : ''
                });
                setStockDetails(response.data.stockDetails);
            } else {
                setSuccessStatus('error');
            }
        } catch (err: any) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (id !== undefined) {
            handleGetById();
        }
    }, [id, products, store]);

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

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/stock">Stock</Link>/ {pageTitel} Stock
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Stock</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Stock Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        status: Yup.string().required('Status is required'),
                                        stockType: Yup.string().required('Stock Type is required')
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
                                                        <label htmlFor="financialYear-label">Financial Year</label>
                                                        <Select
                                                            labelId="financialYear-label"
                                                            name="financialYear"
                                                            value={values.financialYear}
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
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.financialYear}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.stockDate && errors.stockDate)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Stock Date</label>
                                                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                            <DatePicker
                                                                format="dd/MM/yyyy"
                                                                slotProps={{ textField: { fullWidth: true } }}
                                                                value={values.stockDate}
                                                                onChange={(newValue: Date | null) => {
                                                                    setFieldValue('stockDate', newValue);
                                                                }}
                                                            />
                                                        </LocalizationProvider>
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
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
                                                            {products.map((product: any) => (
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
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeId && errors.storeId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="storeId">Store</label>
                                                        <Select
                                                            id="storeId"
                                                            name="storeId"
                                                            value={values.storeId}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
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
                                                            {store.map((storeItem) => (
                                                                <MenuItem key={storeItem.id} value={storeItem.id}>
                                                                    {storeItem.storeName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.storeId && errors.storeId && (
                                                            <FormHelperText error>{errors.storeId}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.openingstock && errors.openingstock)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Open Stock</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.openingstock}
                                                            name="openingstock"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.openingstock && errors.openingstock && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.openingstock}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.stock && errors.stock)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Stock</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.stock}
                                                            name="stock"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.stock && errors.stock && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.stock}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4} sx={{ mt: 4 }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                value="received"
                                                                name="stockType"
                                                                checked={values.stockType === 'received'}
                                                                onChange={handleChange}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Received</Typography>}
                                                    />
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                value="issued"
                                                                name="stockType"
                                                                checked={values.stockType === 'issued'}
                                                                onChange={handleChange}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Issued</Typography>}
                                                    />
                                                    <FormControlLabel
                                                        control={
                                                            <Radio
                                                                value="returned"
                                                                name="stockType"
                                                                checked={values.stockType === 'returned'}
                                                                onChange={handleChange}
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Returned</Typography>}
                                                    />
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.status && errors.status)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="status-label">Status</label>
                                                        <Select
                                                            labelId="status-label"
                                                            name="status"
                                                            value={values.status}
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
                                                        {touched.status && errors.status && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.status}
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
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Typography variant="h6">Stock Details</Typography>
                        <TableContainer component={Paper} style={{ maxHeight: 500 }}>
                            <Table stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Stock Record ID</TableCell>
                                        <TableCell>Received</TableCell>
                                        <TableCell>Issued</TableCell>
                                        <TableCell>Returned</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Received Date</TableCell>
                                        <TableCell>Issued Date</TableCell>
                                        <TableCell>Returned Date</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {stockDetails.map((detail: any) => (
                                        <TableRow key={detail.stockRecordId}>
                                            <TableCell>{detail.stockRecordId}</TableCell>
                                            <TableCell>{detail.received}</TableCell>
                                            <TableCell>{detail.issued}</TableCell>
                                            <TableCell>{detail.returned}</TableCell>
                                            <TableCell>{detail.status}</TableCell>
                                            <TableCell>
                                                {detail.receivedDate ? new Date(detail.receivedDate).toLocaleDateString() : 'N/A'}
                                            </TableCell>
                                            <TableCell>
                                                {detail.issuedDate ? new Date(detail.issuedDate).toLocaleDateString() : 'N/A'}
                                            </TableCell>
                                            <TableCell>
                                                {detail.returnedDate ? new Date(detail.returnedDate).toLocaleDateString() : 'N/A'}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>
            </Grid>
        </FormContainer>
    );
};

export default StockFormSubmit;
