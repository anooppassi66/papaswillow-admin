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
import Typography from '@mui/material/Typography';
import {
    Alert,
    AlertColor,
    OutlinedInput,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from '@mui/material';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { MenuItem, Select } from '@mui/material';
import { getProductEdit, getProductListData, getProductsAddInventory } from 'api/services';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format } from 'date-fns';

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
    }
}));

interface FormValues {
    id: number;
    financialYear: string;
    invoiceDate: Date | null;
    invoiceNumber: string;
    inventoryAmount: number;
    customCharges: number;
    shippingCharges: number;
    otherCharges: number;
    partialAmount: number;
    inrAmount: number;
    usdAmount: number;
    status: string;
    inventoryId: number;
}

interface InventoryI {
    id: number;
    inventoryId: number;
    partialAmount: number;
    usdAmount: number;
    inrAmount: number;
    invoiceDate: Date | null;
}

const InventoryFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [pendingInventory, setPendingInventory] = useState<FormValues[]>([]);
    const [inventoryDetails, setInventoryDetails] = useState<InventoryI[]>([]);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getProductsAddInventory({ module: 'inventory', values });
            console.log(response.data);

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                handleGetById(response.data.inventoryId);
                setTimeout(() => {
                    setSuccessStatus('');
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

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [initialValues, setInitialValues] = useState<FormValues>({
        id: 0,
        financialYear: '',
        invoiceDate: new Date(),
        invoiceNumber: '',
        inventoryAmount: 0,
        customCharges: 0,
        shippingCharges: 0,
        otherCharges: 0,
        status: '',
        inventoryId: 0,
        partialAmount: 0,
        inrAmount: 0,
        usdAmount: 0
    });

    const handleGetById = async (id: string | number) => {
        try {
            const response = await getProductEdit({ module: 'listinventory', id: id ?? '' });
            if (response.status === 200) {
                if (response.data.inventoryDetails.length > 0) {
                    setInventoryDetails(response.data.inventoryDetails);
                }
                setInitialValues({
                    id: response.data.id,
                    financialYear: response.data.financialYear,
                    invoiceDate: new Date(),
                    invoiceNumber: response.data.invoiceNumber,
                    inventoryAmount: response.data.inventoryAmount,
                    customCharges: response.data.customCharges,
                    shippingCharges: response.data.shippingCharges,
                    otherCharges: response.data.otherCharges,
                    status: response.data.status,
                    inventoryId: response.data.id,
                    partialAmount: 0,
                    inrAmount: 0,
                    usdAmount: 0
                });
            }
        } catch (err: any) {
            console.error(err);
        }
    };

    useEffect(() => {
        const PendingInventory = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'inventory/pending'
                });
                if (response.data.data.length > 0) {
                    setPendingInventory(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch Financial Year:', error);
            }
        };
        PendingInventory();
    }, []);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/inventoryAdd">Invoice</Link>/ Update Invoice
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography sx={{ borderBottom: '1px solid rgba(255,255,255,0.25)' }}>Update Invoice</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        inventoryId: Yup.number().notOneOf([0], 'Invoice is required').required('Invoice is required'),
                                        status: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.inventoryId && errors.inventoryId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="inventoryId">Invoice</label>
                                                        <Select
                                                            id="inventoryId"
                                                            name="inventoryId"
                                                            value={values.inventoryId}
                                                            onChange={(event) => {
                                                                handleChange(event); // This will update the form value
                                                                handleGetById(event.target.value); // This will call your function with the selected inventoryId
                                                            }}
                                                            MenuProps={{
                                                                PaperProps: {
                                                                    sx: {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            {pendingInventory.length > 0 ? (
                                                                pendingInventory.map((inv) => (
                                                                    <MenuItem key={inv.id} value={inv.id}>
                                                                        {inv.invoiceNumber}
                                                                    </MenuItem>
                                                                ))
                                                            ) : (
                                                                <MenuItem disabled>No data available</MenuItem>
                                                            )}
                                                        </Select>
                                                        {touched.inventoryId && errors.inventoryId && (
                                                            <FormHelperText error>{errors.inventoryId}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.status && errors.status)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="status">Status</label>
                                                        <Select
                                                            id="status"
                                                            name="status"
                                                            value={values.status}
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
                                                            <MenuItem value="pending">Pending</MenuItem>
                                                            <MenuItem value="closed">Closed</MenuItem>
                                                        </Select>
                                                        {touched.status && errors.status && (
                                                            <FormHelperText error>{errors.status}</FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="inventoryAmount">Inventory Amount</label>
                                                        <OutlinedInput
                                                            disabled
                                                            id="inventoryAmount"
                                                            type="text"
                                                            value={values.inventoryAmount}
                                                            name="inventoryAmount"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="customCharges">Custom Charges</label>
                                                        <OutlinedInput
                                                            disabled
                                                            id="customCharges"
                                                            type="text"
                                                            value={values.customCharges}
                                                            name="customCharges"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="shippingCharges">Shipping Charges</label>
                                                        <OutlinedInput
                                                            disabled
                                                            id="shippingCharges"
                                                            type="text"
                                                            value={values.shippingCharges}
                                                            name="shippingCharges"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="otherCharges">Other Charges</label>
                                                        <OutlinedInput
                                                            disabled
                                                            id="otherCharges"
                                                            type="text"
                                                            value={values.otherCharges}
                                                            name="otherCharges"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={2}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="inrAmount">INR To USD</label>
                                                        <OutlinedInput
                                                            id="inrAmount"
                                                            type="text"
                                                            value={values.inrAmount}
                                                            name="inrAmount"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="inrAmount1">INR Amount</label>
                                                        <OutlinedInput
                                                            id="inrAmount1"
                                                            type="text"
                                                            value={values.inrAmount1}
                                                            name="inrAmount1"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={2}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="usdAmount">USD Amount</label>
                                                        <OutlinedInput
                                                            id="usdAmount"
                                                            type="text"
                                                            value={values.usdAmount}
                                                            name="usdAmount"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="partialAmount">Partial/Full Payment</label>
                                                        <OutlinedInput
                                                            id="partialAmount"
                                                            type="text"
                                                            value={values.partialAmount}
                                                            name="partialAmount"
                                                            onChange={handleChange}
                                                        />
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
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
                                            </Grid>
                                            <Grid sx={{ display: 'flex', flexDirection: 'row', gap: '30px' }}>
                                                <Box sx={{ mt: 2, width: '100%' }}>
                                                    <AnimateButton>
                                                        <Button
                                                            disabled={isSubmitting}
                                                            fullWidth
                                                            size="large"
                                                            type="submit"
                                                            variant="contained"
                                                            color="primary"
                                                        >
                                                            Update
                                                        </Button>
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
            <Grid>
                <Stack sx={{ display: 'flex', alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontSize: '16px', color: '#fff', fontWeight: '600' }}>
                        INVOICE DETAILS
                    </Typography>{' '}
                </Stack>
                <Stack>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>INVOICE DATE</TableCell>
                                    <TableCell>PARTIAL Amount</TableCell>
                                    <TableCell>INR Amount</TableCell>
                                    <TableCell>USD Amount</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {inventoryDetails &&
                                    inventoryDetails.map((row) => (
                                        <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">
                                                {format(new Date(row.invoiceDate ?? ''), 'dd/MM/yyyy')}
                                            </TableCell>
                                            <TableCell>{row.partialAmount}</TableCell>
                                            <TableCell>{row.inrAmount}</TableCell>
                                            <TableCell>{row.usdAmount}</TableCell>
                                        </TableRow>
                                    ))}
                                {inventoryDetails.length === 0 && (
                                    <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                        <TableCell colSpan={4} align="center">
                                            No Data
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Stack>
            </Grid>
        </FormContainer>
    );
};

export default InventoryFormSubmit;
