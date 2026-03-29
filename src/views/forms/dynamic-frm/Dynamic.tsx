// src/components/DynamicForm.js
import React, { useState } from 'react';
// material-ui
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import InputLabel from 'ui-component/extended/Form/InputLabel';
import { gridSpacing } from 'store/constant';

type FormData = {
    [key: string]: string | number;
};

const DynamicForm = () => {
    const [formData, setFormData] = useState<FormData>({});
    const [errors, setErrors] = useState<any>({});
    const attributes = [
        { label: 'Name', name: 'name', type: 'text', validation: { required: true, minLength: 3 } },
        { label: 'Email', name: 'email', type: 'email', validation: { required: true, email: true } },
        { label: 'Password', name: 'password', type: 'password', validation: { required: true, minLength: 6 } },
        { label: 'Age', name: 'age', type: 'number', validation: { required: true, min: 1 } }
    ];

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validate = () => {
        let validationErrors: any = {};
        attributes.forEach((attribute) => {
            const { name, validation } = attribute;
            const value: any = formData[name] || '';

            if (validation.required && !value) {
                validationErrors[name] = `${attribute.label} is required`;
            }

            if (validation.minLength && value.length < validation.minLength) {
                validationErrors[name] = `${attribute.label} must be at least ${validation.minLength} characters`;
            }

            if (validation.min && value < validation.min) {
                validationErrors[name] = `${attribute.label} must be at least ${validation.min}`;
            }

            if (validation.email && value && !/\S+@\S+\.\S+/.test(value)) {
                validationErrors[name] = `Invalid email address`;
            }
        });

        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        if (validate()) {
            // Submit form data
            console.log('Form submitted:', formData);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Grid container spacing={gridSpacing}>
                {attributes.map((attr, index) => {
                    return (
                        <Grid item xs={12}>
                            <InputLabel>{attr.label}</InputLabel>
                            <TextField
                                fullWidth
                                placeholder={`Enter ${attr.label}`}
                                name={attr.name}
                                type={attr.type}
                                value={formData[attr.name] || ''}
                                onChange={handleChange}
                                className="form-control"
                            />
                            {errors[attr.name] && <p style={{ color: 'red' }}>{errors[attr.name]}</p>}
                        </Grid>
                    );
                })}

                <Grid item xs={12}>
                    <Stack direction="row" justifyContent="flex-end">
                        <AnimateButton>
                            <Button variant="contained" type="submit">
                                Submit
                            </Button>
                        </AnimateButton>
                    </Stack>
                </Grid>
            </Grid>
        </form>
    );
};

export default DynamicForm;
