import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ReviewsFormSubmit from './ReviewsFormSubmit';
import { Box, Typography } from '@mui/material';

const ReviewsList = () => {
    const navigate = useNavigate();
    const [addReviewsForm, setAddReviewsForm] = useState(false);
    const [pageData, setPageData] = useState({
        rowData: [],
        isLoading: false,
        total_pages: 0,
        total: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const handleClick = () => {
        navigate('/product/reviews/reviewsadd');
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
            {!addReviewsForm && (
                <>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3" sx={{ color: '#fff', padding: '24px 0px 12px 0px' }}>
                            Total Reviews: {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Review
                        </Button>
                    </Grid>
                    <Box style={{ height: '500px' }}>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </Box>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={5} currentPage={currentPage} />
                </>
            )}
            {addReviewsForm && <ReviewsFormSubmit />}
        </>
    );
};

export default ReviewsList;
