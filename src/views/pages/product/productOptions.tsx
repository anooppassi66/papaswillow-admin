import React, { useEffect, useState } from 'react';
// material-ui
import { styled } from '@mui/system';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useField, useFormikContext } from 'formik';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import {
    Button,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormHelperText,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableFooter,
    TableRow,
    TextField
} from '@mui/material';
import { AddCircleOutline } from '@mui/icons-material';
import { getProductListData } from 'api/services';

interface Option {
    id: number;
    attributeName: string;
    attributeContent: string;
}

interface Row {
    id: number;
    title: string;
    option: string;
    values: string[];
    value: string;
    isDefault: boolean;
}

const FormContainer = styled(Box)(({ theme }) => ({
    '.MuiTypography-subtitle1': {
        fontSize: '12px',
        fontWeight: 700,
        color: '#fff'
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
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)'
        },
        '.MuiTypography-h5': {
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '0px'
        },
        '.label-head': {
            color: 'rgba(255, 255, 255, 0.75)',
            display: 'block',
            marginBottom: '6px'
        }
    }
}));

const ProductOptions: React.FC = () => {
    const { setFieldValue } = useFormikContext();
    const [titleField, titleMeta] = useField('title');
    const [descriptionField, , descriptionHelpers] = useField('description');
    const [text, setText] = useState(descriptionField.value || '');
    const [options, setOptions] = useState<Option[]>([]);
    const [optionsMeta] = useField('optionsData');
    const [rows, setRows] = useState<Row[]>([{ id: 1, title: '', option: '', values: [], value: '', isDefault: false }]);

    const handleChange = (value: any) => {
        setText(value);
        descriptionHelpers.setValue(value);
    };

    const handleChangeAttribute = (index: number, field: string, value: string) => {
        const newRows = rows.map((row, i) => {
            if (i === index) {
                const option = options.find((attr) => attr.id === parseInt(value));
                return { ...row, [field]: value, values: option ? JSON.parse(option.attributeContent) : [], value: '' };
            }
            return row;
        });
        setRows(newRows);
        setFieldValue('optionsData', newRows);
    };

    const handleAddRow = () => {
        setRows([...rows, { id: rows.length + 1, title: '', option: '', values: [], value: '', isDefault: false }]);
    };

    const handleRemoveRow = (index: number) => {
        const newRows = rows.filter((_, i) => i !== index);
        setRows(newRows);
    };
    const handleTitleChange = (index: number, value: string) => {
        const newRows = rows.map((row, i) => (i === index ? { ...row, title: value } : row));
        setRows(newRows);
        setFieldValue('optionsData', newRows);
    };
    useEffect(() => {
        const fetchStore = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productattributes'
                });
                if (response.status === 200) {
                    setOptions(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch attributes:', error);
            }
        };
        fetchStore();
    }, []);

    return (
        <FormContainer>
            <Box sx={{ mb: 2, mt: 2 }}>
                <Card>
                    <Typography>Options</Typography>
                    <CardContent>
                        <Typography variant="h5">
                            Adding new Options helps the product to have many options, such as size or color.
                        </Typography>
                        <Grid container alignItems="flex-start" justifyContent="flex-start">
                            <Grid item xs={12}>
                                <TableContainer>
                                    <Table>
                                        <TableBody>
                                            {rows.map((row, index) => (
                                                <TableRow key={index}>
                                                    <TableCell
                                                        style={{
                                                            width: '30%',
                                                            padding: '16px 12px 0px 16px',
                                                            borderBottom: 'none',
                                                            position: 'relative'
                                                        }}
                                                    >
                                                        <FormControl fullWidth>
                                                            <label htmlFor={`title-${index}`}>Wide (cm)</label>
                                                            {/* <TextField
                                                                {...titleField}
                                                                fullWidth
                                                                //value={row.title}
                                                                id={`title-${index}`}
                                                                placeholder="Wide"
                                                            /> */}
                                                            <TextField
                                                                id={`title-${index}`}
                                                                value={row.title}
                                                                onChange={(e) => handleTitleChange(index, e.target.value)}
                                                                placeholder="Wide"
                                                            />
                                                            {titleMeta.touched && titleMeta.error ? (
                                                                <FormHelperText
                                                                    sx={{
                                                                        color: '#f44336',
                                                                        position: 'absolute',
                                                                        left: '-12px',
                                                                        bottom: '-20px'
                                                                    }}
                                                                >
                                                                    {titleMeta.error}
                                                                </FormHelperText>
                                                            ) : null}
                                                        </FormControl>
                                                    </TableCell>
                                                    <TableCell
                                                        style={{ width: '45%', padding: '16px 12px 0px 16px', borderBottom: 'none' }}
                                                    >
                                                        <FormControl fullWidth error={Boolean(optionsMeta.touched && optionsMeta.error)}>
                                                            <label
                                                                htmlFor={`attribute-label-${index}`}
                                                                style={{
                                                                    marginBottom: '6px',
                                                                    display: 'block',
                                                                    color: 'rgba(255, 255, 255, 0.75)'
                                                                }}
                                                            >
                                                                Type
                                                            </label>
                                                            <InputLabel
                                                                shrink={true}
                                                                id={`attribute-label-${index}`}
                                                                sx={{ display: 'none' }}
                                                            >
                                                                Type
                                                            </InputLabel>
                                                            <Select
                                                                labelId={`attribute-label-${index}`}
                                                                value={row.option}
                                                                onChange={(e) =>
                                                                    handleChangeAttribute(index, 'option', e.target.value as string)
                                                                }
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
                                                                {options &&
                                                                    options.map((attr) => (
                                                                        <MenuItem key={attr.id} value={attr.id.toString()}>
                                                                            {attr.attributeName}
                                                                        </MenuItem>
                                                                    ))}
                                                            </Select>
                                                            <FormHelperText sx={{ marginLeft: '0px' }}>
                                                                {optionsMeta.touched && optionsMeta.error ? optionsMeta.error : null}
                                                            </FormHelperText>
                                                        </FormControl>
                                                    </TableCell>
                                                    <TableCell style={{ width: '20%', padding: '16px 16px 0px 0px', borderBottom: 'none' }}>
                                                        <FormControlLabel
                                                            sx={{ marginTop: 3 }}
                                                            control={
                                                                <Checkbox
                                                                    checked={row.isDefault}
                                                                    onChange={() => {
                                                                        const newRows = rows.map((r, i) =>
                                                                            i === index ? { ...r, isDefault: !r.isDefault } : r
                                                                        );
                                                                        setRows(newRows);
                                                                        setFieldValue('optionsData', newRows);
                                                                    }}
                                                                    name={`isDefault-${index}`}
                                                                    color="primary"
                                                                />
                                                            }
                                                            label={<Typography variant="subtitle1">isDefault</Typography>}
                                                        />
                                                    </TableCell>
                                                    <TableCell style={{ width: '10%', padding: '16px 16px 0px 0px', borderBottom: 'none' }}>
                                                        <Button
                                                            sx={{ marginTop: '28px' }}
                                                            onClick={() => handleRemoveRow(index)}
                                                            variant="contained"
                                                            color="error"
                                                        >
                                                            <IconButton sx={{ padding: '0px', color: '#fff' }}>
                                                                <DeleteOutlineOutlinedIcon />
                                                            </IconButton>
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                        <TableFooter>
                                            <TableRow>
                                                <TableCell colSpan={4} align="right" sx={{ padding: '16px' }}>
                                                    <Button onClick={handleAddRow} variant="contained" color="primary">
                                                        Add Row
                                                        <IconButton sx={{ padding: '0px 0px 0px 5px' }}>
                                                            <AddCircleOutline />
                                                        </IconButton>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        </TableFooter>
                                    </Table>
                                </TableContainer>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
        </FormContainer>
    );
};

export default ProductOptions;
