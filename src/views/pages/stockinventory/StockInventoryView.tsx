import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { AlertColor } from '@mui/material';
import { getProductEdit } from 'api/services';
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

const StockInventoryView = () => {
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [stockDetails, setStockDetails] = useState([]);

    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getProductEdit({ module: 'stock', id: parseInt(id) });
            if (response.status === 200) {
                setStockDetails(response.data.stockDetails);
            } else {
                setSuccessStatus('error');
                console.log(successStatus);
            }
        } catch (err: any) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/stockinventory">Stock Info</Link>
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">Stock Info</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TableContainer component={Paper} style={{ maxHeight: 500 }}>
                            <Table stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>ID</TableCell>
                                        <TableCell>Ven.Name</TableCell>
                                        <TableCell>Var.Name</TableCell>
                                        <TableCell>PurchasePrice</TableCell>
                                        <TableCell>Received</TableCell>
                                        <TableCell>Issued</TableCell>
                                        <TableCell>Returned</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Rece. Date</TableCell>
                                        <TableCell>Issued Date</TableCell>
                                        <TableCell>Retu. Date</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {stockDetails.map((detail: any, i) => (
                                        <TableRow key={detail.stockRecordId}>
                                            <TableCell>{i + 1}</TableCell>
                                            <TableCell>{detail.vendorName}</TableCell>
                                            <TableCell>{detail.variationName}</TableCell>
                                            <TableCell>{detail.amount}</TableCell>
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

export default StockInventoryView;
