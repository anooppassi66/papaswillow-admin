import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getData, columns, formatRowData } from './data';
import Table from 'utils/pagination/table/index';
import Pagination from 'utils/pagination/pagination';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { Box, FormControl, OutlinedInput, Typography } from '@mui/material';
import CategoriesFormSubmit from './CategoriesFormSubmit';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import { useTheme } from '@mui/material/styles';
// import FormHelperText from '@mui/material/FormHelperText';
// import { useTheme } from '@mui/material/styles';
// import FormControl from '@mui/material/FormControl';
// import OutlinedInput from '@mui/material/OutlinedInput';
// import AnimateButton from 'ui-component/extended/AnimateButton';
// import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

export interface FormValues {
    name: string;
}
const CategoriesList = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [addCategoriesForm] = useState(false);
    // const { setFieldValue, setFieldTouched, values } = useFormikContext();
    const [searchName, setSearchName] = useState('');

    const [pageData, setPageData] = useState({
        rowData: [],
        isLoading: false,
        total_pages: 0,
        searchName: '',
        total: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(50);
    const [initialValues] = useState<FormValues>({
        name: ''
    });
    const handleClick = () => {
        //setAddRoleForm(true);
        navigate('/product/categories/categoriesadd');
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
                searchName,
                total
            });
        });
    }, [currentPage, perPage, searchName]);
    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(values.name);
        setSearchName(values.name);
    };

    return (
        <>
            {!addCategoriesForm && (
                <>
                    <Grid container direction="row" justifyContent="space-between" alignItems="center">
                        <Grid item xs={4}>
                            <Typography variant="h3" sx={{ color: '#fff', padding: '24px 0px 12px 0px' }}>
                                Total Categories:{' '}
                                {pageData.total !== undefined ? (pageData.total === 0 ? '0' : pageData.total) : 'Loading...'}
                            </Typography>
                        </Grid>
                        <Grid item xs={8} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Formik
                                enableReinitialize
                                initialValues={initialValues}
                                validationSchema={Yup.object().shape({
                                    // name: Yup.string().required(' Name is required')
                                })}
                                onSubmit={handleSubmit}
                            >
                                {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                    <form noValidate onSubmit={handleSubmit} {...others}>
                                        <Box sx={{ width: '400px' }}>
                                            <FormControl
                                                fullWidth
                                                error={Boolean(touched.name && errors.name)}
                                                sx={{ ...theme.typography.customInput }}
                                                style={{ width: '320px' }}
                                            >
                                                <OutlinedInput
                                                    id="outlined-adornment-email-register"
                                                    notched={true}
                                                    type="text"
                                                    value={values.name}
                                                    name="name"
                                                    // onBlur={handleBlur}
                                                    onChange={handleChange}
                                                    inputProps={{}}
                                                    placeholder="Search Categories"
                                                />
                                            </FormControl>
                                            <Box sx={{ width: '66px', display: 'inline-flex', mt: '8px', ml: '10px' }}>
                                                <AnimateButton>
                                                    <Button
                                                        disableElevation
                                                        disabled={isSubmitting}
                                                        //onSubmit={handleSubmit}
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
                                Add Categories
                            </Button>
                        </Grid>
                    </Grid>
                    <Box style={{ height: '500px' }}>
                        <Table columns={columns} data={pageData.rowData} isLoading={pageData.isLoading} />
                    </Box>
                    <Pagination totalRows={pageData.total} pageChangeHandler={setCurrentPage} rowsPerPage={50} currentPage={currentPage} />
                </>
            )}
            {addCategoriesForm && <CategoriesFormSubmit />}
        </>
    );
};

export default CategoriesList;
