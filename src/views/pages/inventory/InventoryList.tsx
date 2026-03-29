import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import InventoryFormSubmit from './InventoryFormSubmit';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const TableList = styled(Box)(() => ({
    '.MuiTypography-h3': {
        color: '#fff',
        padding: '24px 0px 12px 0px'
    }
}));

const TableContainer = styled(Box)(() => ({
    height: '500px'
}));

const InventoryList = () => {
    const navigate = useNavigate();
    const [addStockForm, setStockForm] = useState(false);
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
        navigate('/inventoryAdd');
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
            {!addStockForm && (
                <TableList>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Total Inventory: {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Update Inventory
                        </Button>
                    </Grid>
                    <TableContainer>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </TableContainer>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </TableList>
            )}
            {addStockForm && <InventoryFormSubmit />}
        </>
    );
};

export default InventoryList;
