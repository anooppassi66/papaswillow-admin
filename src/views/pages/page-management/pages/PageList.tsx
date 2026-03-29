import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import PageFormSubmit from './PageFormSubmit';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const TableList = styled(Box)(() => ({
    '.MuiTypography-h3': {
       color: '#fff', 
       padding: '24px 0px 12px 0px'
     },
 }));
 
const TableContainer = styled(Box)(() => ({
     height: '500px'
  }));

const PageList = () => {
    const navigate = useNavigate();
    const [addPageForm, setAddPageForm] = useState(false);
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
        navigate('/pages/pageadd');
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
            {!addPageForm && (
                <TableList>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Total Pages: {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Page
                        </Button>
                    </Grid>
                    <TableContainer>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </TableContainer>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </TableList>
            )}
            {addPageForm && <PageFormSubmit />}
        </>
    );
};

export default PageList;
