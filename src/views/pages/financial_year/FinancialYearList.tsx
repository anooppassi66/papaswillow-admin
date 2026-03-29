import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import RolesFormSubmit from './FinancialYearFormSubmit';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FinancialYearFormSubmit from './FinancialYearFormSubmit';

const TableList = styled(Box)(() => ({
    '.MuiTypography-h3': {
        color: '#fff',
        padding: '24px 0px 12px 0px'
    }
}));

const TableContainer = styled(Box)(() => ({
    height: '500px'
}));

const FinancialYearList = () => {
    const navigate = useNavigate();
    const [addFinancialYearForm, setAddFinancialForm] = useState(false);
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
        navigate('/financial_year_add');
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
            {!addFinancialYearForm && (
                <TableList>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Total Finacial Years: {pageData.total !== undefined ? (pageData.total === 0 ? 'No Data Found' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Financial Year
                        </Button>
                    </Grid>
                    <TableContainer>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </TableContainer>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </TableList>
            )}
            {addFinancialYearForm && <FinancialYearFormSubmit />}
        </>
    );
};

export default FinancialYearList;
