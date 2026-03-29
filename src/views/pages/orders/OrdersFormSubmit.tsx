import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { fetchOrder, updateOrder } from 'api/services';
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
    },
    '.MuiTypography-h6': {
        fontSize: '14px',
        fontWeight: 700,
        color: '#fff',
        textDecoration: 'none',
        marginRight: '5px'
    }
}));

interface OrderDetail {
    id: number;
    orderId: number;
    productId: number;
    orderDetailStatus: string;
}

interface OrderData {
    id: number;
    orderStatus: string;
    OrderDetails: OrderDetail[];
}

const OrdersFormSubmit = () => {
    const theme = useTheme();
    //const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [orderData, setOrderData] = useState<OrderData | null>(null);
    const [orderStatus, setOrderStatus] = useState<string>('');
    const [orderDetails, setOrderDetails] = useState<OrderDetail[]>([]);
    const [error, setError] = useState<string>('');
    const [successMessage, setSuccessMessage] = useState<string>('');
    const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);

    useEffect(() => {
        const fetchOrderData = async () => {
            try {
                const response = await fetchOrder({ module: 'ordersinfo', id: parseInt(id, 10) });
                if (response.status === 200) {
                    setOrderData(response.data);
                    setOrderStatus(response.data.itemStatus);
                    setOrderDetails(response.data.OrderDetails);
                } else {
                    setError('Failed to fetch order details.');
                }
            } catch (err) {
                console.error(err);
                setError('Failed to fetch order details.');
            }
        };

        fetchOrderData();
    }, [id]);

    const handleStatusChange = async (event: React.ChangeEvent<HTMLInputElement>, item: OrderDetail) => {
        const updatedStatus = event.target.value;

        const postObj = {
            orderId: item.orderId,
            orderDetailId: item.id,
            productId: item.productId,
            orderDetailStatus: updatedStatus,
            orderStatus: orderStatus
        };

        try {
            const response = await updateOrder({ module: 'ordersinfo', orderData: postObj });
            if (response.status === 200) {
                setSuccessMessage(response.message || 'Order status updated successfully!');
                setOpenSnackbar(true);

                // Update the local state for orderDetails
                setOrderDetails((prevDetails: any) =>
                    prevDetails.map((detail: any) => (detail.id === item.id ? { ...detail, orderDetailStatus: updatedStatus } : detail))
                );
            } else {
                setError('Failed to update order status.');
            }
        } catch (err) {
            console.error(err);
            setError('Failed to update order status.');
        }
    };

    const handleOrderStatusChange = async (event: any) => {
        const updatedOrderStatus = event.target.value;
        setOrderStatus(updatedOrderStatus);
        // Update all order details with the new order status
        const updatedOrderDetails = orderDetails.map((item) => ({
            ...item,
            orderDetailStatus: updatedOrderStatus // Update all item statuses if necessary
        }));

        try {
            const response = await updateOrder({
                module: 'ordersinfo',
                orderData: {
                    orderId: orderData?.id || 0,
                    orderDetailId: '',
                    orderDetailStatus: updatedOrderStatus,
                    orderStatus: updatedOrderStatus
                }
            });
            if (response.status === 200) {
                setOrderDetails(updatedOrderDetails);
                setSuccessMessage(response.message || 'Order status updated successfully for all items!');
                setOpenSnackbar(true);
            } else {
                setError('Failed to update order status.');
            }
        } catch (err) {
            console.error(err);
            setError('Failed to update order status.');
        }
    };

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    if (error) {
        return <Typography color="error">{error}</Typography>;
    }

    if (!orderData) {
        return <Typography>Loading...</Typography>;
    }

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/orders">Order Details</Link>/ Edit Order
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">Edit Order</Typography>
                    </Box>
                </Grid>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <CardContent>
                                <Grid container spacing={2} alignItems="center">
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="h6">Order ID: {orderData.autoOrderId}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                            <label htmlFor="orderStatus-label">Order Status</label>
                                            <Select
                                                name="totalOrderStatus"
                                                labelId="order-status-label"
                                                value={orderStatus}
                                                onChange={handleOrderStatusChange}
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
                                                <MenuItem value="pending">Pending</MenuItem>
                                                <MenuItem value="processed">Processed</MenuItem>
                                                <MenuItem value="shipped">Shipped</MenuItem>
                                                <MenuItem value="delivered">Delivered</MenuItem>
                                                <MenuItem value="cancelled">Cancelled</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                </Grid>
                                <Typography variant="h6" sx={{ mt: 4 }}>
                                    Order Items
                                </Typography>
                                <TableContainer component={Paper} sx={{ mt: 2 }}>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Product Name</TableCell>
                                                <TableCell>Price</TableCell>
                                                <TableCell>Delivery Charges</TableCell>
                                                <TableCell>Quantity</TableCell>
                                                <TableCell>Total Price</TableCell>
                                                <TableCell>Image</TableCell>
                                                {/* <TableCell>Status</TableCell> */}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {orderDetails.map((item) => (
                                                <TableRow key={item.id}>
                                                    <TableCell>{item?.productName || 'N/A'}</TableCell>
                                                    <TableCell>${item.productSalePrice?.toFixed(2) || '0.00'}</TableCell>
                                                    <TableCell>${orderData.deliveryCharges?.toFixed(2) || '0.00'}</TableCell>
                                                    <TableCell>{item.quantity || 0}</TableCell>
                                                    <TableCell>${item.totalPrice?.toFixed(2) || '0.00'}</TableCell>
                                                    <TableCell>
                                                        <img
                                                            src={item.productImage || '/path/to/placeholder-image.jpg'} // Placeholder image if needed
                                                            alt={item.productName || 'Product Image'}
                                                            width={60}
                                                            onError={(e) => (e.currentTarget.src = '/path/to/placeholder-image.jpg')} // Error handling for broken image
                                                        />
                                                    </TableCell>
                                                    {/* <TableCell>
                                                        <FormControl fullWidth sx={{ ...theme.typography.customInput }}>
                                                            <Select
                                                                name="status"
                                                                value={item.orderDetailStatus || ''}
                                                                onChange={(event) => handleStatusChange(event, item)}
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
                                                                <MenuItem value="processed">Processed</MenuItem>
                                                                <MenuItem value="shipped">Shipped</MenuItem>
                                                                <MenuItem value="delivered">Delivered</MenuItem>
                                                                <MenuItem value="cancelled">Cancelled</MenuItem>
                                                            </Select>
                                                        </FormControl>
                                                    </TableCell> */}
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                {/* Snackbar for success message */}
                <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleCloseSnackbar}>
                    <Alert onClose={handleCloseSnackbar} severity="success">
                        {successMessage}
                    </Alert>
                </Snackbar>
            </Grid>
        </FormContainer>
    );
};

export default OrdersFormSubmit;
