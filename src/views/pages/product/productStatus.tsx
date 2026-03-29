import React, { useEffect } from 'react';
// import { Grid } from '@mui/material';
import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { useField, Field, ErrorMessage } from 'formik';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
// import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { useParams } from 'react-router';
import { FormValues } from './productFormSubmit';
// import { values } from 'lodash-es';

interface ProductInformationProps {
    values: FormValues;
    // handleChange: (e: React.ChangeEvent<any>) => void;
    setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void;
}
const ProductStatus = () => {
    const [statusField, statusMeta, statusHelpers] = useField('status');
    const { id } = useParams();

    // useEffect(() => {
    //     if (values.status !== statusField.value) {
    //         statusHelpers.setValue(values.status);
    //     }
    // }, [values]);

    return (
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
                    Product Status
                </Typography>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <FormControl fullWidth error={Boolean(statusMeta.touched && statusMeta.error)}>
                                <label
                                    htmlFor="country-label"
                                    style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                >
                                    Status
                                </label>
                                <InputLabel shrink={true} id="country-label" sx={{ display: 'none' }}>
                                    Status
                                </InputLabel>
                                <Select
                                    labelId="country-label"
                                    {...statusField}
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
                                    <MenuItem value="inactive">In Active</MenuItem>
                                </Select>
                                <FormHelperText sx={{ marginLeft: '0px' }}>
                                    {statusMeta.touched && statusMeta.error ? statusMeta.error : null}
                                </FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ProductStatus;
