import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import * as Yup from 'yup';
import { Formik, FormikHelpers } from 'formik';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getListData, getPageEdit, getPageAdd } from 'api/services';
import { Alert, AlertColor, MenuItem, Select, Checkbox } from '@mui/material';

interface FormValues {
    id: string;
    roleId: string;
    permissions: Record<string, boolean>; // Adjust type if permissions structure differs
    assignStatus: string;
}
interface Role {
    id: string;
    roleName: string;
}

interface Props {
    roles: Role[];
}
interface Permission {
    id: string;
    name: string;
}

interface PermissionsProps {
    permissions: Permission[];
    values: any; // Replace with actual type for form values
    handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const AssignPermissionsFormSubmit = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams<string>();
    const [roles, setRoles] = useState([]);
    const [permissions, setPermissions] = useState([]);
    const [successStatus, setSuccessStatus] = useState<AlertColor>('success');
    const [responseMessage, setResponseMessage] = useState('');

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await getListData({ module: 'roles' });
                if (response.status === 200) {
                    setRoles(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch roles:', error);
            }
        };
        fetchRoles();
    }, []);

    useEffect(() => {
        const fetchPermissions = async () => {
            try {
                const response = await getListData({ module: 'permissions' });
                if (response.status === 200) {
                    setPermissions(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch permissions:', error);
            }
        };
        fetchPermissions();
    }, []);

    const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
        try {
            const response = await getPageAdd({ module: 'assignpermissions', values });
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponseMessage(response.message);
                setTimeout(() => {
                    navigate('/assign-permissions');
                }, 1500);
            } else {
                setSuccessStatus('error');
                setResponseMessage(response.error);
            }
        } catch (err) {
            console.error(err);
            setSuccessStatus('error');
            setResponseMessage('Failed to submit the form.');
        }
        actions.setSubmitting(false);
    };

    const [initialValues, setInitialValues] = useState({
        id: '',
        roleId: '',
        permissions: {},
        assignStatus: ''
    });

    const handleGetById = async () => {
        try {
            const response = await getPageEdit({ module: 'assignpermissions', id });
            if (response.status === 200) {
                const fetchedData = response.data;
                setInitialValues({
                    id: fetchedData.id,
                    roleId: fetchedData.roleId,
                    permissions: JSON.parse(fetchedData.permissions),
                    assignStatus: fetchedData.assignStatus
                });
            } else {
                setSuccessStatus('error');
                setResponseMessage('Failed to fetch data.');
            }
        } catch (err) {
            console.error(err);
            setSuccessStatus('error');
            setResponseMessage('Failed to fetch data.');
        }
    };

    useEffect(() => {
        if (id) {
            handleGetById();
        }
    }, [id]);

    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>
                            <Link
                                href="/assign-permissions"
                                sx={{ fontSize: '12px', fontWeight: 700, color: '#3cd2a5', textDecoration: 'none', marginRight: '5px' }}
                            >
                                Assign Permissions
                            </Link>
                            / ASSIGN PERMISSIONS
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} style={{ paddingTop: '0px' }}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2" sx={{ fontSize: '28px', fontWeight: 600, color: '#fff' }}>
                            Assign Permissions
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card sx={{ border: '1px solid rgba(255,255,255,0.3)', borderRadius: '3px' }}>
                            <Typography
                                sx={{
                                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                                    color: 'rgba(255, 255, 255, 0.75)',
                                    p: '10px 16px',
                                    borderBottom: '1px solid rgba(255,255,255,0.25)'
                                }}
                            >
                                Permissions Information
                            </Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        roleId: Yup.string().required('Role is required'),
                                        assignStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                                        <form noValidate onSubmit={handleSubmit}>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.roleId && errors.roleId)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="role-label">Role</label>
                                                        <Select
                                                            labelId="role-label"
                                                            name="roleId"
                                                            value={values.roleId}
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
                                                            {roles.map((role) => (
                                                                <MenuItem key={role.id} value={role.id}>
                                                                    {role.roleName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.roleId && errors.roleId && (
                                                            <FormHelperText error id="standard-weight-helper-text-country-register">
                                                                {errors.roleId}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.assignStatus && errors.assignStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="assignStatus-label">Status</label>
                                                        <Select
                                                            labelId="assignStatus-label"
                                                            name="assignStatus"
                                                            value={values.assignStatus}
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
                                                        {touched.assignStatus && errors.assignStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.assignStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            {permissions.map((permission) => (
                                                <Grid container spacing={3} alignItems="center" sx={{ mt: 1 }} key={permission.id}>
                                                    <Grid item xs={12} style={{ paddingTop: '8px' }}>
                                                        <Typography variant="h5" sx={{ color: 'rgba(255, 255, 255, 0.75)' }}>
                                                            {permission.name}
                                                        </Typography>
                                                    </Grid>
                                                    {['create', 'read', 'update', 'delete'].map((action) => (
                                                        <Grid item xs={3} key={action} style={{ paddingTop: '0px' }}>
                                                            <FormControl>
                                                                <FormControlLabel
                                                                    style={{ color: 'rgba(255, 255, 255, 0.75)' }}
                                                                    control={
                                                                        <Checkbox
                                                                            checked={values.permissions?.[permission.id]?.[action] || false}
                                                                            onChange={(event) => {
                                                                                const { checked } = event.target;
                                                                                const updatedPermissions = {
                                                                                    ...values.permissions,
                                                                                    [permission.id]: {
                                                                                        ...values.permissions[permission.id],
                                                                                        [action]: checked
                                                                                    }
                                                                                };
                                                                                handleChange({
                                                                                    target: {
                                                                                        name: 'permissions',
                                                                                        value: updatedPermissions
                                                                                    }
                                                                                });
                                                                            }}
                                                                            name={`permissions.${permission.id}.${action}`}
                                                                            sx={{
                                                                                color: 'rgba(255, 255, 255, 0.5)',
                                                                                '&.Mui-checked': {
                                                                                    color: '#3cd2a5'
                                                                                }
                                                                            }}
                                                                        />
                                                                    }
                                                                    label={action.charAt(0).toUpperCase() + action.slice(1)}
                                                                />
                                                            </FormControl>
                                                        </Grid>
                                                    ))}
                                                </Grid>
                                            ))}
                                            {successStatus && (
                                                <Alert severity={successStatus} sx={{ mt: 2 }}>
                                                    {responseMessage}
                                                </Alert>
                                            )}
                                            <Grid container spacing={2} sx={{ mt: 2 }}>
                                                <Grid item xs={12}>
                                                    <AnimateButton>
                                                        <Button
                                                            disableElevation
                                                            disabled={isSubmitting}
                                                            fullWidth
                                                            size="large"
                                                            type="submit"
                                                            variant="contained"
                                                            color="primary"
                                                            sx={{
                                                                backgroundColor: '#3cd2a5',
                                                                '&:hover': {
                                                                    backgroundColor: '#35b999'
                                                                }
                                                            }}
                                                        >
                                                            Submit
                                                        </Button>
                                                    </AnimateButton>
                                                </Grid>
                                            </Grid>
                                        </form>
                                    )}
                                </Formik>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
};

export default AssignPermissionsFormSubmit;
