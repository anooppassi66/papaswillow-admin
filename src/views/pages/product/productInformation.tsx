import React, { useEffect, useState } from 'react';
// material-ui
// import { useTheme } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import ReactQuill from 'react-quill';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useField, useFormikContext } from 'formik';

// project imports

import TextField from '@mui/material/TextField';
import { FormControl, FormHelperText } from '@mui/material';
import { FormValues } from './productFormSubmit';

const ProductInformation = () => {
    const [nameField, nameMeta, nameHelpers] = useField('name');
    const [contentField, contentMeta, contentHelpers] = useField('content');
    // const [idField, idMeta, idHelpers] = useField('id');
    const [descriptionField, descriptionMeta, descriptionHelpers] = useField('description');
    const [text, setText] = useState(descriptionField.value || '');
    const { values } = useFormikContext();

    const handleChange = (value: any) => {
        //setText(value);
        descriptionHelpers.setValue(value);
    };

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
                        Product Information
                    </Typography>
                    <CardContent>
                        <Grid container sx={{ marginBottom: 2 }}>
                            <Grid item xs={12}>
                                <FormControl fullWidth error={Boolean(nameMeta.touched && nameMeta.error)}>
                                    <label
                                        htmlFor="title"
                                        style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                    >
                                        Title
                                    </label>
                                    <TextField
                                        {...nameField}
                                        fullWidth
                                        error={Boolean(nameMeta.touched && nameMeta.error)}
                                        id="outlined-search-collection"
                                        placeholder="Name"
                                    />
                                    {nameMeta.touched && nameMeta.error ? <FormHelperText error>{nameMeta.error}</FormHelperText> : null}
                                </FormControl>
                            </Grid>
                        </Grid>
                        {/* <Grid container sx={{ marginBottom: 2 }}>
                            <Grid item xs={12}>
                                <FormControl fullWidth error={Boolean(contentMeta.touched && contentMeta.error)}>
                                    <label
                                        htmlFor="content"
                                        style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                    >
                                        Content
                                    </label>
                                    <TextField
                                        {...contentField}
                                        fullWidth
                                        multiline
                                        error={Boolean(contentMeta.touched && contentMeta.error)}
                                        id="outlined-search-collection"
                                        placeholder="Content"
                                    />
                                    {contentMeta.touched && contentMeta.error ? (
                                        <FormHelperText error>{contentMeta.error}</FormHelperText>
                                    ) : null}
                                </FormControl>
                            </Grid>
                        </Grid> */}
                        <Grid container sx={{ marginBottom: 2 }}>
                            <Grid item xs={12} sm={12}>
                                <Typography sx={{ fontSize: 14, marginBottom: 1, color: 'rgba(255, 255, 255, 0.75)' }}>
                                    Description
                                </Typography>
                                <Box sx={{ height: 400 }}>
                                    <ReactQuill
                                        //value={text}
                                        value={values?.description || ''}
                                        onChange={handleChange}
                                        //error={Boolean(descriptionMeta.touched && descriptionMeta.error)}
                                        theme="snow"
                                        placeholder="Write something amazing..."
                                        style={{ height: '100%', paddingBottom: '40px', marginBottom: '5px' }}
                                    />
                                    {descriptionMeta.touched && descriptionMeta.error && (
                                        <FormHelperText error>{descriptionMeta.error}</FormHelperText>
                                    )}
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
        </>
    );
};

export default ProductInformation;
