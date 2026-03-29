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
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getPageAdd, getPageEdit } from 'api/services';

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
    '.MuiTypography-h2': {
        fontSize: '28px',
        fontWeight: 600,
        color: '#fff'
    },
    '.MuiCard-root': {
        border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '3px',
        '.MuiTypography-body1': {
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
    }
}));

// ===========================|| FIREBASE - REGISTER ||=========================== //

export interface FormValues {
    id: any;
    roleName: string;
    description: string;
    isDefault: string;
    roleStatus: string;
}

const RoleFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [checked, setChecked] = React.useState(false);
    const [successStatus, setSuccessStatus] = useState<AlertColor>('success');
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        console.log(checked);
        values.isDefault = 'N';
        if (checked) {
            values.isDefault = 'Y';
        }

        try {
            const response = await getPageAdd({ module: 'roles', values });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/roles');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponceMessage(response.error);
            }
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState({
        id: '',
        roleName: '',
        description: '',
        isDefault: 'N',
        roleStatus: ''
    });
    const handleGetById = async () => {
        try {
            if (id === undefined) return;
            const response = await getPageEdit({ module: 'roles', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.isDefault === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    roleName: response.data.roleName,
                    description: response.data.description,
                    isDefault: '',
                    roleStatus: response.data.roleStatus
                });
            } else {
                setSuccessStatus('error');
            }
        } catch (err: any) {
            console.error(err);
        }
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
                            <Link href="/roles">ROLE</Link>/ {pageTitel} ROLE
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Role</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Role Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        roleName: Yup.string().required('Role Name is required'),
                                        description: Yup.string().required('Description is required'),
                                        roleStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.roleName && errors.roleName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Role Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.roleName}
                                                            name="roleName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.roleName && errors.roleName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.roleName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={8}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.description && errors.description)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Description</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.description}
                                                            name="description"
                                                            label="Description"
                                                            onBlur={handleBlur}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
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
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.roleStatus && errors.roleStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Status</label>
                                                        <Select
                                                            labelId="roleStatus-label"
                                                            name="roleStatus"
                                                            value={values.roleStatus}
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
                                                        {touched.roleStatus && errors.roleStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.roleStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4} sx={{ marginTop: '20px' }}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                onChange={() => setChecked(!checked)}
                                                                name="isDefault"
                                                                color="primary"
                                                            />
                                                        }
                                                        label={<Typography variant="subtitle1">isDefault</Typography>}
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

export default RoleFormSubmit;
