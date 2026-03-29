import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CustomerRatingsFormSubmit from './CustomerRatingsFormSubmit';

const TableList = styled(Box)(() => ({
    '.MuiTypography-h3': {
        color: '#fff',
        padding: '24px 0px 12px 0px'
    }
}));

const TableContainer = styled(Box)(() => ({
    height: '500px'
}));

const CustomerRatingsList = () => {
    const navigate = useNavigate();
    const [addCustomerRatingsForm, setAddCustomerRatingsForm] = useState(false);
    const [pageData, setPageData] = useState({
        rowData: [],
        isLoading: false,
        total_pages: 0,
        total: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const handleClick = () => {
        //setAddRoleForm(true);
        navigate('/customer-ratings/add');
    };

    useEffect(() => {
        setPageData((prevState) => ({
            ...prevState,
            rowData: [],
            isLoading: true
        }));
        getData(currentPage, perPage).then((info) => {
            const { total_pages, total, data } = info;
            setPageData({
                isLoading: false,
                rowData: formatRowData(data),
                total_pages,
                total
            });
        });
    }, [currentPage, perPage]);

    return (
        <>
            {!addCustomerRatingsForm && (
                <TableList>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Total Customer Ratings: {pageData.total !== undefined ? (pageData.total === 0 ? 'No Data Found' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Customer Ratings
                        </Button>
                    </Grid>
                    <TableContainer>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </TableContainer>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </TableList>
            )}
            {addCustomerRatingsForm && <CustomerRatingsFormSubmit />}
        </>
    );
};

export default CustomerRatingsList;
