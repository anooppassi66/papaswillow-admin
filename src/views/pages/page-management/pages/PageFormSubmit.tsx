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
import { Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getLocationAdd, getLocationsEdit } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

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
    pageName: string;
    pageContent: string;
    pageStatus: string;
}
const PageFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responseMessage, setResponseMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [initialValues, setInitialValues] = useState({
        id: '',
        pageName: '',
        pageContent: '',
        pageStatus: ''
    });

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getLocationAdd({ parent_module: 'management', module: 'pages', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponseMessage(response.message);
                setTimeout(() => {
                    navigate('/pages');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.error);
            }
        } catch (err) {
            console.error(err);
        }
        actions.setSubmitting(false);
    };

    const handleGetById = async () => {
        if (id === undefined) return;
        try {
            const response = await getLocationsEdit({ parent_module: 'management', module: 'pages', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                setInitialValues({
                    id: response.data.id,
                    pageName: response.data.pageName,
                    pageContent: stripHtmlTags(response.data.pageContent),
                    pageStatus: response.data.pageStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err) {
            console.error(err);
        }
    };
    const stripHtmlTags = (html: string) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || '';
    };

    useEffect(() => {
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
                            <Link href="/pages">
                                PAGE
                            </Link>
                            / {pageTitel} PAGE
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">
                            {pageTitel} Page
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>
                                Page Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        pageName: Yup.string().required('Page Name is required'),
                                        pageContent: Yup.string().required('Description is required'),
                                        pageStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.pageName && errors.pageName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Page Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.pageName}
                                                            name="pageName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.pageName && errors.pageName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.pageName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container sx={{ marginBottom: 2 }}>
                                                <Grid item xs={12} sm={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.pageContent && errors.pageContent)}
                                                        sx={{ ...theme.typography.customInput }}>
                                                        <label htmlFor="outlined-adornment-email-register">Content</label>
                                                        <Box sx={{ height: 400 }}>
                                                            <ReactQuill
                                                                value={values.pageContent}
                                                                onChange={(pageContent) => setFieldValue('pageContent', pageContent)}
                                                                theme="snow"
                                                                placeholder="Write something amazing..."
                                                                style={{ height: '100%', paddingBottom: '40px', marginBottom: '5px' }}
                                                            />
                                                            {touched.pageContent && errors.pageContent && (
                                                                <FormHelperText error>{errors.pageContent}</FormHelperText>
                                                            )}
                                                        </Box>
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.pageStatus && errors.pageStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="pageStatus-label">Status</label>
                                                        <Select
                                                            labelId="pageStatus-label"
                                                            name="pageStatus"
                                                            value={values.pageStatus}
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
                                                        {touched.pageStatus && errors.pageStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.pageStatus}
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

export default PageFormSubmit;
