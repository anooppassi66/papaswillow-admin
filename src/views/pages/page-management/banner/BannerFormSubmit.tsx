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
import { Field, Formik, FormikHelpers } from 'formik';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import { getBannerAdd, getBannerEdit } from 'api/services';
import { Alert, AlertColor, MenuItem, Select } from '@mui/material';
// import CoverImageUpload from '../../product/store/CoverImageUpload';
import LogoImageUpload from '../../product/store/LogoImageUpload';

import DeleteIcon from '@mui/icons-material/Delete';
//import { FormValues } from '../pages/PageFormSubmit';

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

export interface FormValues {
    id: number;
    bannerName: string;
    bannerImages: never[];
    bannerStatus: string;
    bannerPositions: string;
    bannerLink: string;
    deletCoverImages: never[];
}

const BannerFormSubmit = ({ ...others }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id } = useParams();
    const [successStatus, setSuccessStatus] = useState<AlertColor>();
    const [responceMessage, setResponceMessage] = useState('');
    const [pageTitel, setPageTitle] = useState('Add');
    const [coverImage, setCoverImage] = useState([]);
    const [deletCoverImage, setDeleteCoverImage] = useState([]);
    //const [errorStatus, setErrorStatus] = useState(false);

    const handleSubmit = async (values: FormValues) => {
        values.deletCoverImages = deletCoverImage;
        const formData = new FormData();
        values.bannerImages.forEach((file) => {
            formData.append('bannerImages', file);
        });
        console.log(values);
        Object.keys(values).forEach((key) => {
            if (key !== 'bannerImages') formData.append(key, values[key]);
        });
        try {
            const response = await getBannerAdd({
                module: 'homebanners',
                values: formData,
                id: values.id
            });
            console.log(response);
            if (response.status === 200) {
                setSuccessStatus('success');

                setTimeout(() => {
                    navigate('/banners');
                }, 1500);
            } else {
                setSuccessStatus('error');
            }
            setResponceMessage(response.message);
        } catch (err: any) {
            console.error(err);
        }

        // Handle form submission logic here
        // actions.setSubmitting(false); // Set submitting to false after submission
    };
    const [initialValues, setInitialValues] = useState({
        id: '',
        bannerName: '',
        bannerImages: [],
        bannerStatus: '',
        bannerPositions: '',
        bannerLink: ''
    });
    const handleGetById = async () => {
        if (id === undefined) return;
        try {
            const response = await getBannerEdit({ module: 'homebanners', id: parseInt(id) });
            console.log(response);
            if (response.status === 200) {
                setPageTitle('Edit');
                if (response.data.storeImages !== '') {
                    setCoverImage(response.data.bannerImages);
                }
                setInitialValues({
                    id: response.data.id,
                    bannerName: response.data.bannerName,
                    bannerImages: [],
                    bannerStatus: response.data.bannerStatus,
                    bannerPositions: response.data.bannerPositions,
                    bannerLink: response.data.bannerLink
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
                            <Link href="/banners">BANNER</Link>/ {pageTitel} BANNER
                        </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <Typography variant="h2">{pageTitel} Banner</Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                        <Card>
                            <Typography>Banner Information</Typography>
                            <CardContent>
                                <Formik
                                    enableReinitialize
                                    initialValues={initialValues}
                                    validationSchema={Yup.object().shape({
                                        bannerName: Yup.string().required('Banner Name is required'),
                                        bannerLink: Yup.string().required('Banner Link is required'),
                                        bannerPositions: Yup.string().required('Banner Position is required'),
                                        bannerStatus: Yup.string().required('Status is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values, setFieldValue }) => (
                                        <form noValidate onSubmit={handleSubmit} {...others}>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.bannerName && errors.bannerName)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Banner Name</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.bannerName}
                                                            name="bannerName"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.bannerName && errors.bannerName && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.bannerName}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl fullWidth error={Boolean(touched.bannerImages && errors.bannerImages)}>
                                                        <label htmlFor="outlined-adornment-email-register">Banner Image</label>
                                                        <Field name="bannerImages" component={LogoImageUpload} />
                                                        {/* {touched.bannerImages && errors.bannerImages && (
                                                            <FormHelperText error>{errors.bannerImages}</FormHelperText>
                                                        )} */}
                                                        {values.id > 0 && values.bannerImages.length == 0 && (
                                                            <CoverImage>
                                                                <Box
                                                                    position="relative"
                                                                    key={1}
                                                                    className="MuiBox-Container"
                                                                    alignItems={'center'}
                                                                >
                                                                    <Box
                                                                        component="img"
                                                                        src={coverImage}
                                                                        alt={`preview-1`}
                                                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                                    />
                                                                </Box>
                                                            </CoverImage>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container alignItems="flex-start" justifyContent="flex-start" spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.bannerLink && errors.bannerLink)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="outlined-adornment-email-register">Banner Link</label>
                                                        <OutlinedInput
                                                            id="outlined-adornment-email-register"
                                                            notched={true}
                                                            type="text"
                                                            value={values.bannerLink}
                                                            name="bannerLink"
                                                            onBlur={handleBlur}
                                                            onChange={handleChange}
                                                            inputProps={{}}
                                                        />
                                                        {touched.bannerLink && errors.bannerLink && (
                                                            <FormHelperText error id="standard-weight-helper-text--register">
                                                                {errors.bannerLink}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                            </Grid>
                                            <Grid container spacing={2}>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.bannerPositions && errors.bannerPositions)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="bannerPositions-label">Banner Position</label>
                                                        <Select
                                                            labelId="bannerPositions-label"
                                                            name="bannerPositions"
                                                            value={values.bannerPositions}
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
                                                            <MenuItem value="slider">Slider</MenuItem>
                                                            <MenuItem value="ads1">Ads1</MenuItem>
                                                            <MenuItem value="ads2">Ads2</MenuItem>
                                                            <MenuItem value="ads3">Ads3</MenuItem>
                                                            <MenuItem value="ads4">Ads4</MenuItem>
                                                            <MenuItem value="ads5">Ads5</MenuItem>
                                                            <MenuItem value="ads6">Ads6</MenuItem>
                                                            <MenuItem value="ads7">Ads7</MenuItem>
                                                            <MenuItem value="ads8">Ads8</MenuItem>
                                                            <MenuItem value="ads9">Ads9</MenuItem>
                                                            <MenuItem value="ads10">Ads10</MenuItem>
                                                        </Select>
                                                        {touched.bannerPositions && errors.bannerPositions && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.bannerPositions}
                                                            </FormHelperText>
                                                        )}
                                                    </FormControl>
                                                </Grid>
                                                <Grid item xs={4}>
                                                    <FormControl
                                                        fullWidth
                                                        error={Boolean(touched.bannerStatus && errors.bannerStatus)}
                                                        sx={{ ...theme.typography.customInput }}
                                                    >
                                                        <label htmlFor="pageStatus-label">Status</label>
                                                        <Select
                                                            labelId="pageStatus-label"
                                                            name="bannerStatus"
                                                            value={values.bannerStatus}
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
                                                        {touched.bannerStatus && errors.bannerStatus && (
                                                            <FormHelperText error id="standard-weight-helper-text-password-register">
                                                                {errors.bannerStatus}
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
        </FormContainer>
    );
};

export default BannerFormSubmit;
