import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { Box, Grid, IconButton } from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import { FieldProps } from 'formik';

const LogoImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    borderRadius: '4px',
    'label': {
        cursor:'pointer',
        display: 'block',
        width:'100%',
        color:'#fff'
    },
    '.MuiBox-Container':{
        width: '140px',
        height:'100px',
        padding: '10px',
        borderRadius: '5px',
        background: '#fff',
        border:'1px solid #3dd2a5',
        display:'flex'
    }
}));

interface ImageUploadProps1 extends FieldProps {
    form: {
        setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void;
    };
}

const LogoImageUpload: React.FC<ImageUploadProps1> = ({ field, form }) => {
    const [previews, setPreviews] = useState<string[]>([]);

    useEffect(() => {
        // Update previews when field value changes

        const filePreviews = field.value.map((file: File) => URL.createObjectURL(file));
        setPreviews(filePreviews);

        // Clean up object URLs
        return () => {
            filePreviews.forEach((url: string) => URL.revokeObjectURL(url));
        };
    }, [field.value]);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;

        field.value = [];

        if (files) {
            const selectedFilesArray = Array.from(files);
            form.setFieldValue(field.name, [...field.value, ...selectedFilesArray]);
        }
    };

    // const handleRemoveImage = (index: number) => {
    //     const newFiles = field.value.filter((_: File, i: number) => i !== index);
    //     form.setFieldValue(field.name, newFiles);
    // };

    return (
        <LogoImage>
            <input accept="image/*" style={{ display: 'none' }} id="icon-button-file" type="file" onChange={handleImageChange} />
            <label htmlFor="icon-button-file">
                Browse Files
                <IconButton color="primary" aria-label="upload picture" component="span">
                    <PhotoCamera />
                </IconButton>
            </label>
            <Grid container>
                {previews.map((preview, index) => (
                    <Grid item xs={12} key={index}>
                        <Box position="relative" className="MuiBox-Container" alignItems={'center'} justifyContent={'center'}>
                            <Box component="img" src={preview} alt={`preview-${index}`} sx={{ maxWidth: '100%',maxHeight:100 }} />
                            {/* <IconButton
                                aria-label="delete"
                                onClick={() => handleRemoveImage(index)}
                                sx={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    bgcolor: 'rgba(255, 255, 255, 0.5)'
                                }}
                            >
                                <DeleteIcon />
                            </IconButton> */}
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </LogoImage>
    );
};

export default LogoImageUpload;
