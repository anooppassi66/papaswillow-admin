import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import StockFormSubmit from './StockInventoryFormSubmit';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FormControl, FormHelperText, OutlinedInput } from '@mui/material';
import { Formik } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

const TableList = styled(Box)(() => ({
    '.MuiTypography-h3': {
        color: '#fff',
        padding: '24px 0px 12px 0px'
    }
}));

const TableContainer = styled(Box)(() => ({
    height: '500px'
}));

export interface FormValues {
    name: string;
}

const StockInventoryList = () => {
    const navigate = useNavigate();
    const [searchName, setSearchName] = useState('');
    const [addStockForm, setStockForm] = useState(false);
    const [pageData, setPageData] = useState({
        rowData: [],
        isLoading: false,
        total_pages: 0,
        total: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(100);
    const [initialValues] = useState<FormValues>({
        name: ''
    });

    const handleClick = () => {
        //setAddRoleForm(true);
        navigate('/stockInventoryAdd');
    };

    useEffect(() => {
        setPageData((prevState) => ({
            ...prevState,
            rowData: [],
            isLoading: true
        }));
        getData(currentPage, perPage, searchName).then((info) => {
            const { total_pages, total, data, searchName } = info;
            setPageData({
                isLoading: false,
                rowData: formatRowData(data),
                total_pages,
                total,
                searchName
            });
        });
    }, [currentPage, perPage, searchName]);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        setSearchName(values.name);
    };

    return (
        <>
            {!addStockForm && (
                <TableList>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h3">
                            Total Stock Inventory:
                            {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                        </Typography>

                        <Grid item xs={8} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Formik enableReinitialize initialValues={initialValues} onSubmit={handleSubmit}>
                                {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                    <form noValidate onSubmit={handleSubmit}>
                                        <Box sx={{ width: '400px' }}>
                                            <FormControl fullWidth error={Boolean(touched.name && errors.name)} style={{ width: '320px' }}>
                                                <OutlinedInput
                                                    id="outlined-adornment-email-register"
                                                    notched={true}
                                                    type="text"
                                                    value={values.name}
                                                    name="name"
                                                    onBlur={handleBlur}
                                                    onChange={handleChange}
                                                    inputProps={{}}
                                                    placeholder="Search Product"
                                                />
                                                {touched.name && errors.name && (
                                                    <FormHelperText error id="standard-weight-helper-text--register">
                                                        {errors.name}
                                                    </FormHelperText>
                                                )}
                                            </FormControl>
                                            <Box sx={{ width: '66px', display: 'inline-flex', mt: '8px', ml: '10px' }}>
                                                <AnimateButton>
                                                    <Button
                                                        disableElevation
                                                        disabled={isSubmitting}
                                                        fullWidth
                                                        size="large"
                                                        type="submit"
                                                        variant="contained"
                                                        color="primary"
                                                        sx={{ height: '42px' }}
                                                    >
                                                        <IconAdjustmentsHorizontal stroke={1.5} size="20px" />
                                                    </Button>
                                                </AnimateButton>
                                            </Box>
                                        </Box>
                                    </form>
                                )}
                            </Formik>
                            <Button variant="outlined" color="primary" onClick={handleClick} sx={{ height: '42px', mt: '8px' }}>
                                Add Stock Inventory
                            </Button>
                        </Grid>
                    </Grid>
                    <TableContainer>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </TableContainer>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={100} currentPage={currentPage} />
                </TableList>
            )}
            {addStockForm && <StockFormSubmit />}
        </>
    );
};

export default StockInventoryList;
