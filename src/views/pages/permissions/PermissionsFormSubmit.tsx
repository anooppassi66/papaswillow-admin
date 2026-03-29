import React, { useEffect, useState } from 'react';
import { styled } from '@mui/system';
import { useNavigate, useParams } from 'react-router-dom';
import Link from '@mui/material/Link';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getPageAdd, getPageEdit } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';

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

export interface FormValues {
    id: number;
    name: string;
    moduleName: string;
    description: string;
    permissionsStatus: string;
    flag: string;
}
const PermissionsFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [checked, setChecked] = React.useState(false);
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responseMessage, setResponseMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(checked);
        values.flag = 'N';
        if (checked) {
            values.flag = 'Y';
        }

        try {
            const response = await getPageAdd({ module: 'permissions', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponseMessage(response.message);
                setTimeout(() => {
                    navigate('/permissions');
                }, 1500);
            } else {
                setSuccessStatus('error');
            }
            // setResponceMessage(response.message);
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState({
        id: '',
        name: '',
        moduleName: '',
        description: '',
        permissionsStatus: '',
        flag: 'N'
    });
    const handleGetById = async () => {
        if (id === undefined) return;
        try {
            const response = await getPageEdit({ module: 'permissions', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.flag === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    name: response.data.name,
                    moduleName: response.data.moduleName,
                    description: response.data.description,
                    permissionsStatus: response.data.permissionsStatus,
                    flag: ''
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        //actions.setSubmitting(false); // Set submitting to false after submission
    };
    useEffect(() => {
        console.log(id);
        if (id !== undefined) {
            handleGetById();
        }
    }, [id]);

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/permissions">
                                PERMISSIONS
                            </Link>
                            / {pageTitel} PERMISSIONS
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} Permissions
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Role Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        name: Yup.string().required('Name is required'),
                                        moduleName: Yup.string().required('Module Name is required'),
                                        description: Yup.string().required('Description is required'),
                                        permissionsStatus: Yup.string().required('permissionsStatus is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.name && errors.name)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.name}
                                                            name="name"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.name && errors.name && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.name}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.moduleName && errors.moduleName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-module-name">Module Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-module-name"
                                                            notched={true}
                                                            type="text"
                                                            value={values.moduleName}
                                                            name="moduleName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.moduleName && errors.moduleName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.moduleName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center">
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.description && errors.description)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-description">Description</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-description"
                                                            notched={true}
                                                            type="text"
                                                            value={values.description}
                                                            name="description"
                                                            label="Description"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.description && errors.description && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.description}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.permissionsStatus && errors.permissionsStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="permissionsStatus-label">Status</label>
                                                        <Select
                                                            labelId="permissionsStatus-label"
                                                            name="permissionsStatus"
                                                            value={values.permissionsStatus}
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
                                                        {touched.permissionsStatus && errors.permissionsStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.permissionsStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6} sx={{ marginTop: '20px' }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                onChange={() => setChecked(!checked)}
                                                                name="flag"
                                                                color="primary"
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">Flag</Typography>}
                                                    />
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
                                    <Alert severity={successStatus} className="global_alert">
                                        {responseMessage}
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

export default PermissionsFormSubmit;
