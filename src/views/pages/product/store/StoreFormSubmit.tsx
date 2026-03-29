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
import { Alert, IconButton, MenuItem, Select, Stack } from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

import { getLocationsEdit, getLocationsListData, getProductEdit, getStoreAdd } from 'api/services';
import LogoImageUpload from './LogoImageUpload';
import CoverImageUpload from './CoverImageUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import Loader from 'ui-component/Loader';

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

const LogoImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
    '.MuiBox-Container': {
        width: '140px',
        height: '100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        border: '1px solid #3dd2a5',
        display: 'flex',
        marginBottom: '10px'
    }
}));

const CoverImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    marginTop: '10px',
    borderRadius: '4px',
    '.MuiBox-Container': {
        width: 'calc(33.3% - 10px)',
        height: '100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        border: '1px solid #3dd2a5',
        float: 'left',
        marginBottom: '10px',
        marginRight: '10px',
        '.MuiIconButton-root': {
            position: 'absolute',
            top: '4px',
            right: '4px',
            color: '#3c3c3c',
            padding: '6px',
            background: '#c4c4c4!important'
        }
    }
}));

// ===========================|| FIREBASE - REGISTER ||=========================== //

export interface FormValues {
    deletCoverImages: never[];
    id: number;
    storeName: string;
    storeUrl: string;
    storePhone: string;
    storeEmail: string;
    storeDesc: string;
    storeContent: string;
    storeCountry: string;
    storeState: string;
    storeCity: string;
    storeAddress: string;
    storeCompany: string;
    logo: never[];
    coverImage: never[];
    storeOwner: string;
    storeStatus: string;
}
const StoreFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();

    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const [content, setContent] = useState('');
    const [logoImage, setLogoImage] = useState('');
    const [coverImage, setCoverImage] = useState([]);
    const [deletCoverImage, setDeleteCoverImage] = useState([]);
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [citys, setCitys] = useState([]);
    const [storeOwners, setStoreOwners] = useState([]);
    const [pageTitel, setPageTitle] = useState('Add');
    const [loading, setLoading] = useState<boolean>(false);

    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues) => {
        values.storeContent = content;
        values.deletCoverImages = deletCoverImage;

        // Handle form submission logic here
        const formData = new FormData();
        values.logo.forEach((file) => {
            formData.append('logo', file);
        });
        values.coverImage.forEach((file) => {
            formData.append('coverImage', file);
        });
        console.log(values);
        Object.keys(values).forEach((key) => {
            if (key !== 'logo' && key !== 'coverImage') formData.append(key, values[key]);
        });
        console.log(formData);
        try {
            setLoading(true);
            const response = await getStoreAdd({
                module: 'store',
                values: formData,
                id: values.id
            });

            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage(response.message);
                setLoading(false);
                setTimeout(() => {
                    navigate('/product/store');
                }, 1500);
            } else {
                setLoading(false);
                setSuccessStatus('error');
                setResponceMessage(response.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const [initialValues, setInitialValues] = useState({
        id: 0,
        storeName: '',
        storeUrl: '',
        storePhone: '',
        storeEmail: '',
        storeDesc: '',
        storeContent: '',
        storeCountry: '',
        storeState: '',
        storeCity: '',
        storeAddress: '',
        storeCompany: '',
        logo: [],
        coverImage: [],
        deletCoverImages: [],
        storeOwner: '',
        storeStatus: ''
    });

    const handleChangeContent = (value: React.SetStateAction<string>) => {
        setContent(value);
    };

    const handleGetById = async () => {
        if (id === undefined) return;
        try {
            const response = await getProductEdit({ module: 'store', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                setContent(response.data.storeContent);
                setLogoImage(response.data.storeLogo);
                if (response.data.storeImages !== '') {
                    setCoverImage(JSON.parse(response.data.storeImages));
                }
                fetchStatesByCountry(response.data.storeCountry);
                fetchCitysByState(response.data.storeState);
                console.log('re render');
                setInitialValues({
                    id: response.data.id,
                    storeName: response.data.storeName,
                    storeUrl: response.data.storeUrl,
                    storeEmail: response.data.storeEmail,
                    storePhone: response.data.storePhone,
                    storeDesc: response.data.storeDesc,
                    storeContent: response.data.storeContent,
                    storeCountry: response.data.storeCountry,
                    storeState: response.data.storeState,
                    storeCity: response.data.storeCity,
                    storeAddress: response.data.storeAddress,
                    storeCompany: response.data.storeCompany,
                    coverImage: [],
                    logo: [],
                    deletCoverImages: [],
                    storeStatus: response.data.storeStatus,
                    storeOwner: response.data.storeOwner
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
    // var delImage = [];
    const handleRemoveImage = (index: number) => {
        const newFiles = coverImage.filter((_, i) => i === index);
        console.log('New files to delete:', newFiles);

        // Add the file to deleteCoverImage
        setDeleteCoverImage((prevDelImage) => {
            const updatedDelImage = [...prevDelImage, ...newFiles];
            console.log('Updated deleteCoverImage:', updatedDelImage);
            return updatedDelImage;
        });

        const newImages = [...coverImage];
        newImages.splice(index, 1);
        setCoverImage(newImages);
    };
    const fetchCountries = async () => {
        try {
            const response = await getLocationsListData({
                parent_module: 'locations',
                module: 'countries'
            });
            if (response.status === 200) {
                setCountries(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch countries:', error);
        }
    };
    const fetchStoreOwners = async () => {
        try {
            const response = await getLocationsListData({
                parent_module: 'locations',
                module: 'usersByRole/vendor'
            });
            console.log(response);
            if (response.status === 200) {
                setStoreOwners(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch Store Owners:', error);
        }
    };

    useEffect(() => {
        fetchCountries();
    }, []);
    useEffect(() => {
        fetchStoreOwners();
    }, []);

    const fetchStatesByCountry = async (storeCountry: any) => {
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'statesByCountry', id: storeCountry });
            if (response.status === 200) {
                setStates(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch states:', error);
        }
    };

    const fetchCitysByState = async (storeState: any) => {
        try {
            const response = await getLocationsEdit({ parent_module: 'locations', module: 'citiesByState', id: storeState });
            if (response.status === 200) {
                setCitys(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch Citys:', error);
        }
    };

    // useEffect(() => {
    //     if (initialValues.storeCountry) {

    //     }
    // }, [initialValues.storeCountry]);

    const handleChangeCountry = (country: string) => {
        fetchStatesByCountry(country);
    };

    const handleChangeState = (state: string) => {
        fetchCitysByState(state);
    };

    return (
        <FormContainer>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1">
                            <Link href="/product/store">STORE</Link>/ {pageTitel} STORE
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} STORE</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Store Collection Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        storeName: Yup.string().required('Store Name is required'),
                                        storeUrl: Yup.string().required('Shop Url is required'),
                                        storePhone: Yup.string().required('phone is required'),
                                        storeEmail: Yup.string().email('Invalid email address').required('Email is required'),
                                        storeDesc: Yup.string().required('Description is required'),
                                        //content: Yup.string().required('Content is required'),
                                        storeCountry: Yup.string().required('Country is required'),
                                        storeState: Yup.string().required('State is required'),
                                        storeCity: Yup.string().required('City is required'),
                                        storeAddress: Yup.string().required('Address is required'),
                                        storeCompany: Yup.string().required('Company is required'),
                                        storeOwner: Yup.string().required('Store Owner is required'),
                                        storeStatus: Yup.string().required('Store Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeName && errors.storeName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Store Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storeName}
                                                            name="storeName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.storeName && errors.storeName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.storeName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeUrl && errors.storeUrl)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Shop Url</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storeUrl}
                                                            name="storeUrl"
                                                            label="storeUrl"
                                                            onBlur={handleBlur}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.storeUrl && errors.storeUrl && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeUrl}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeEmail && errors.storeEmail)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Email</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storeEmail}
                                                            name="storeEmail"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.storeEmail && errors.storeEmail && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.storeEmail}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storePhone && errors.storePhone)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Phone</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storePhone}
                                                            name="storePhone"
                                                            label="storePhone"
                                                            onBlur={handleBlur}
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                            }}
                                                        />
                                                        {touched.storePhone && errors.storePhone && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storePhone}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid>
                                                <FormControl
                                                    fullWidth
                                                    error={Boolean(touched.storeDesc && errors.storeDesc)}
                                                    sx={{ ...theme.typography.customInput }}
                                                >
                                                    <label htmlFor="outlined-adornment-password-register">Description</label>
                                                    <OutlinedInput
                                                        id="outlined-adornment-password-register"
                                                        notched={true}
                                                        type="text"
                                                        value={values.storeDesc}
                                                        name="storeDesc"
                                                        label="Description"
                                                        onBlur={handleBlur}
                                                        multiline
                                                        onChange={(e) => {
                                                            handleChange(e);
                                                        }}
                                                    />
                                                    {touched.storeDesc && errors.storeDesc && (
                                                        <FormHelperText error id="standard-weight-helper-text-password-register">
                                                            {errors.storeDesc}
                                                        </FormHelperText>
                                                    )}
                                                </FormControl>
                                            </Grid>
                                            <Grid container sx={{ marginBottom: 2 }}>
                                                <Grid item xs={12} sm={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeContent && errors.storeContent)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-store-content">Content</label>
                                                        <Box sx={{ height: 400 }}>
                                                            <ReactQuill
                                                                value={content}
                                                                onChange={(e) => {
                                                                    handleChangeContent(e);
                                                                }}
                                                                theme="snow"
                                                                placeholder="Write something amazing..."
                                                                style={{
                                                                    height: '100%',
                                                                    paddingBottom: '40px',
                                                                    marginBottom: '5px'
                                                                }}
                                                            />
                                                            {touched.storeContent && errors.storeContent && (
                                                                <FormHelperText error>{errors.storeContent}</FormHelperText>
                                                            )}
                                                        </Box>
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="center" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeCountry && errors.storeCountry)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="country-label">Country</label>
                                                        <Select
                                                            labelId="country-label"
                                                            name="storeCountry"
                                                            value={values.storeCountry}
                                                            onChange={(e) => {
                                                                const selectedCountry = e.target.value;
                                                                setFieldValue('storeCountry', selectedCountry);
                                                                handleChangeCountry(selectedCountry);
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
                                                            {countries &&
                                                                countries.map((country: any) => (
                                                                    <MenuItem key={country.id} value={country.id}>
                                                                        {country.countryName}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {touched.storeCountry && errors.storeCountry && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeCountry}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeState && errors.storeState)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="state-label">State</label>
                                                        <Select
                                                            labelId="state-label"
                                                            name="storeState"
                                                            value={values.storeState}
                                                            onChange={(e) => {
                                                                const selectedState = e.target.value;
                                                                setFieldValue('storeState', selectedState);
                                                                handleChangeState(selectedState);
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
                                                            {states.map((state) => (
                                                                <MenuItem key={state.id} value={state.id}>
                                                                    {state.stateName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.storeState && errors.storeState && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeState}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeCity && errors.storeCity)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="state-label">City</label>
                                                        <Select
                                                            labelId="state-label"
                                                            name="storeCity"
                                                            value={values.storeCity}
                                                            onChange={(e) => {
                                                                const selectedCity = e.target.value;
                                                                setFieldValue('storeCity', selectedCity);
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
                                                            {citys.map((city) => (
                                                                <MenuItem key={city.id} value={city.id}>
                                                                    {city.cityName}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {touched.storeCity && errors.storeCity && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeCity}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeAddress && errors.storeAddress)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Address</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storeAddress}
                                                            name="storeAddress"
                                                            label="address"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.storeAddress && errors.storeAddress && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeAddress}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start">
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeCompany && errors.storeCompany)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-password-register">Company</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-password-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.storeCompany}
                                                            name="storeCompany"
                                                            label="company"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                        />
                                                        {touched.storeCompany && errors.storeCompany && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeCompany}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(touched.logo && errors.logo)}>
                                                        <label htmlFor="outlined-adornment-password-register">Logo</label>
                                                        <Field name="logo" component={LogoImageUpload} />
                                                        {touched.logo && errors.logo && (
                                                            <FormHelperText error>{errors.logo}</FormHelperText>
                                                        )}

                                                        {values.id > 0 && values.logo.length == 0 && (
                                                            <LogoImage>
                                                                <Grid item xs={12}>
                                                                    <Box
                                                                        position="relative"
                                                                        className="MuiBox-Container"
                                                                        alignItems={'center'}
                                                                    >
                                                                        <Box
                                                                            component="img"
                                                                            src={logoImage}
                                                                            alt={`preview-1`}
                                                                            sx={{ maxWidth: '100%', maxHeight: 140 }}
                                                                        />
                                                                    </Box>
                                                                </Grid>
                                                            </LogoImage>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl fullWidth error={Boolean(touched.coverImage && errors.coverImage)}>
                                                        <label htmlFor="outlined-adornment-password-register">Cover Image</label>
                                                        <Field name="coverImage" component={CoverImageUpload} />
                                                        {touched.coverImage && errors.coverImage && (
                                                            <FormHelperText error>{errors.coverImage}</FormHelperText>
                                                        )}
                                                        {values.id > 0 && values.coverImage.length == 0 && (
                                                            <CoverImage>
                                                                {coverImage.map((preview, index) => (
                                                                    <Box
                                                                        position="relative"
                                                                        key={index}
                                                                        className="MuiBox-Container"
                                                                        alignItems={'center'}
                                                                    >
                                                                        <Box
                                                                            component="img"
                                                                            src={preview}
                                                                            alt={`preview-${index}`}
                                                                            sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                                        />
                                                                        <IconButton
                                                                            aria-label="delete"
                                                                            onClick={() => handleRemoveImage(index)}
                                                                        >
                                                                            <DeleteIcon />
                                                                        </IconButton>
                                                                    </Box>
                                                                ))}
                                                            </CoverImage>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeStatus && errors.storeStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="roleStatus-label">Status</label>
                                                        <Select
                                                            labelId="roleStatus-label"
                                                            name="storeStatus"
                                                            value={values.storeStatus}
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
                                                        {touched.storeStatus && errors.storeStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeStatus}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.storeOwner && errors.storeOwner)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="state-label">Store Owner</label>
                                                        <Select
                                                            labelId="state-label"
                                                            name="storeOwner"
                                                            value={values.storeOwner}
                                                            onChange={(e) => {
                                                                const selectedOwner = e.target.value;
                                                                setFieldValue('storeOwner', selectedOwner);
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
                                                            {storeOwners &&
                                                                storeOwners.map((owner) => (
                                                                    <MenuItem key={owner.id} value={owner.id}>
                                                                        {owner.name}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {touched.storeOwner && errors.storeOwner && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.storeOwner}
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
                                        {responceMessage}
                                    </Alert>
                                )}
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
            {loading && (
                <Stack>
                    <Loader />
                </Stack>
            )}
        </FormContainer>
    );
};

export default StoreFormSubmit;
