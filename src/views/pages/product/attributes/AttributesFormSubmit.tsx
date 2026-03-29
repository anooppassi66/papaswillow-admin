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
import { AddCircleOutline } from '@mui/icons-material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import Select from '@mui/material/Select';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import 'react-quill/dist/quill.snow.css';
import { getProductEdit, getProductsAdd } from 'api/services';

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

const AttributesFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();

    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');

    const [rows, setRows] = useState([{ id: 1, title: '', color: '', isDefault: '' }]);

    const handleAddRow = () => {
        setRows([...rows, { id: rows.length + 1, title: '', color: '', isDefault: '' }]);
    };

    const handleRemoveRow = (index) => {
        const newRows = rows.filter((_, i) => i !== index);
        setRows(newRows);
    };

    const handleRadioChange = (selectedIndex) => {
        const updatedRows = rows.map((row, index) => ({
            ...row,
            isDefault: index === selectedIndex
        }));
        setRows(updatedRows);
    };

    const handleInputChange = (index, event) => {
        const { name, value, type } = event.target;
        const newRows = [...rows];
        if (type === 'radio') {
            newRows.forEach((row, i) => {
                row.isDefault = i === index;
            });
        } else {
            newRows[index][name] = value;
        }
        setRows(newRows);
    };

    const handleColorChange = (index, color) => {
        const newRows = [...rows];
        newRows[index].color = color.hex;
        setRows(newRows);
    };

    const handleSubmit = async (values: FormValues) => {
        values.attributeContent = rows;

        try {
            const response = await getProductsAdd({
                module: 'productattributes',
                values: values,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setTimeout(() => {
                    navigate('/product/attributes');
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
        attributeContent: [],
        attributeName: '',
        attributeDesc: '',
        attributeStatus: ''
    });

    const handleGetById = async () => {
        try {
            const response = await getProductEdit({ module: 'productattributes', id: id });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.attributeContent != '') {
                    setRows(JSON.parse(response.data.attributeContent));
                }

                if (response.data.isNeverExpired === 'Y') setChecked(true);
                setInitialValues({
                    id: response.data.id,
                    attributeName: response.data.attributeName,
                    attributeDesc: response.data.attributeDesc,
                    attributeStatus: response.data.attributeStatus,
                    attributeContent: response.data.attributeContent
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

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/product/attributes">ATTRIBUTES</Link>/ {pageTitel} ATTRIBUTES
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} ATTRIBUTES</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Attributes Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        attributeName: Yup.string().required('Coupon Code is required'),
                                        attributeDesc: Yup.string().required('Description is required'),
                                        attributeStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.attributeName && errors.attributeName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Attributes Title</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.attributeName}
                                                            name="attributeName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                            disabled={values.id !== ''}
                                                        />
                                                        {touched.attributeName && errors.attributeName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.attributeName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.attributeStatus && errors.attributeStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Status</label>
                                                        <Select
                                                            labelId="roleStatus-label"
                                                            name="attributeStatus"
                                                            value={values.attributeStatus}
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
                                                        {touched.attributeStatus && errors.attributeStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.attributeStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>

                                            <Grid>
                                                <FormControl
                                                    fullWidth
                                                    error={Boolean(touched.attributeDesc && errors.attributeDesc)}
                                                    sx={{ ...theme.typography.customInput }}
                                                >
                                                    <label htmlFor="outlined-adornment-password-register">Description</label>
                                                    <OutlinedInput
                                                        id="outlined-adornment-password-register"
                                                        notched={true}
                                                        type="text"
                                                        value={values.attributeDesc}
                                                        name="attributeDesc"
                                                        label="Description"
                                                        onBlur={handleBlur}
                                                        multiline
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.attributeDesc && errors.attributeDesc && (
                                                        <FormHelperText error id="standard-weight-helper-text-password-register">
                                                            {errors.attributeDesc}
                                                        </FormHelperText>
                                                    )}
                                                </FormControl>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start">
                                                <Grid item xs={12}>
                                                    <TableContainer>
                                                        <Table>
                                                            <TableHead>
                                                                <TableRow>
                                                                    <TableCell style={{ width: '15%' }}>IS DEFAULT?</TableCell>
                                                                    <TableCell style={{ width: '50%' }}>Title</TableCell>
                                                                    <TableCell style={{ width: '20%' }}>Color</TableCell>
                                                                    <TableCell style={{ width: '15%' }}>Actions</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {rows.map((row, index) => (
                                                                    <TableRow key={index}>
                                                                        <TableCell style={{ width: '15%' }}>
                                                                            <Radio
                                                                                checked={row.isDefault}
                                                                                onChange={(e) => handleRadioChange(index)}
                                                                                value="isDefault"
                                                                                name={`isDefault${index}`}
                                                                                inputProps={{ 'aria-label': 'default' }}
                                                                            />
                                                                        </TableCell>
                                                                        <TableCell style={{ width: '50%' }}>
                                                                            <TextField
                                                                                style={{ width: '100%' }}
                                                                                name="title"
                                                                                value={row.title}
                                                                                onChange={(event) => handleInputChange(index, event)}
                                                                            />
                                                                        </TableCell>
                                                                        <TableCell style={{ width: '20%' }}>
                                                                            <Box sx={{ position: 'relative', display: 'inline-block' }}>
                                                                                <TextField
                                                                                    name="color"
                                                                                    value={row.color}
                                                                                    onClick={() =>
                                                                                        document
                                                                                            .getElementById(`color-picker-${index}`)
                                                                                            .click()
                                                                                    }
                                                                                    readOnly
                                                                                    autoComplete="off"
                                                                                    sx={{ width: 120 }}
                                                                                />
                                                                                <Box
                                                                                    sx={{
                                                                                        position: 'absolute',
                                                                                        top: '7px',
                                                                                        right: '10px',
                                                                                        zIndex: 1
                                                                                    }}
                                                                                >
                                                                                    <input
                                                                                        id={`color-picker-${index}`}
                                                                                        type="color"
                                                                                        style={{
                                                                                            display: 'block',
                                                                                            border: 'none',
                                                                                            padding: 0,
                                                                                            margin: 0,
                                                                                            width: '27px'
                                                                                        }}
                                                                                        value={row.color}
                                                                                        onChange={(event) =>
                                                                                            handleColorChange(index, {
                                                                                                hex: event.target.value
                                                                                            })
                                                                                        }
                                                                                    />
                                                                                </Box>
                                                                            </Box>
                                                                        </TableCell>
                                                                        <TableCell style={{ width: '15%' }}>
                                                                            <Button
                                                                                onClick={() => handleRemoveRow(index)}
                                                                                variant="contained"
                                                                                color="error"
                                                                            >
                                                                                <IconButton sx={{ padding: '0px', color: '#fff' }}>
                                                                                    <DeleteOutlineOutlinedIcon />
                                                                                </IconButton>
                                                                            </Button>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                ))}
                                                            </TableBody>
                                                            <TableFooter>
                                                                <TableRow>
                                                                    <TableCell colSpan={4} align="right" sx={{ paddingRight: '30px' }}>
                                                                        <Button onClick={handleAddRow} variant="contained" color="primary">
                                                                            Add Row
                                                                            <IconButton sx={{ padding: '0px 0px 0px 5px' }}>
                                                                                <AddCircleOutline />
                                                                            </IconButton>
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            </TableFooter>
                                                        </Table>
                                                    </TableContainer>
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

export default AttributesFormSubmit;
