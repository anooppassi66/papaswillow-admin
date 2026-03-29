import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import Link from '@mui/material/Link';
import { useNavigate, useParams } from 'react-router-dom';
// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';

// third party
import * as Yup from 'yup';
import { Field, Formik } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { Alert, Checkbox, FormControlLabel, IconButton, MenuItem, Select } from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

import { getProductEdit, getProductsAdd } from 'api/services';
import { DatePicker, DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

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
     '.MuiTypography-h2':{
        fontSize: '28px', 
        fontWeight: 600, 
        color: '#fff'
     },
     '.MuiCard-root':{
        border: '1px solid rgba(255,255,255,0.3)', 
        borderRadius: '3px',
        '.MuiTypography-body1':{
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
     }
 }));

// ===========================|| FIREBASE - REGISTER ||=========================== //

const CouponFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();

    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [checked, setChecked] = React.useState(false);
    const [pageTitel, setPageTitle] = useState('Add');
    const [coupon, setCouponTypes] = useState([
        { name: 'COUPON', value: 'coupon' },
        { name: 'PROMOTION', value: 'promotion' }
    ]);
    const [couponOption, setCouponOption] = useState([
        { name: 'AMOUNT', value: 'amount' },
        { name: 'PERCENTAGE', value: 'percentage' }
    ]);
    const [currentdate, setCurrentDate] = React.useState<Date | null>(new Date());

    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues) => {
        console.log(checked);
        values.isNeverExpired = 'N';
        if (checked) {
            values.isNeverExpired = 'Y';
        }
        try {
            const response = await getProductsAdd({
                module: 'coupons',
                values: values,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/product/coupon');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const [initialValues, setInitialValues] = useState({
        id: '',
        couponCode: '',
        couponDesc: '',
        couponStartDate: currentdate,
        couponEndDate: currentdate,
        couponType: '',
        couponOptions: '',
        couponValue: '',
        isNeverExpired: '',
        couponStatus: ''
    });

    const handleGetById = async () => {
        try {
            const response = await getProductEdit({ module: 'coupons', id: id });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isNeverExpired === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    couponCode: response.data.couponCode,
                    couponDesc: response.data.couponDesc,
                    couponStartDate: new Date(response.data.couponStartDate), //format(new Date(response.data.couponStartDate), 'MM/dd/yyyy hh:mm aa'),
                    couponEndDate: new Date(response.data.couponEndDate), //response.data.couponEndDate,
                    couponType: response.data.couponType,
                    couponOptions: response.data.couponOptions,
                    couponValue: response.data.couponValue,
                    isNeverExpired: response.data.isNeverExpired,
                    couponStatus: response.data.couponStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);

    const handleGenerateCode = () => {
        const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        let code = '';
        for (let i = 0; i < 12; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            code += characters[randomIndex];
        }
        setInitialValues((prevValues) => ({
            ...prevValues,
            couponCode: code
        }));
        console.log(code);
    };

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/product/coupon">
                                COUPON
                            </Link>
                            / {pageTitel} COUPON 
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} COUPON
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Coupon Collection Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        couponCode: Yup.string()
                                            .required('Coupon Code is required')
                                            .min(12, 'Coupon Code min and max of 12')
                                            .max(12, 'Coupon Code min and max of 12.'),
                                        couponDesc: Yup.string().required('Description is required'),
                                        couponStartDate: Yup.string().required('Start Date is required'),
                                        couponEndDate: Yup.string().required('End Date is required'),
                                        couponType: Yup.string().required('Coupon Type is required'),
                                        couponOptions: Yup.string().required('Coupon Option is required'),
                                        couponValue: Yup.string().required('Coupon Value is required'),
                                        couponStatus: Yup.string().required('Coupon Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponCode && errors.couponCode)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Coupon Code</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.couponCode}
                                                            name="couponCode"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                            disabled={values.id !== ''}
                                                        />
                                                        {touched.couponCode && errors.couponCode && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.couponCode}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6} sx={{ display: values.id !== '' ? 'none' : 'block' }}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponDesc && errors.couponDesc)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">&nbsp;</label>
                                                        <Button
                                                            disableElevation
                                                            disabled={isSubmitting}
                                                            fullWidth
                                                            size="large"
                                                            type="button"
                                                            variant="contained"
                                                            color="primary"
                                                            onClick={handleGenerateCode}
                                                        >
                                                            Coupon Code Generate
                                                        </Button>
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" sx={{marginBottom: 1}}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponDesc && errors.couponDesc)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Description</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.couponDesc}
                                                            name="couponDesc"
                                                            label="Description"
                                                            onBlur={handleBlur}
                                                            multiline
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.couponDesc && errors.couponDesc && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.couponDesc}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2} sx={{marginBottom: 1}}>
                                                <Grid item xs={3}>
                                                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                        <label htmlFor="outlined-adornment-coupon-start-date" className='date-picker-label'>Start Date</label>
                                                        <DateTimePicker
                                                            slotProps={{ textField: { fullWidth: true } }}
                                                            name="couponStartDate"
                                                            value={values.couponStartDate}
                                                            onChange={(date) => {
                                                                setFieldValue('couponStartDate', date);
                                                            }}
                                                        />
                                                    </LocalizationProvider>
                                                </Grid>
                                                <Grid item xs={3}>
                                                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                        <label htmlFor="outlined-adornment-coupon-start-date" className='date-picker-label'>End Date</label>
                                                        <DateTimePicker
                                                            slotProps={{ textField: { fullWidth: true } }}
                                                            value={values.couponEndDate}
                                                            name="couponEndDate"
                                                            onChange={(date) => {
                                                                setFieldValue('couponEndDate', date);
                                                            }}
                                                        />
                                                    </LocalizationProvider>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControlLabel sx={{marginTop: 3}}
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                onChange={() => setChecked(!checked)}
                                                                name="isDefault"
                                                                color="primary"
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Never Expired</Typography>}
                                                    />
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponType && errors.couponType)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="country-label">Coupon Type</label>
                                                        <Select
                                                            labelId="country-label"
                                                            name="couponType"
                                                            value={values.couponType}
                                                            onChange={(e) => {
                                                                const selectedCountry = e.target.value;
                                                                setFieldValue('couponType', selectedCountry);
                                                            }}
                                                            MenuProps={{
                                                                PaperProps: {
                                                                    sx: {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            <MenuItem value="">
                                                                <em>Select...</em>
                                                            </MenuItem>

                                                            {coupon &&
                                                                coupon.map((country: any) => (
                                                                    <MenuItem key={country.value} value={country.value}>
                                                                        {country.name}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {touched.couponType && errors.couponType && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.couponType}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponOptions && errors.couponOptions)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="country-label">Coupon Option</label>
                                                        <Select
                                                            labelId="country-label"
                                                            name="couponOptions"
                                                            value={values.couponOptions}
                                                            onChange={(e) => {
                                                                const selectedCountry = e.target.value;
                                                                setFieldValue('couponOptions', selectedCountry);
                                                            }}
                                                            MenuProps={{
                                                                PaperProps: {
                                                                    sx: {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            <MenuItem value="">
                                                                <em>Select...</em>
                                                            </MenuItem>

                                                            {couponOption &&
                                                                couponOption.map((country: any) => (
                                                                    <MenuItem key={country.value} value={country.value}>
                                                                        {country.name}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {touched.couponOptions && errors.couponOptions && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.couponOptions}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponValue && errors.couponValue)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Coupon Value</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.couponValue}
                                                            name="couponValue"
                                                            label="address"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.couponValue && errors.couponValue && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.couponValue}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.couponStatus && errors.couponStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Status</label>
                                                        <Select
                                                            labelId="roleStatus-label"
                                                            name="couponStatus"
                                                            value={values.couponStatus}
                                                            onChange={handleChange}
                                                            notched={true}
                                                            MenuProps={{
                                                                PaperProps: {
                                                                    sx: {
                                                                        backgroundColor: '#1e2936',
                                                                        color: 'rgba(255,255,255,0.5)'
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            <MenuItem value="">
                                                                <em>Select...</em>
                                                            </MenuItem>
                                                            <MenuItem value="active">Active</MenuItem>
                                                            <MenuItem value="inactive">Inactive</MenuItem>
                                                        </Select>
                                                        {touched.couponStatus && errors.couponStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.couponStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Box sx={{ mt: 2 }}>
                                                <AnimateButton>
                                                    <Button
                                                        disableElevation
                                                        disabled={isSubmitting}
                                                        fullWidth
                                                        size="large"
                                                        type="submit"
                                                        variant="contained"
                                                        color="primary"
                                                    >
                                                        Submit
                                                    </Button>
                                                </AnimateButton>
                                            </Box>
                                        </form>
                                    )}
                                </Formik>
                                {successStatus && (
                                    <Alert severity={successStatus} className='global_alert'>
                                        {responceMessage}
                                    </Alert>
                                )}
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </FormContainer>
    );
};

export default CouponFormSubmit;
