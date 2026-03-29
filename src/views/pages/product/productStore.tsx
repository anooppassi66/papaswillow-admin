import React, { useEffect, useState } from 'react';
// import { Grid } from '@mui/material';
import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { useField, Field, ErrorMessage } from 'formik';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
// import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { getProductListData } from 'api/services';

const ProductStore = () => {
    const [storeIdField, storeIdMeta, storeIdHelpers] = useField('storeId');
    const [store, setStore] = useState([]);

    const fetchStore = async () => {
        try {
            const response = await getProductListData({
                parent_module: 'adminproduct',
                module: 'store'
            });
            if (response.status === 200) {
                setStore(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch countries:', error);
        }
    };
    useEffect(() => {
        fetchStore();
    }, []);
    // useEffect(() => {
    //     if (props.values.storeId !== storeIdField.value) {
    //         storeIdHelpers.setValue(props.values.storeId);
    //     }
    // }, [props.values]);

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
                    Product Store
                </Typography>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <FormControl fullWidth error={Boolean(storeIdMeta.touched && storeIdMeta.error)}>
                                <label
                                    htmlFor="country-label"
                                    style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                >
                                    Store
                                </label>
                                <InputLabel shrink={true} id="country-label" sx={{ display: 'none' }}>
                                    Store
                                </InputLabel>
                                <Select
                                    labelId="country-label"
                                    {...storeIdField}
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
                                    {store &&
                                        store.map((st: any) => (
                                            <MenuItem key={st.id} value={st.id}>
                                                {st.storeName}
                                            </MenuItem>
                                        ))}
                                </Select>
                                <FormHelperText sx={{ marginLeft: '0px' }}>
                                    {storeIdMeta.touched && storeIdMeta.error ? storeIdMeta.error : null}
                                </FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ProductStore;
