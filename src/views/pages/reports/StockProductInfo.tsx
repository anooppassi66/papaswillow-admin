import React, { useState, useEffect } from 'react';

// import Table from 'utils/pagination/table/index';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import { getStockProductList } from 'api/reports';
import Loader from 'ui-component/Loader';
const cartUrl = import.meta.env.VITE_APP_API_CART_URL;
const StockProductInfo = () => {
    const [stockProductData, setStockProductData] = useState([]);
    const [loading, setLoading] = useState(false);
    const handleDownload = async () => {
        try {
            // Make a request to the server to download the report
            const response = await axios({
                url: `${cartUrl}ordersdownload`, // The endpoint on the server
                method: 'GET',
                responseType: 'blob' // Important for file download
            });
            console.log(response);
            // Create a link element to trigger the download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;

            // Set a default filename for the download
            link.setAttribute('download', 'stock_product_report.csv');

            // Append to the document and trigger the click
            document.body.appendChild(link);
            link.click();

            // Cleanup the DOM
            link.parentNode?.removeChild(link);
        } catch (error) {
            console.error('Error downloading the report:', error);
        }
    };

    const handleAvailableStock = async () => {
        try {
            // Make a request to the server to download the report
            const response = await axios({
                url: `${cartUrl}availablestockdownload`, // The endpoint on the server
                method: 'GET',
                responseType: 'blob' // Important for file download
            });
            console.log(response);
            // Create a link element to trigger the download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;

            // Set a default filename for the download
            link.setAttribute('download', 'available_stock_product_report.csv');

            // Append to the document and trigger the click
            document.body.appendChild(link);
            link.click();

            // Cleanup the DOM
            link.parentNode?.removeChild(link);
        } catch (error) {
            console.error('Error downloading the report:', error);
        }
    };

    useEffect(() => {
        const fetchStockProductInfo = async () => {
            setLoading(true);
            try {
                const response = await getStockProductList();
                if (response.status === 200) {
                    setStockProductData(response.data);
                    setLoading(false);
                }
            } catch (error) {
                console.error('Failed to fetch roles:', error);
                setLoading(false);
            }
        };
        fetchStockProductInfo();
    }, []);

    const formatDate = (isoDate: any) => {
        const date = new Date(isoDate);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();

        // Determine the suffix for the day
        const suffix =
            day % 10 === 1 && day !== 11 ? 'st' : day % 10 === 2 && day !== 12 ? 'nd' : day % 10 === 3 && day !== 13 ? 'rd' : 'th';

        return `${day}${suffix} ${month} ${year}`;
    };

    return (
        <>
            {loading && <Loader />}
            <Grid>
                <Stack
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        width: '100%'
                    }}
                >
                    <Typography variant="h6" sx={{ fontSize: '16px', color: '#fff', fontWeight: '600' }}>
                        STOCK PRODUCT INFORMATION
                    </Typography>
                    <Stack direction="row" spacing={2}>
                        <Button sx={{ width: '270px' }} variant="contained" onClick={handleAvailableStock}>
                            AVAILABLE STOCK REPORT
                        </Button>
                        <Button sx={{ width: '270px' }} variant="contained" onClick={handleDownload}>
                            TOTAL STOCK REPORT
                        </Button>
                    </Stack>
                </Stack>

                <Stack>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>STOCK ID</TableCell>
                                    <TableCell align="left">FINANCIAL YEAR</TableCell>
                                    <TableCell align="left">INVOICE NO.</TableCell>
                                    <TableCell align="left">INVOICE DATE</TableCell>
                                    <TableCell align="left">NAME/VARIANT</TableCell>
                                    <TableCell align="left">RECEIVED</TableCell>
                                    <TableCell align="left">ISSUED</TableCell>
                                    <TableCell align="left">RETURNED</TableCell>
                                    <TableCell align="left">PRICE</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {stockProductData &&
                                    stockProductData.map((row: any, index) => (
                                        <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell align="left">{row.id}</TableCell>
                                            <TableCell align="left">{row.financialYear}</TableCell>
                                            <TableCell align="left">{row.invoiceNumber}</TableCell>
                                            <TableCell align="left">{formatDate(row.invoiceDate)}</TableCell>
                                            <TableCell align="left">
                                                {row.product.name}-{row.stockDetails[0].variationName ?? '-'}
                                            </TableCell>
                                            <TableCell align="left">{row.received}</TableCell>
                                            <TableCell align="left">{row.issued}</TableCell>
                                            <TableCell align="left">{row.returned}</TableCell>
                                            <TableCell align="left">{row.stockDetails[0].amount}</TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Stack>
            </Grid>
        </>
    );
};

export default StockProductInfo;
