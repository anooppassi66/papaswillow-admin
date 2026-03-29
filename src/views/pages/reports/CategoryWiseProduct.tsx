import React, { useState } from 'react';

// import Table from 'utils/pagination/table/index';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import Loader from 'ui-component/Loader';
const cartUrl = import.meta.env.VITE_APP_API_CART_URL;
const CategoryWiseProduct = () => {
    const [loading, setLoading] = useState(false);
    const handleDownload = async () => {
        try {
            // Make a request to the server to download the report
            const response = await axios({
                url: `${cartUrl}categorywiseproductreport`, // The endpoint on the server
                method: 'GET',
                responseType: 'blob' // Important for file download
            });
            console.log(response);
            // Create a link element to trigger the download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;

            // Set a default filename for the download
            link.setAttribute('download', 'category_wise_product_report.csv');

            // Append to the document and trigger the click
            document.body.appendChild(link);
            link.click();

            // Cleanup the DOM
            link.parentNode?.removeChild(link);
        } catch (error) {
            console.error('Error downloading the report:', error);
        }
    };

    return (
        <>
            {loading && <Loader />}
            <Grid>
                <Stack sx={{ display: 'flex', alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontSize: '16px', color: '#fff', fontWeight: '600' }}>
                        CATEGORYWISE PRODUCT INFORMATION
                    </Typography>{' '}
                    <Button sx={{ width: '170px' }} variant="outlined" onClick={handleDownload}>
                        DOWNLOAD
                    </Button>
                </Stack>
            </Grid>
        </>
    );
};

export default CategoryWiseProduct;
