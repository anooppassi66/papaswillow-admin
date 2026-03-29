import React, { useEffect, useState } from 'react';
// import { Grid } from '@mui/material';
import { TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText, Autocomplete, Chip } from '@mui/material';
import { useField, Field, useFormikContext } from 'formik';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { getProductListData } from 'api/services';

const ProductCollections: React.FC = () => {
    // const [firstNameField, firstNameMeta] = useField('firstName');
    const [options, setOptions] = useState([]);

    const [selectedOptions, setSelectedOptions] = useState([]);
    const [collectionsField, collectionsMeta, collectionsHelpers] = useField('collections');
    const { setFieldValue, setFieldTouched, values } = useFormikContext();

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productcollection'
                });
                if (response.status === 200) {
                    let updatedData = response.data.data.map((item) => {
                        return {
                            ...item,
                            collectionId: item.id
                        };
                    });
                    setOptions(updatedData);
                }
            } catch (error) {
                console.error('Failed to fetch countries:', error);
            }
        };
        fetchOptions();
    }, []);

    useEffect(() => {
        const initialSelectedOptions = collectionsField.value
            .map((tag) => options.find((option) => option.collectionId === tag.collectionId))
            .filter((option) => option !== undefined);
        setSelectedOptions(initialSelectedOptions);
    }, [collectionsField.value, options]);
    console.log(selectedOptions);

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
                        Collections
                    </Typography>
                    <CardContent>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}>
                            {/* <input {...firstNameField} id="outlined-search-collection" /> */}

                            {/* <TextField {...firstNameField} fullWidth id="outlined-search-collection" placeholder="Search for collections" />
                            {firstNameMeta.touched && firstNameMeta.error ? <FormHelperText>{firstNameMeta.error}</FormHelperText> : null} */}

                            <Autocomplete
                                multiple
                                options={options}
                                getOptionLabel={(option) => option.productCollectionName}
                                value={selectedOptions}
                                onChange={(event, newValue) => {
                                    setSelectedOptions(newValue);
                                    setFieldValue('collections', newValue);
                                }}
                                renderTags={(tagValue, getTagProps) =>
                                    tagValue.map((option, index) => (
                                        <Chip label={option.productCollectionName} {...getTagProps({ index })} />
                                    ))
                                }
                                renderInput={(params) => (
                                    <TextField {...params} variant="outlined" label="" placeholder="Select Collections" />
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

export default ProductCollections;
