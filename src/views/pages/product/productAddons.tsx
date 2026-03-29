import React, { useEffect, useState } from 'react';
// import { Grid } from '@mui/material';
import { TextField, Autocomplete, Chip } from '@mui/material';
import { useField, useFormikContext } from 'formik';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { getProductListData } from 'api/services';

const ProductAddons = () => {
    const [options, setOptions] = useState([]);

    const [selectedOptions, setSelectedOptions] = useState([]);
    const [addonsField, addonsMeta, addonsHelpers] = useField('addons');
    const { setFieldValue, setFieldTouched, values } = useFormikContext();
    //const { setFieldValue } = useFormikContext();

    useEffect(() => {
        const fetchAddonsOptions = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'products'
                });

                //if (response.status === 200) {
                let updatedData = response.data.map((item) => {
                    return {
                        productName: item.name,
                        id: item.id,
                        productId: item.id
                    };
                });
                setOptions(updatedData);
                // }
            } catch (error) {
                console.error('Failed to fetch countries:', error);
            }
        };
        fetchAddonsOptions();
    }, []);

    useEffect(() => {
        if (addonsField.value && options) {
            const initialSelectedOptions = addonsField.value
                ?.map((tag: { productId: any }) => options?.find((option) => option?.id === tag.productId))
                .filter((option) => option !== undefined); // Remove undefined values
            setSelectedOptions(initialSelectedOptions ?? []);
        } else {
            setSelectedOptions([]); // Reset if dependencies are not valid
        }
    }, [addonsField.value, options]);

    return (
        <>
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
                        Product Addons
                    </Typography>
                    <CardContent>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}>
                            {/* <input {...firstNameField} id="outlined-search-collection" /> */}

                            {/* <TextField {...firstNameField} fullWidth id="outlined-search-collection" placeholder="Search for collections" />
                            {firstNameMeta.touched && firstNameMeta.error ? <FormHelperText>{firstNameMeta.error}</FormHelperText> : null} */}

                            <Autocomplete
                                multiple
                                options={options}
                                name="addons"
                                getOptionLabel={(option) => option.productName}
                                value={selectedOptions}
                                onChange={(event, newValue) => {
                                    setSelectedOptions(newValue);
                                    setFieldValue('addons', newValue);
                                }}
                                renderTags={(tagValue, getTagProps) =>
                                    tagValue.map((option, index) => <Chip label={option.productName} {...getTagProps({ index })} />)
                                }
                                renderOption={(props, option, { selected }) => (
                                    <li
                                        {...props}
                                        style={{
                                            pointerEvents: selected ? 'none' : 'auto'
                                        }}
                                    >
                                        {option.productName}
                                    </li>
                                )}
                                renderInput={(params) => (
                                    <TextField {...params} variant="outlined" label="" placeholder="Select Product Addons" />
                                )}
                            />
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
            {/* <div>
                <label>First Name</label>
                <input {...firstNameField} />
                {firstNameMeta.touched && firstNameMeta.error ? <div>{firstNameMeta.error}</div> : null}
            </div>
            <div>
                <label>Last Name</label>
                <input {...lastNameField} />
                {lastNameMeta.touched && lastNameMeta.error ? <div>{lastNameMeta.error}</div> : null}
            </div>
            <div>
                <label>Email</label>
                <input {...emailField} />
                {emailMeta.touched && emailMeta.error ? <div>{emailMeta.error}</div> : null}
            </div> */}
        </>
    );
};

export default ProductAddons;
