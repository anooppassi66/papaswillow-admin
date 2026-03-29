import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import BannerFormSubmit from './BannerFormSubmit';
import { Box, Typography } from '@mui/material';

const BannerList = () => {
    const navigate = useNavigate();
    const [addBannerForm, setAddBannerForm] = useState(false);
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
        navigate('/banners/bannerform');
    };
    const handleDelete = (id) => {
        alert('oooo');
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
    }, [currentPage]);

    return (
        <>
            {!addBannerForm && (
                <>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3" sx={{ color: '#fff', padding: '24px 0px 12px 0px' }}>
                            Total Banner: {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Banner
                        </Button>
                    </Grid>
                    <Box style={{ height: '500px' }}>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </Box>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </>
            )}
            {addBannerForm && <BannerFormSubmit />}
        </>
    );
};

export default BannerList;
