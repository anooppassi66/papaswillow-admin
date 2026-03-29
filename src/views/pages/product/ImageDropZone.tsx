import React, { useState, useCallback } from 'react';
import { styled } from '@mui/system';
import { useDropzone } from 'react-dropzone';
import { Box, Typography, Grid, IconButton } from '@mui/material';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import DeleteIcon from '@mui/icons-material/Delete';

const ProductImage = styled(Box)(() => ({
    '.MuiCard-root':{
        border: '1px solid rgba(255,255,255,0.3)', 
        borderRadius: '3px',
        '.MuiTypography-body1':{
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        }
     },
    'label': {
        cursor:'pointer',
        display: 'block',
        width:'100%'
    },
    '.MuiBox-Container':{
        width: 'calc(100% - 10px)',
        height:'100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        border:'1px solid #3dd2a5',
        display:'flex',
        marginBottom:'10px',
        '.MuiIconButton-root':{
            position: 'absolute',
            top: '4px',
            right: '4px',
            color: '#3c3c3c',
            padding:'6px',
            background: '#c4c4c4!important'
        }
    }
}));

const ImageDropZone = ({ field, form }) => {
    const [files, setFiles] = useState([]);

    const onDrop = useCallback(
        (acceptedFiles) => {
            setFiles(acceptedFiles.map(file => Object.assign(file, {
                preview: URL.createObjectURL(file)
            })));
            form.setFieldValue(field.name, acceptedFiles);
        },
        [form, field.name]
    );

    const handleRemoveFile = (file) => {
        const newFiles = files.filter(f => f !== file);
        setFiles(newFiles);
        form.setFieldValue(field.name, newFiles);
    };

    const { getRootProps, getInputProps } = useDropzone({
        accept: 'image/*',
        onDrop
    });

    return (
        <ProductImage>
            <Card>
                <Typography>
                    Media
                </Typography>
                <CardContent>
                    <Box
                        {...getRootProps()}
                        sx={{
                            border: '1px dashed rgba(255,255,255,0.75)',
                            borderRadius: '4px',
                            padding: '16px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            backgroundColor: 'rgba(255,255,255,0.20)',
                        }}
                    >
                        <input {...getInputProps()} />
                        <Typography variant="h6" sx={{color:'rgba(255, 255, 255, 0.75)'}}>
                            Drag 'n' drop some files here, or click to select files
                        </Typography>
                    </Box>
                    {files.length > 0 && (
                        <Grid container spacing={2} sx={{ marginTop: '16px' }}>
                            {files.map((file) => (
                                <Grid item xs={3} key={file.name}>
                                    <Box position="relative" className="MuiBox-Container" alignItems={'center'}>
                                        <img src={file.preview} alt={file.name} 
                                        style={{ width: '100%',height: '100%',objectFit: 'contain' }} />
                                        <IconButton onClick={() => handleRemoveFile(file)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </CardContent>
            </Card>
        </ProductImage>
    );
};

export default ImageDropZone;
