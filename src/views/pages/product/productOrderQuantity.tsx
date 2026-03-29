import React, { useEffect } from 'react';
import { styled } from '@mui/system';
// material-ui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { FormControl, FormHelperText, TextField } from '@mui/material';
import { useField } from 'formik';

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
        },
        '.label-head': {
            color: 'rgba(255, 255, 255, 0.75)',
            display: 'block',
            marginBottom: '6px'
        }
    }
}));

// ===========================|| User Form Submit ||=========================== //

const ProductOrderQuantity = () => {
    // const [valueBasic, setValueBasic] = React.useState<Date | null>(new Date());

    const [minimumOrderQuantityField, minimumOrderQuantityMeta, minimumOrderQuantityHelpers] = useField('minimumOrderQuantity');
    const [maximumOrderQuantityField, maximumOrderQuantityMeta, maximumOrderQuantityHelpers] = useField('maximumOrderQuantity');
    // useEffect(() => {
    //     if (props.values.minimumOrderQuantity !== minimumOrderQuantityField.value) {
    //         minimumOrderQuantityHelpers.setValue(props.values.minimumOrderQuantity);
    //     }
    //     if (props.values.maximumOrderQuantity !== maximumOrderQuantityField.value) {
    //         maximumOrderQuantityHelpers.setValue(props.values.maximumOrderQuantity);
    //     }
    // }, []);
    return (
        <FormContainer>
            <Box sx={{ mb: 2 }}>
                <Card>
                    <Typography>Order Quantity</Typography>
                    <CardContent>
                        <Grid container alignItems="center" spacing={2}>
                            <Grid item xs={12}>
                                <FormControl fullWidth error={Boolean(minimumOrderQuantityMeta.touched && minimumOrderQuantityMeta.error)}>
                                    <label htmlFor="quantity" className="label-head">
                                        Minimum Order Quantity
                                    </label>
                                    <TextField
                                        {...minimumOrderQuantityField}
                                        fullWidth
                                        error={Boolean(minimumOrderQuantityMeta.touched && minimumOrderQuantityMeta.error)}
                                        id="outlined-quantity"
                                        placeholder="Minimum Order Quantity"
                                    />
                                    {minimumOrderQuantityMeta.touched && minimumOrderQuantityMeta.error ? (
                                        <FormHelperText>{minimumOrderQuantityMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth error={Boolean(maximumOrderQuantityMeta.touched && maximumOrderQuantityMeta.error)}>
                                    <label htmlFor="quantity" className="label-head">
                                        Maximum Order Quantity
                                    </label>
                                    <TextField
                                        {...maximumOrderQuantityField}
                                        fullWidth
                                        error={Boolean(maximumOrderQuantityMeta.touched && maximumOrderQuantityMeta.error)}
                                        id="outlined-quantity"
                                        placeholder=" Maximum Order Quantity"
                                    />
                                    {maximumOrderQuantityMeta.touched && maximumOrderQuantityMeta.error ? (
                                        <FormHelperText>{maximumOrderQuantityMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>
                        </Grid>
                    </CardContent>
                    {/* <CardContent>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}>
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <DatePicker
                                    label="Select Date"
                                    format="dd/MM/yyyy"
                                    slotProps={{ textField: { fullWidth: true } }}
                                    value={valueBasic}
                                    onChange={(newValue: Date | null) => {
                                        setValueBasic(newValue);
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}> */}
                    {/* <TextField {...tagsField} fullWidth id="outlined-search-collection" placeholder="Search for Tags" /> */}
                    {/* {tagsMeta.touched && tagsMeta.error ? <div>{tagsMeta.error}</div> : null}
                            <TagsInput selectedTags={selectedTags} tags={['Production']} />
                        </Grid>
                        <Grid item xs={12}>
                            <Link href="/">View all tags</Link>
                        </Grid>
                    </CardContent> */}
                </Card>
            </Box>
        </FormContainer>
    );
};

export default ProductOrderQuantity;
