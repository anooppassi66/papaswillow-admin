import React, { useState, useEffect } from 'react';
import { styled } from '@mui/system';
import { Box, Grid, IconButton } from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import DeleteIcon from '@mui/icons-material/Delete';
import { FieldProps } from 'formik';

const CoverImage = styled(Box)(() => ({
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '10px 16px',
    borderRadius: '4px',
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

interface ImageUploadProps extends FieldProps {
    form: {
        setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void;
    };
}

const CoverImageUpload: React.FC<ImageUploadProps> = ({ field, form }) => {
    const [previews, setPreviews] = useState<string[]>([]);
    console.log('CoverImage componenet');
    console.log(field);
    useEffect(() => {
        console.log(field.value);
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

        if (files) {
            const selectedFilesArray = Array.from(files);
            console.log(field.name + '----' + field.value + '))))))))' + selectedFilesArray);
            form.setFieldValue(field.name, [...field.value, ...selectedFilesArray]);
        }
    };

    const handleRemoveImage = (index: number) => {
        const newFiles = field.value.filter((_: File, i: number) => i !== index);
        form.setFieldValue(field.name, newFiles);
    };

    return (
        <CoverImage>
            <input
                accept="image/*"
                style={{ display: 'none' }}
                id="icon-button-file_cover"
                type="file"
                multiple
                onChange={handleImageChange}
            />
            <label htmlFor="icon-button-file_cover">
                Browse Files
                <IconButton color="primary" aria-label="upload picture" component="span">
                    <PhotoCamera />
                </IconButton>
            </label>
            <Grid container>
                {previews &&
                    previews?.map((preview, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index} spacing={2}>
                            <Box position="relative" className="MuiBox-Container" alignItems={'center'}>
                                <Box component="img" src={preview} alt={`preview-${index}`} sx={{ width: '100%',height: '100%',objectFit: 'contain' }} />
                                <IconButton
                                    aria-label="delete"
                                    onClick={() => handleRemoveImage(index)}
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 4,
                                        color: '#fff',
                                        p:0
                                    }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Grid>
                    ))}
            </Grid>
        </CoverImage>
    );
};

export default CoverImageUpload;
