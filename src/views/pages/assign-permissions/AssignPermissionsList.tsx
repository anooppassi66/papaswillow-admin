import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import AssignPermissionsFormSubmit from './AssignPermissionsFormSubmit';
import { Box, Typography } from '@mui/material';

const AssignPermissionsList = () => {
    const navigate = useNavigate();
    const [addAssignPermissionsForm, setAddAssignPermissionsForm] = useState(false);
    const [pageData, setPageData] = useState({
        rowData: [],
        isLoading: false,
        total_pages: 0,
        total: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(5);

    const handleClick = () => {
        navigate('/assign-permissions-add');
    };

    // const handleDelete = (id) => {
    //     // Placeholder for delete functionality
    //     alert(`Delete function called for ID: ${id}`);
    // };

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
            {!addAssignPermissionsForm && (
                <>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3" sx={{ color: '#fff', padding: '24px 0px 12px 0px' }}>
                            Total AssignPermissions: {pageData.total !== undefined ? pageData.total : 'Loading...'}
                        </Typography>
                        <Button variant="outlined" color="primary" onClick={handleClick}>
                            Add Assign Permissions
                        </Button>
                    </Grid>
                    <Box sx={{ height: '500px', mt: 2 }}>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </Box>
                    <Pagination
                        totalRows={pageData.total}
                        pageChangeHandler={setCurrentPage}
                        rowsPerPage={perPage}
                        currentPage={currentPage}
                    />
                </>
            )}
            {addAssignPermissionsForm && <AssignPermissionsFormSubmit />}
        </>
    );
};

export default AssignPermissionsList;
